// "use client";

// import { useChat } from "@ai-sdk/react";
// import { useEffect, useRef, useState } from "react";
// import ReactMarkdown from "react-markdown";
// import remarkGfm from "remark-gfm";
// import { Send, User, Bot, Loader2 } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { ScrollArea } from "@/components/ui/scroll-area";

// export default function CustomerChat() {
//   const [input, setInput] = useState("");

//   const {
//     messages,
//     sendMessage,
//     status,
//   } = useChat({
//     api: "/api/chat",
//     initialMessages: [
//       {
//         id: "welcome-msg",
//         role: "assistant",
//         content:
//           "Hello! I'm your AI Support Agent. How can I assist you with your refund today?",
//       },
//     ],
//   });

//   const isLoading =
//     status === "submitted" || status === "streaming";

//   const scrollRef = useRef(null);

//   useEffect(() => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollTop =
//         scrollRef.current.scrollHeight;
//     }
//   }, [messages, isLoading]);


//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!input.trim() || isLoading) return;

//     await sendMessage({
//       role: "user",
//       content: input,
//     });

//     setInput("");
//   };


//   return (
//     <Card className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/20 bg-white/10 text-slate-100 shadow-2xl backdrop-blur-xl">

//       {/* Header */}
//       <div className="flex items-center justify-between border-b border-white/10 bg-black/20 p-4">
//         <h2 className="flex items-center gap-2 text-lg font-semibold">
//           <Bot className="h-5 w-5 text-blue-400" />
//           Customer Support
//         </h2>

//         <div className="flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs text-slate-400">
//           <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
//           AI Online
//         </div>
//       </div>


//       {/* Messages */}
//       <ScrollArea className="flex-1 p-4">

//         <div
//           ref={scrollRef}
//           className="flex flex-col gap-4"
//         >

//           {messages.map((m) => (
//             <div
//               key={m.id}
//               className={`flex gap-3 ${m.role === "user"
//                 ? "justify-end"
//                 : "justify-start"
//                 }`}
//             >

//               {m.role === "assistant" && (
//                 <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-blue-500/30 bg-blue-500/20">
//                   <Bot className="h-5 w-5 text-blue-400" />
//                 </div>
//               )}


//               <div
//                 className={`max-w-[80%] rounded-2xl px-4 py-3 ${m.role === "user"
//                   ? "rounded-br-none bg-blue-600 text-white"
//                   : "rounded-bl-none border border-white/10 bg-white/10 text-slate-100"
//                   }`}
//               >

//                 <div className="prose prose-invert max-w-none">
//                   <ReactMarkdown remarkPlugins={[remarkGfm]}>
//                     {m.parts
//                       ?.filter((part) => part.type === "text")
//                       .map((part) => part.text)
//                       .join("") || ""}
//                   </ReactMarkdown>
//                 </div>

//               </div>


//               {m.role === "user" && (
//                 <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10">
//                   <User className="h-5 w-5 text-slate-300" />
//                 </div>
//               )}

//             </div>
//           ))}



//           {isLoading && (
//             <div className="flex gap-3">

//               <div className="flex h-8 w-8 items-center justify-center rounded-full border border-blue-500/30 bg-blue-500/20">
//                 <Loader2 className="h-5 w-5 animate-spin text-blue-400" />
//               </div>

//               <div className="rounded-xl bg-white/5 px-4 py-3 text-sm text-slate-400">
//                 Thinking...
//               </div>

//             </div>
//           )}

//         </div>

//       </ScrollArea>



//       {/* Input */}
//       <div className="border-t border-white/10 bg-black/20 p-4">

//         <form
//           onSubmit={handleSubmit}
//           className="relative flex gap-2"
//         >

//           <input
//             value={input}
//             onChange={(e) =>
//               setInput(e.target.value)
//             }
//             placeholder="Type your message..."
//             disabled={isLoading}
//             className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
//           />


//           <Button
//             type="submit"
//             size="icon"
//             disabled={
//               isLoading || !input.trim()
//             }
//             className="absolute right-1 top-1 bottom-1 h-auto rounded-xl bg-blue-600 text-white hover:bg-blue-500"
//           >
//             <Send className="h-4 w-4" />
//           </Button>

//         </form>

//       </div>

//     </Card>
//   );
// }
































































// "use client";

// import { useState } from "react";
// import { useChat } from "@ai-sdk/react";

// import ChatHeader from "./ChatHeader";
// import WelcomeCard from "./WelcomeCard";
// import ChatMessages from "./ChatMessages";
// import ChatInput from "./ChatInput";

// import { Card } from "@/components/ui/card";

// export default function CustomerChat() {
//   const [input, setInput] = useState("");

//   const { messages, sendMessage, status } = useChat({
//     api: "/api/chat",
//     initialMessages: [
//       {
//         id: "welcome-msg",
//         role: "assistant",
//         content:
//           "Hello! 👋 I'm your AI Support Agent. How can I assist you with your refund today?",
//       },
//     ],
//   });

//   const isLoading =
//     status === "submitted" ||
//     status === "streaming";

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!input.trim() || isLoading) return;

//     await sendMessage({
//       role: "user",
//       content: input,
//     });

//     setInput("");
//   };

//   return (
//     <Card className="glass glow flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900/50">

//       {/* Header */}
//       <ChatHeader />

//       {/* Welcome Screen */}
//       {messages.length === 1 && (
//         <div className="px-5 pt-5">
//           <WelcomeCard
//             onSuggestionClick={(text) => setInput(text)}
//           />
//         </div>
//       )}

//       {/* Messages */}
//       <ChatMessages
//         messages={messages}
//         isLoading={isLoading}
//       />

//       {/* Input */}
//       <ChatInput
//         input={input}
//         setInput={setInput}
//         handleSubmit={handleSubmit}
//         isLoading={isLoading}
//       />

//     </Card>
//   );
// }
























"use client";

import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";

import ChatHeader from "./ChatHeader";
import WelcomeCard from "./WelcomeCard";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";

import { Card } from "@/components/ui/card";

export default function CustomerChat() {
  const [input, setInput] = useState("");

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/chat",
    }),
    messages: [
      {
        id: "welcome-msg",
        role: "assistant",
        parts: [
          {
            type: "text",
            text: "Hello! 👋 I'm your AI Support Agent. How can I assist you with your refund today?",
          },
        ],
      },
    ],
  });

  const isLoading = status === "submitted" || status === "streaming";

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!input.trim() || isLoading) return;

    await sendMessage({ text: input });

    setInput("");
  };

  return (
    <Card className="glass glow flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900/50">
      <ChatHeader />

      {messages.length === 1 && (
        <div className="px-5 pt-5">
          <WelcomeCard onSuggestionClick={(text) => setInput(text)} />
        </div>
      )}

      <ChatMessages messages={messages} isLoading={isLoading} />

      <ChatInput
        input={input}
        setInput={setInput}
        handleSubmit={handleSubmit}
        isLoading={isLoading}
      />
    </Card>
  );
}