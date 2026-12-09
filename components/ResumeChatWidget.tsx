"use client";

import React, { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiSparkles } from "react-icons/hi2";
import { IoClose, IoSend } from "react-icons/io5";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: string[];
}

const STARTER_QUESTIONS = [
  "Summarize his AI & RAG experience",
  "What did he build at Nighthack Labs?",
  "Did Dharmesh lead any projects?",
];

const renderInlineBold = (text: string) => {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
};

const FormattedMessage: React.FC<{ content: string }> = ({ content }) => {
  const lines = content.split("\n");

  return (
    <div className="space-y-1.5">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1" />;

        if (/^[-*]\s+/.test(trimmed)) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-2">
              <span className="text-purple mt-0.5">•</span>
              <span className="flex-1">
                {renderInlineBold(trimmed.replace(/^[-*]\s+/, ""))}
              </span>
            </div>
          );
        }

        const numMatch = trimmed.match(/^(\d+\.)\s+(.*)$/);
        if (numMatch) {
          return (
            <div key={idx} className="flex items-start gap-1.5 pt-0.5">
              <span className="font-semibold text-purple">{numMatch[1]}</span>
              <span className="flex-1">{renderInlineBold(numMatch[2])}</span>
            </div>
          );
        }

        return <p key={idx}>{renderInlineBold(trimmed)}</p>;
      })}
    </div>
  );
};

export const ResumeChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isStreaming]);

  const handleClose = () => {
    setIsOpen(false);
    // Ephemeral session: wipe chat history upon closing
    setMessages([]);
    setInput("");
    setIsStreaming(false);
  };

  const sendMessage = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isStreaming) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const assistantId = `a-${Date.now() + 1}`;
    const assistantMsg: ChatMessage = {
      id: assistantId,
      role: "assistant",
      content: "",
      sources: [],
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setInput("");
    setIsStreaming(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      if (!response.ok || !response.body) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || "Unable to get a response right now.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split("\n\n");
        buffer = events.pop() || "";

        for (const event of events) {
          const line = event.trim();
          if (!line.startsWith("data: ")) continue;

          const payload = JSON.parse(line.slice(6));

          if (payload.type === "sources") {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId ? { ...m, sources: payload.sources } : m,
              ),
            );
          } else if (payload.type === "token") {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? { ...m, content: m.content + payload.text }
                  : m,
              ),
            );
          }
        }
      }
    } catch (err: any) {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                content:
                  err?.message ||
                  "Sorry, I encountered a temporary issue. Please try again.",
              }
            : m,
        ),
      );
    } finally {
      setIsStreaming(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-[340px] sm:w-[380px] h-[460px] rounded-2xl border border-white/[0.15] bg-[#04071D]/95 backdrop-blur-xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-white/[0.1] bg-[#0C0E23] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-purple/15 border border-purple/30 flex items-center justify-center text-purple">
                  <HiSparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white leading-tight">
                    Ask Dharmesh&apos;s AI
                  </h3>
                  <p className="text-[11px] text-white-200/80">
                    RAG Resume Assistant • Cohere
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                aria-label="Close chat"
                className="p-1.5 rounded-lg text-white-200 hover:text-white hover:bg-white/10 transition"
              >
                <IoClose className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 text-sm">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col justify-between">
                  <div className="rounded-xl border border-white/[0.08] bg-[#10132E]/70 p-3.5 text-white-100 text-xs leading-relaxed">
                    Hi! I&apos;m an AI assistant trained on{" "}
                    <span className="text-purple font-medium">
                      Dharmesh&apos;s resume
                    </span>
                    . Ask me anything about his full-stack development, RAG
                    systems, or engineering leadership experience.
                  </div>

                  <div className="space-y-2">
                    <p className="text-[11px] uppercase tracking-wider text-white-200/70 font-medium">
                      Suggested questions
                    </p>
                    {STARTER_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        onClick={() => sendMessage(q)}
                        className="w-full text-left text-xs px-3 py-2.5 rounded-xl border border-white/[0.1] bg-[#10132E]/50 hover:bg-purple/15 hover:border-purple/40 text-white-100 transition flex items-center justify-between group"
                      >
                        <span>{q}</span>
                        <span className="text-purple opacity-60 group-hover:opacity-100 transition">
                          →
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.role === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                        msg.role === "user"
                          ? "bg-purple/20 border border-purple/40 text-white rounded-br-sm whitespace-pre-wrap"
                          : "bg-[#10132E] border border-white/[0.08] text-white-100 rounded-bl-sm"
                      }`}
                    >
                      {msg.content ? (
                        msg.role === "assistant" ? (
                          <FormattedMessage content={msg.content} />
                        ) : (
                          msg.content
                        )
                      ) : (
                        <span className="inline-flex items-center gap-1 text-purple">
                          <span className="w-1.5 h-1.5 rounded-full bg-purple animate-bounce" />
                          <span className="w-1.5 h-1.5 rounded-full bg-purple animate-bounce [animation-delay:150ms]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-purple animate-bounce [animation-delay:300ms]" />
                        </span>
                      )}
                    </div>

                    {msg.role === "assistant" &&
                      msg.sources &&
                      msg.sources.length > 0 &&
                      msg.content && (
                        <div className="mt-1 flex flex-wrap gap-1 px-1">
                          {msg.sources.map((src) => (
                            <span
                              key={src}
                              className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-purple/90"
                            >
                              {src}
                            </span>
                          ))}
                        </div>
                      )}
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-white/[0.1] bg-[#0C0E23] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, projects, leadership..."
                maxLength={300}
                disabled={isStreaming}
                className="flex-1 bg-[#10132E] border border-white/[0.1] focus:border-purple/50 rounded-xl px-3 py-2 text-xs text-white placeholder:text-white-200/50 outline-none transition disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!input.trim() || isStreaming}
                aria-label="Send message"
                className="p-2 rounded-xl bg-purple text-[#04071D] hover:opacity-90 transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <IoSend className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Trigger Pill (Replaces Sentry Report a Bug) */}
      {!isOpen && (
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-purple/40 bg-[#04071D]/90 backdrop-blur-md text-white shadow-lg shadow-purple/10 hover:border-purple transition cursor-pointer"
        >
          <HiSparkles className="w-4 h-4 text-purple" />
          <span className="text-xs font-medium tracking-wide">
            Ask AI about me
          </span>
        </motion.button>
      )}
    </div>
  );
};
