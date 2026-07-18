"use client";

import {
  CheckCircle2,
  XCircle,
  Clock3,
  Brain,
  Wrench,
} from "lucide-react";
import { format } from "date-fns";

export default function LogCard({ log }) {
  return (
    <div
      className={`group relative overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        log.success
          ? "border-emerald-500/20 bg-gradient-to-br from-emerald-500/5 to-transparent"
          : "border-red-500/20 bg-gradient-to-br from-red-500/5 to-transparent"
      }`}
    >
      {/* Glow */}
      <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-r from-violet-500/5 via-cyan-500/5 to-emerald-500/5" />

      <div className="relative p-5 space-y-5">

        {/* Header */}
        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 shadow-lg shadow-emerald-500/20">
              <Wrench className="h-5 w-5 text-white" />
            </div>

            <div>

              <h3 className="font-semibold text-white">
                {log.tool}
              </h3>

              <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">

                <Clock3 className="h-3 w-3" />

                {format(new Date(log.timestamp), "HH:mm:ss")}

                <span>•</span>

                {log.executionTime} ms

              </div>

            </div>

          </div>

          {log.success ? (
            <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              Success
            </div>
          ) : (
            <div className="flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-sm text-red-300">
              <XCircle className="h-4 w-4" />
              Failed
            </div>
          )}

        </div>

        {/* Reasoning */}

        <div className="rounded-2xl border border-violet-500/10 bg-violet-500/5 p-4">

          <div className="mb-3 flex items-center gap-2">

            <Brain className="h-4 w-4 text-violet-400" />

            <span className="text-xs font-semibold uppercase tracking-widest text-violet-300">
              Reasoning
            </span>

          </div>

          <p className="text-sm leading-7 text-slate-300">
            {log.reasoning}
          </p>

        </div>

        {/* Input / Output */}

        <div className="grid gap-4 lg:grid-cols-2">

          <div className="rounded-2xl border border-blue-500/10 bg-black/30 p-4">

            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-300">
              Input
            </p>

            <pre className="overflow-auto text-xs leading-6 text-blue-200">
              {JSON.stringify(log.input, null, 2)}
            </pre>

          </div>

          <div className="rounded-2xl border border-emerald-500/10 bg-black/30 p-4">

            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-emerald-300">
              Output
            </p>

            <pre
              className={`overflow-auto text-xs leading-6 ${
                log.success
                  ? "text-emerald-200"
                  : "text-red-300"
              }`}
            >
              {JSON.stringify(log.output, null, 2)}
            </pre>

          </div>

        </div>

      </div>
    </div>
  );
}