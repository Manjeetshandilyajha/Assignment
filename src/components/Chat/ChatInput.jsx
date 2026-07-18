"use client";

import { Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const suggestions = [
  "Refund Status",
  "Refund Policy",
  "Eligibility",
  "Payment Issue",
];

export default function ChatInput({
  input,
  setInput,
  handleSubmit,
  isLoading,
}) {
  return (
    <div className="border-t border-white/10 bg-gradient-to-b from-transparent to-black/20 p-5">

      {/* Quick Suggestions */}

      <div className="mb-4 flex flex-wrap gap-2">

        {suggestions.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setInput(item)}
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 transition-all duration-300 hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-white"
          >
            {item}
          </button>
        ))}

      </div>

      {/* Input */}

      <form
        onSubmit={handleSubmit}
        className="relative"
      >

        <input
          value={input}
          disabled={isLoading}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything about your refund..."
          className="h-14 w-full rounded-2xl border border-white/10 bg-white/5 pl-5 pr-16 text-white backdrop-blur-xl outline-none transition-all duration-300 placeholder:text-slate-500 focus:border-violet-500/40 focus:ring-2 focus:ring-violet-500/20"
        />

        <Button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="absolute right-2 top-2 h-10 w-10 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 shadow-lg shadow-violet-500/30 hover:scale-105 hover:from-violet-500 hover:to-blue-500"
        >
          {isLoading ? (
            <Sparkles className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
        </Button>

      </form>

      <p className="mt-3 text-center text-xs text-slate-500">
        AI responses are generated automatically and may contain mistakes.
      </p>

    </div>
  );
}