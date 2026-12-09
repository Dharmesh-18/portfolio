import * as fs from "fs";
import * as path from "path";
import * as dotenv from "dotenv";
import { CohereClient } from "cohere-ai";
import { RESUME_CHUNKS } from "../data/resume-chunks";

dotenv.config({ path: ".env.local" });

async function generateEmbeddings() {
  const apiKey = process.env.COHERE_API_KEY;
  if (!apiKey) {
    throw new Error("COHERE_API_KEY is missing in .env.local");
  }

  const cohere = new CohereClient({ token: apiKey });
  console.log(`Generating Cohere embeddings for ${RESUME_CHUNKS.length} resume chunks...`);

  const response = await cohere.v2.embed({
    texts: RESUME_CHUNKS.map((c) => c.content),
    model: "embed-english-v3.0",
    inputType: "search_document",
    embeddingTypes: ["float"],
  });

  const floatEmbeddings = response.embeddings.float;
  if (!floatEmbeddings || floatEmbeddings.length !== RESUME_CHUNKS.length) {
    throw new Error("Unexpected embedding response length from Cohere.");
  }

  const vectorStore = RESUME_CHUNKS.map((chunk, index) => ({
    ...chunk,
    embedding: floatEmbeddings[index],
  }));

  const outputPath = path.join(process.cwd(), "data", "resume-vectors.json");
  fs.writeFileSync(outputPath, JSON.stringify(vectorStore, null, 2), "utf-8");

  console.log(`Successfully saved ${vectorStore.length} embedded chunks to ${outputPath}`);
}

generateEmbeddings().catch((err) => {
  console.error("Ingestion failed:", err);
  process.exit(1);
});