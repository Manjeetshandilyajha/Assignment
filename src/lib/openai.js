// import { createOpenAI } from '@ai-sdk/openai';

// // Ensure the OpenAI API key is provided via environment variables.
// if (!process.env.OPENAI_API_KEY) {
//   console.warn("Missing OPENAI_API_KEY environment variable. The AI agent will fail if called.");
// }

// export const openai = createOpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
//   compatibility: 'strict', // Ensures strict compliance with OpenAI API
// });

// export const model = openai('gpt-4o-mini');







import { createGoogleGenerativeAI } from "@ai-sdk/google";

export const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});

export const model = google("gemini-2.5-flash");