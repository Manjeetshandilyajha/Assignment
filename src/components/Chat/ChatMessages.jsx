"use client";

import { useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Bot,
  User,
  Loader2,
} from "lucide-react";

import { ScrollArea } from "@/components/ui/scroll-area";

export default function ChatMessages({
  messages,
  isLoading,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  return (
    <ScrollArea className="flex-1 px-5 py-6">

      <div className="space-y-6">

        {messages.map((message) => {
          const text =
            message.parts
              ?.filter((part) => part.type === "text")
              .map((part) => part.text)
              .join("") ||
            message.content ||
            "";

          const isUser = message.role === "user";

          return (
            <div
              key={message.id}
              className={`fade-up flex items-end gap-3 ${
                isUser
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              {!isUser && (
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 shadow-lg shadow-violet-500/20">
                  <Bot className="h-5 w-5 text-white" />
                </div>
              )}

              <div
                className={`max-w-[80%] rounded-3xl border px-5 py-4 shadow-lg transition-all duration-300 hover:scale-[1.01]
                ${
                  isUser
                    ? "rounded-br-md border-blue-500/20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
                    : "rounded-bl-md border-white/10 bg-white/5 backdrop-blur-xl"
                }`}
              >
                {!isUser && (
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-violet-300">
                    AI Assistant
                  </p>
                )}

                <div className="prose prose-invert max-w-none prose-p:leading-7 prose-pre:bg-black/40 prose-pre:border prose-pre:border-white/10 prose-code:text-blue-300">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {text}
                  </ReactMarkdown>
                </div>
              </div>

              {isUser && (
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10 backdrop-blur">
                  <User className="h-5 w-5 text-slate-300" />
                </div>
              )}
            </div>
          );
        })}

        {isLoading && (
          <div className="fade-up flex items-end gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 shadow-lg shadow-violet-500/20">
              <Loader2 className="h-5 w-5 animate-spin text-white" />
            </div>

            <div className="rounded-3xl rounded-bl-md border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl">

              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-violet-300">
                AI Assistant
              </p>

              <div className="flex items-center gap-2">

                <span className="h-2 w-2 animate-bounce rounded-full bg-violet-400" />

                <span
                  className="h-2 w-2 animate-bounce rounded-full bg-blue-400"
                  style={{ animationDelay: "0.15s" }}
                />

                <span
                  className="h-2 w-2 animate-bounce rounded-full bg-cyan-400"
                  style={{ animationDelay: "0.3s" }}
                />

                <span className="ml-2 text-sm text-slate-400">
                  Thinking...
                </span>

              </div>

            </div>

          </div>
        )}

        <div ref={bottomRef} />

      </div>

    </ScrollArea>
  );
}