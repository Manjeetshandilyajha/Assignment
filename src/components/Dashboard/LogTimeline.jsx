"use client";

import { useEffect, useRef } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";

import LogCard from "./LogCard";
import EmptyState from "./EmptyState";

export default function LogTimeline({ logs }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [logs]);

  if (logs.length === 0) {
    return <EmptyState />;
  }

  return (
    <ScrollArea className="flex-1 px-5 py-5">

      <div className="relative">

        {/* Timeline Line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-emerald-500/40 via-cyan-500/30 to-transparent" />

        <div className="space-y-6">

          {logs.map((log) => (

            <div
              key={log.id}
              className="relative pl-16"
            >

              {/* Timeline Dot */}

              <div
                className={`absolute left-[17px] top-8 h-5 w-5 rounded-full border-4 ${
                  log.success
                    ? "border-emerald-400 bg-emerald-500 shadow-lg shadow-emerald-500/40"
                    : "border-red-400 bg-red-500 shadow-lg shadow-red-500/40"
                }`}
              />

              <LogCard log={log} />

            </div>

          ))}

          <div ref={bottomRef} />

        </div>

      </div>

    </ScrollArea>
  );
}