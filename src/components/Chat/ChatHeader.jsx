"use client";

import { Bot, Sparkles, Activity } from "lucide-react";

export default function ChatHeader() {
  return (
    <div className="relative overflow-hidden border-b border-white/10">

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-violet-600/10 via-blue-600/10 to-cyan-500/10" />

      <div className="relative flex items-center justify-between p-5">

        {/* Left */}
        <div className="flex items-center gap-4">

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 shadow-lg shadow-violet-500/30">

            <Bot className="h-6 w-6 text-white" />

          </div>

          <div>

            <div className="flex items-center gap-2">

              <h2 className="text-lg font-bold text-white">
                AI Support Agent
              </h2>

              <Sparkles className="h-4 w-4 text-yellow-400" />

            </div>

            <p className="text-sm text-slate-400">
              Refund Assistant • GPT Powered
            </p>

          </div>

        </div>

        {/* Right */}
        <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2">

          <Activity className="h-4 w-4 animate-pulse text-emerald-400" />

          <span className="text-sm font-medium text-emerald-300">
            Online
          </span>

        </div>

      </div>

    </div>
  );
}