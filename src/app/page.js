// import CustomerChat from '@/components/Chat/CustomerChat';
// import AdminDashboard from '@/components/Dashboard/AdminDashboard';

// export default function Home() {
//   return (
//     <main className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black p-4 md:p-8 flex items-center justify-center">
      
//       <div className="max-w-[1600px] w-full h-[90vh] grid grid-cols-1 lg:grid-cols-2 gap-8">
        
//         {/* Left Column: Customer Chat */}
//         <section className="h-full flex flex-col">
//           <div className="mb-4 text-white">
//             <h1 className="text-2xl font-bold tracking-tight">AI Customer Support</h1>
//             <p className="text-slate-400 text-sm">Experience the automated refund process.</p>
//           </div>
//           <div className="flex-1 min-h-0">
//             <CustomerChat />
//           </div>
//         </section>

//         {/* Right Column: Admin Dashboard */}
//         <section className="h-full flex flex-col">
//           <div className="mb-4 text-white">
//             <h1 className="text-2xl font-bold tracking-tight">Admin Live View</h1>
//             <p className="text-slate-400 text-sm">Real-time reasoning logs and tool executions.</p>
//           </div>
//           <div className="flex-1 min-h-0">
//             <AdminDashboard />
//           </div>
//         </section>

//       </div>

//     </main>
//   );
// }














import {
  Bot,
  ShieldCheck,
  Activity,
  Sparkles,
} from "lucide-react";

import CustomerChat from "@/components/Chat/CustomerChat";
import AdminDashboard from "@/components/Dashboard/AdminDashboard";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030712] text-white">

      {/* Aurora Background */}
      <div className="aurora" />

      {/* Grid Background */}
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />

      {/* Top Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-2xl">
        <div className="mx-auto flex h-16 max-w-[1700px] items-center justify-between px-6">

          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 shadow-lg shadow-violet-500/30">
              <Bot className="h-6 w-6 text-white" />
            </div>

            <div>
              <h1 className="text-lg font-bold">
                AI Customer Support
              </h1>

              <p className="text-xs text-slate-400">
                Smart Refund Assistant
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">

            <div className="hidden md:flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
              <Activity className="h-4 w-4 animate-pulse" />
              AI Online
            </div>

            <div className="hidden md:flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
              <Sparkles className="h-4 w-4" />
              GPT Powered
            </div>

          </div>

        </div>
      </header>

      {/* Content */}
      <section className="mx-auto max-w-[1700px] px-5 py-8">

        {/* Top Info Cards */}
        <div className="mb-8 grid gap-5 md:grid-cols-3">

          <div className="glass glow rounded-3xl p-6">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/20">
              <Bot className="h-6 w-6 text-violet-400" />
            </div>

            <h3 className="text-lg font-semibold">
              AI Assistant
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Customers can interact with the AI to resolve refund
              requests naturally.
            </p>
          </div>

          <div className="glass rounded-3xl p-6">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20">
              <ShieldCheck className="h-6 w-6 text-emerald-400" />
            </div>

            <h3 className="text-lg font-semibold">
              Secure Processing
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Every refund request is validated through automated
              business rules.
            </p>
          </div>

          <div className="glass rounded-3xl p-6">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/20">
              <Activity className="h-6 w-6 text-blue-400" />
            </div>

            <h3 className="text-lg font-semibold">
              Live Monitoring
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Watch every reasoning step and tool execution in
              real time.
            </p>
          </div>

        </div>

        {/* Dashboard */}
        <div className="grid gap-8 lg:grid-cols-2">

          {/* Chat */}
          <section className="flex h-[78vh] flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl">

            <div className="mb-4">
              <h2 className="text-2xl font-bold">
                Customer Chat
              </h2>

              <p className="text-sm text-slate-400">
                AI-powered customer conversation
              </p>
            </div>

            <div className="min-h-0 flex-1">
              <CustomerChat />
            </div>

          </section>

          {/* Dashboard */}
          <section className="flex h-[78vh] flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl">

            <div className="mb-4">
              <h2 className="text-2xl font-bold">
                Live Reasoning Dashboard
              </h2>

              <p className="text-sm text-slate-400">
                AI decisions & tool executions
              </p>
            </div>

            <div className="min-h-0 flex-1">
              <AdminDashboard />
            </div>

          </section>

        </div>

      </section>

    </main>
  );
}