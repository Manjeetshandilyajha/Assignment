"use client";

import {
  CheckCircle2,
  XCircle,
  Activity,
  Clock3,
  Loader2,
} from "lucide-react";

export default function StatusBadge({
  status = "success",
  text,
  size = "md",
}) {
  const variants = {
    success: {
      icon: CheckCircle2,
      label: text || "Success",
      className:
        "border-emerald-500/20 bg-emerald-500/10 text-emerald-300",
    },

    error: {
      icon: XCircle,
      label: text || "Failed",
      className:
        "border-red-500/20 bg-red-500/10 text-red-300",
    },

    live: {
      icon: Activity,
      label: text || "Connected",
      className:
        "border-cyan-500/20 bg-cyan-500/10 text-cyan-300",
    },

    pending: {
      icon: Loader2,
      label: text || "Processing",
      className:
        "border-yellow-500/20 bg-yellow-500/10 text-yellow-300",
    },

    idle: {
      icon: Clock3,
      label: text || "Idle",
      className:
        "border-slate-500/20 bg-slate-500/10 text-slate-300",
    },
  };

  const current = variants[status] || variants.success;

  const Icon = current.icon;

  const sizes = {
    sm: "px-2.5 py-1 text-xs",
    md: "px-3 py-1.5 text-sm",
    lg: "px-4 py-2 text-base",
  };

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border font-medium backdrop-blur-md transition-all duration-300 hover:scale-105 ${sizes[size]} ${current.className}`}
    >
      <Icon
        className={`${
          status === "pending"
            ? "animate-spin"
            : status === "live"
            ? "animate-pulse"
            : ""
        } h-4 w-4`}
      />

      <span>{current.label}</span>
    </div>
  );
}