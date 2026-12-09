import { NextRequest } from "next/server";
import { CohereClient } from "cohere-ai";
import { retrieveTopChunks } from "@/lib/rag/vector-math";
import {
  buildSystemPrompt,
  checkRateLimit,
  MAX_QUERY_LENGTH,
  OUT_OF_SCOPE_RESPONSE,
  SIMILARITY_THRESHOLD,
} from "@/lib/rag/guardrails";

export const runtime = "nodejs";

function streamTextResponse(text: string, sources: string[] = []): Response {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      controller.enqueue(
        encoder.encode(`data: ${JSON.stringify({ type: "sources", sources })}\n\n`)
      );

      // Simulate natural typewriter chunks for cached/guardrail messages
      const words = text.split(" ");
      for (let i = 0; i < words.length; i++) {
        const token = (i === 0 ? "" : " ") + words[i];
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ type: "token", text: token })}\n\n`)
        );
        await new Promise((r) => setTimeout(r, 18));
      }

      controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: "done" })}\n\n`));
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anonymous";
    if (!checkRateLimit(ip)) {
      return new Response(
        JSON.stringify({ error: "Too many requests. Please wait a moment and try again." }),
        { status: 429, headers: { "Content-Type": "application/json" } }
      );
    }

    const body = await req.json();
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!message || message.length > MAX_QUERY_LENGTH) {
      return new Response(
        JSON.stringify({ error: `Please enter a question under ${MAX_QUERY_LENGTH} characters.` }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const apiKey = process.env.COHERE_API_KEY;
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: "Assistant is temporarily unavailable." }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const cohere = new CohereClient({ token: apiKey });

    // 1. Embed user query
    const embedRes = await cohere.v2.embed({
      texts: [message],
      model: "embed-english-v3.0",
      inputType: "search_query",
      embeddingTypes: ["float"],
    });

    const queryVector = embedRes.embeddings.float?.[0];
    if (!queryVector) {
      throw new Error("Failed to compute query embedding.");
    }

    // 2. Semantic retrieval + similarity threshold guardrail
    const topChunks = retrieveTopChunks(queryVector, 4);
    const highestScore = topChunks[0]?.score ?? 0;

    if (highestScore < SIMILARITY_THRESHOLD) {
      return streamTextResponse(OUT_OF_SCOPE_RESPONSE, []);
    }

    const relevantChunks = topChunks.filter((c) => c.score >= SIMILARITY_THRESHOLD - 0.04);
    const uniqueSources = Array.from(new Set(relevantChunks.map((c) => c.section)));
    const contextText = relevantChunks
      .map((c) => `[Section: ${c.section}]\n${c.content}`)
      .join("\n\n---\n\n");

    // 3. Stream grounded response from Cohere Command model
    const chatStream = await cohere.v2.chatStream({
      model: "command-a-03-2025",
      temperature: 0.1,
      messages: [
        { role: "system", content: buildSystemPrompt(contextText) },
        { role: "user", content: message },
      ],
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({ type: "sources", sources: uniqueSources })}\n\n`
            )
          );

          for await (const event of chatStream) {
            if (
              event.type === "content-delta" &&
              event.delta?.message?.content?.text
            ) {
              controller.enqueue(
                encoder.encode(
                  `data: ${JSON.stringify({
                    type: "token",
                    text: event.delta.message.content.text,
                  })}\n\n`
                )
              );
            }
          }

          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: "done" })}\n\n`));
          controller.close();
        } catch (streamErr) {
          controller.error(streamErr);
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("RAG Chat API Error:", error);
    return new Response(
      JSON.stringify({ error: "Something went wrong while generating the response." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}