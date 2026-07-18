// import { streamText } from 'ai';
// import { agentConfig } from '@/lib/agent';

// // Allow streaming responses up to 30 seconds
// export const maxDuration = 30;

// export async function POST(req) {
//   try {
//     const { messages } = await req.json();

//     if (!messages || !Array.isArray(messages)) {
//       return new Response(JSON.stringify({ error: 'Messages are required and must be an array' }), {
//         status: 400,
//         headers: { 'Content-Type': 'application/json' },
//       });
//     }

//     const result = streamText({
//   model: agentConfig.model,
//   system: agentConfig.system,
//   messages,
//   tools: agentConfig.tools,
//   maxSteps: agentConfig.maxSteps,
// });

// console.log(result);

// return Response.json({ ok: true });
//   } catch (error) {
//     console.error('Chat API Error:', error);
//     return new Response(JSON.stringify({ error: 'An error occurred while processing your request.' }), {
//       status: 500,
//       headers: { 'Content-Type': 'application/json' },
//     });
//   }
// }




// import { streamText, convertToModelMessages } from "ai";
// import { agentConfig } from "@/lib/agent";

// export const maxDuration = 30;

// export async function POST(req) {
//   try {
//     const { messages } = await req.json();

//       console.log(JSON.stringify(messages, null, 2)); // 👈 Add this


//     const result = streamText({
//       model: agentConfig.model,
//       system: agentConfig.system,
//       messages: convertToModelMessages(messages),
//       tools: agentConfig.tools,
//       maxSteps: agentConfig.maxSteps,
//     });

//     return result.toUIMessageStreamResponse();
//   } catch (error) {
//     console.error("Chat API Error:", error);

//     return Response.json(
//       {
//         error: error.message,
//       },
//       {
//         status: 500,
//       }
//     );
//   }
// }


























import { streamText, convertToModelMessages, stepCountIs } from "ai";
import { agentConfig } from "@/lib/agent";

export const maxDuration = 30;

export async function POST(req) {
  try {
    const body = await req.json();
    const { messages } = body;

    if (!Array.isArray(messages)) {
      console.error("messages is not an array:", messages);
      return Response.json(
        { error: "Invalid request: messages must be an array" },
        { status: 400 }
      );
    }

    const modelMessages = await convertToModelMessages(messages);

    const result = streamText({
      model: agentConfig.model,
      system: agentConfig.system,
      messages: modelMessages,
      tools: agentConfig.tools,
      stopWhen: stepCountIs(agentConfig.maxSteps ?? 5),
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("Chat API Error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}