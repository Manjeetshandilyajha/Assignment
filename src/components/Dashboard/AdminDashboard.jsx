// "use client";

// import { useEffect, useState, useRef } from 'react';
// import { Terminal, Activity, CheckCircle2, XCircle, Clock } from 'lucide-react';
// import { Card } from '@/components/ui/card';
// import { ScrollArea } from '@/components/ui/scroll-area';
// import { Badge } from '@/components/ui/badge';
// import { format } from 'date-fns';

// export default function AdminDashboard() {
//   const [logs, setLogs] = useState([]);
//   const [isConnected, setIsConnected] = useState(false);
//   const scrollRef = useRef(null);

//   useEffect(() => {
//     const eventSource = new EventSource('/api/logs');

//     eventSource.onopen = () => setIsConnected(true);
//     eventSource.onerror = () => setIsConnected(false);

//     eventSource.onmessage = (event) => {
//       try {
//         const data = JSON.parse(event.data);
//         if (data.type === 'init') {
//           setLogs(data.logs);
//         } else if (data.type === 'new_log') {
//           setLogs((prev) => {
//             const newLogs = [...prev, data.log];
//             if (newLogs.length > 100) newLogs.shift();
//             return newLogs;
//           });
//         }
//       } catch (err) {
//         console.error("Failed to parse log event", err);
//       }
//     };

//     return () => {
//       eventSource.close();
//     };
//   }, []);

//   useEffect(() => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
//     }
//   }, [logs]);

//   return (
//     <Card className="flex flex-col h-full bg-[#0a0a0a]/90 backdrop-blur-xl border-white/10 shadow-2xl rounded-2xl overflow-hidden font-mono text-slate-300">
//       <div className="p-4 border-b border-white/10 bg-black/40 flex items-center justify-between">
//         <h2 className="text-lg font-semibold flex items-center gap-2 text-white">
//           <Terminal className="w-5 h-5 text-emerald-400" />
//           Live Reasoning Logs
//         </h2>
//         <div className="flex items-center gap-3">
//           <Badge
//             variant="outline"
//             className={`border-white/10 ${isConnected
//               ? "text-emerald-400 bg-emerald-400/10"
//               : "text-red-400 bg-red-400/10"
//               }`}
//           >
//             <Activity className="w-3 h-3 mr-1 animate-pulse" />
//             {isConnected ? 'Connected' : 'Disconnected'}
//           </Badge>
//           <div className="text-xs text-slate-500">
//             {logs.length} Events
//           </div>
//         </div>
//       </div>

//       <ScrollArea className="flex-1 p-4 bg-black/20" viewportRef={scrollRef}>
//         <div className="flex flex-col gap-4">
//           {logs.length === 0 ? (
//             <div className="text-center text-slate-500 mt-10 text-sm">
//               Waiting for agent activity...
//             </div>
//           ) : (
//             logs.map((log) => (
//               <div key={log.id} className="group flex flex-col gap-2 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center gap-2">
//                     <span className="text-emerald-400 font-bold text-sm">{log.tool}</span>
//                     <span className="text-xs text-slate-500 flex items-center gap-1">
//                       <Clock className="w-3 h-3" />
//                       {format(new Date(log.timestamp), 'HH:mm:ss')}
//                     </span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <span className="text-xs text-slate-400">{log.executionTime}ms</span>
//                     {log.success ? (
//                       <CheckCircle2 className="w-4 h-4 text-emerald-500" />
//                     ) : (
//                       <XCircle className="w-4 h-4 text-red-500" />
//                     )}
//                   </div>
//                 </div>

//                 <div className="text-xs space-y-2 mt-1">
//                   <div className="bg-black/40 p-2 rounded-md border border-white/5">
//                     <span className="text-slate-500 mb-1 block uppercase tracking-wider text-[10px]">Reasoning</span>
//                     <p className="text-slate-300 italic">{log.reasoning}</p>
//                   </div>

//                   <div className="grid grid-cols-2 gap-2">
//                     <div className="bg-black/40 p-2 rounded-md border border-white/5 overflow-hidden">
//                       <span className="text-slate-500 mb-1 block uppercase tracking-wider text-[10px]">Input</span>
//                       <pre className="text-blue-300 overflow-x-auto">
//                         {JSON.stringify(log.input, null, 2)}
//                       </pre>
//                     </div>
//                     <div className="bg-black/40 p-2 rounded-md border border-white/5 overflow-hidden">
//                       <span className="text-slate-500 mb-1 block uppercase tracking-wider text-[10px]">Output</span>
//                       <pre
//                         className={`${log.success ? "text-emerald-300" : "text-red-300"
//                           } overflow-x-auto`}
//                       >
//                         {JSON.stringify(log.output, null, 2)}
//                       </pre>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//       </ScrollArea>
//     </Card >
//   );
// }



















"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";

import DashboardHeader from "./DashboardHeader";
import LogTimeline from "./LogTimeline";

export default function AdminDashboard() {
  const [logs, setLogs] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [activeTab, setActiveTab] = useState("All");

  useEffect(() => {
    const eventSource = new EventSource("/api/logs");

    eventSource.onopen = () => {
      setIsConnected(true);
    };

    eventSource.onerror = () => {
      setIsConnected(false);
    };

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        if (data.type === "init") {
          setLogs(data.logs);
        }

        if (data.type === "new_log") {
          setLogs((prev) => {
            const updated = [...prev, data.log];

            if (updated.length > 100) {
              updated.shift();
            }

            return updated;
          });
        }
      } catch (error) {
        console.error("Failed to parse log event", error);
      }
    };

    return () => {
      eventSource.close();
    };
  }, []);

  // Filter logs based on selected tab
  const filteredLogs = logs.filter((log) => {
    switch (activeTab) {
      case "Thoughts":
        return !!log.reasoning;

      case "Tools":
        return !!log.tool;

      case "Results":
        return log.success !== undefined;

      default:
        return true;
    }
  });

  return (
    <Card className="glass glow flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900/50 backdrop-blur-2xl">

      <DashboardHeader
        isConnected={isConnected}
        totalEvents={logs.length}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <LogTimeline logs={filteredLogs} />

    </Card>
  );
}