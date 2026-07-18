"use client";

import {
  Bot,
  Sparkles,
  Activity,
  ArrowRight,
} from "lucide-react";

export default function EmptyState() {
  return (
    <div className="flex h-full items-center justify-center p-10">

      <div className="max-w-md text-center">

        {/* Icon */}

        <div className="relative mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-500 via-cyan-500 to-blue-500 shadow-2xl shadow-cyan-500/30">

          <Bot className="h-10 w-10 text-white" />

          <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-yellow-400 shadow-lg">
            <Sparkles className="h-4 w-4 text-black" />
          </div>

        </div>

        {/* Title */}

        <h2 className="text-2xl font-bold text-white">
          AI Agent is Ready
        </h2>

        <p className="mt-3 leading-7 text-slate-400">
          Waiting for the customer to start a conversation.
          Once the AI begins reasoning, every tool execution
          and decision will appear here in real time.
        </p>

        {/* Steps */}

        <div className="mt-10 space-y-4">

          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">

            <div className="rounded-xl bg-emerald-500/20 p-3">
              <Activity className="h-5 w-5 text-emerald-400" />
            </div>

            <div className="text-left">

              <p className="font-semibold text-white">
                Waiting for Events
              </p>

              <p className="text-sm text-slate-400">
                No reasoning logs received yet.
              </p>

            </div>

          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">

            <div className="rounded-xl bg-blue-500/20 p-3">
              <ArrowRight className="h-5 w-5 text-blue-400" />
            </div>

            <div className="text-left">

              <p className="font-semibold text-white">
                Start a Chat
              </p>

              <p className="text-sm text-slate-400">
                Send a message from the customer panel.
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}