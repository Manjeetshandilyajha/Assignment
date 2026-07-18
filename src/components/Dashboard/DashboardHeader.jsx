"use client";

import {
  Activity,
  Sparkles,
  Terminal,
  Filter,
} from "lucide-react";

const tabs = [
  "All",
  "Thoughts",
  "Tools",
  "Results",
];

export default function DashboardHeader({
  isConnected,
  totalEvents,
  activeTab,
  setActiveTab,
}) {
  return (
    <div className="relative overflow-hidden border-b border-white/10">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-blue-500/10" />

      <div className="relative p-5">

        {/* Top */}

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 shadow-lg shadow-emerald-500/30">

              <Terminal className="h-6 w-6 text-white" />

            </div>

            <div>

              <div className="flex items-center gap-2">

                <h2 className="text-lg font-bold text-white">
                  Live Reasoning Logs
                </h2>

                <Sparkles className="h-4 w-4 text-yellow-400" />

              </div>

              <p className="text-sm text-slate-400">
                AI Tool Executions & Decisions
              </p>

            </div>

          </div>

          <div className="flex items-center gap-3">

            <div
              className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all ${
                isConnected
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                  : "border-red-500/30 bg-red-500/10 text-red-300"
              }`}
            >
              <Activity className="h-4 w-4 animate-pulse" />

              {isConnected ? "Connected" : "Disconnected"}
            </div>

            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
              {totalEvents} Events
            </div>

          </div>

        </div>

        {/* Tabs */}

        <div className="mt-5 flex flex-wrap items-center gap-2">

          <div className="mr-2 flex items-center gap-2 text-slate-500">
            <Filter className="h-4 w-4" />
          </div>

          {tabs.map((tab) => (

            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300 ${
                activeTab === tab
                  ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/20"
                  : "border border-white/10 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {tab}
            </button>

          ))}

        </div>

      </div>

    </div>
  );
}