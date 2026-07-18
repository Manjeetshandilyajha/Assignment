"use client";

import {
  Sparkles,
  ShieldCheck,
  CreditCard,
  Clock3,
  ArrowRight,
} from "lucide-react";

const suggestions = [
  "Check refund status",
  "Refund policy",
  "Payment failed",
  "Track my order",
];

export default function WelcomeCard({ onSuggestionClick }) {
  return (
    <div className="fade-up mb-6 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-500/10 via-slate-900/80 to-blue-500/10 p-6 backdrop-blur-xl">

      {/* Top */}

      <div className="flex items-center gap-4">

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 shadow-lg shadow-violet-500/30">
          <Sparkles className="h-7 w-7 text-white" />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white">
            Welcome 👋
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            I&apos;m your AI Refund Assistant. Ask me anything about
            refunds, payments or order issues.
          </p>
        </div>
      </div>

      {/* Features */}

      <div className="mt-6 grid gap-3 sm:grid-cols-2">

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:border-violet-500/30 hover:bg-violet-500/10">

          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/20">
            <ShieldCheck className="h-5 w-5 text-violet-400" />
          </div>

          <h3 className="font-semibold text-white">
            Refund Eligibility
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            Instantly check whether your refund request qualifies.
          </p>

        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:border-blue-500/30 hover:bg-blue-500/10">

          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20">
            <CreditCard className="h-5 w-5 text-blue-400" />
          </div>

          <h3 className="font-semibold text-white">
            Payment Support
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            Get help with failed payments and refund processing.
          </p>

        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:border-emerald-500/30 hover:bg-emerald-500/10">

          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20">
            <Clock3 className="h-5 w-5 text-emerald-400" />
          </div>

          <h3 className="font-semibold text-white">
            Processing Time
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            Know exactly how long your refund will take.
          </p>

        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:border-pink-500/30 hover:bg-pink-500/10">

          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-pink-500/20">
            <ArrowRight className="h-5 w-5 text-pink-400" />
          </div>

          <h3 className="font-semibold text-white">
            Smart Assistance
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            AI guides you through every step of the refund process.
          </p>

        </div>

      </div>

      {/* Suggestions */}

      <div className="mt-8">

        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
          Quick Actions
        </p>

        <div className="flex flex-wrap gap-3">

          {suggestions.map((item) => (
            <button
              key={item}
              onClick={() => onSuggestionClick?.(item)}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition-all duration-300 hover:border-violet-500/40 hover:bg-violet-500/15 hover:text-white"
            >
              {item}
            </button>
          ))}

        </div>

      </div>

    </div>
  );
}