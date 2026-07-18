import { tools } from './tools';
import { model } from './openai';
import { systemPrompt } from './systemPrompt';

export const agentConfig = {
  model,
  tools,
  system: systemPrompt,
  maxSteps: 10, // Allow multiple tool steps back-and-forth
};
