import OpenAI from 'openai';

// Gemini exposes an OpenAI-compatible API, so we reuse the `openai` SDK
// and just point it at Google's base URL with a Gemini model id.
export const openai = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: 'https://generativelanguage.googleapis.com/v1beta/openai/',
});

export const AI_MODEL = 'gemini-2.5-flash';
