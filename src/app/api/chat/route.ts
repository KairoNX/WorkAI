import { streamText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import { auth } from "@clerk/nextjs/server";
import { getUserContext, buildWorkerPrompt } from "@/lib/ai-context";

// Friendli is OpenAI-compatible
const friendli = createOpenAI({
  apiKey: process.env.FRIENDLI_TOKEN,
  baseURL: "https://api.friendli.ai/serverless/v1",
});

export async function POST(req: Request) {
  const { messages } = await req.json();

  // Get user context for personalization
  const { userId } = await auth();
  let userContext = null;
  if (userId) {
    userContext = await getUserContext(userId);
  }

  // Build system prompt with user context
  const systemPrompt = buildWorkerPrompt("task-automator", userContext);

  const result = streamText({
    model: friendli("meta-llama-3.1-8b-instruct"),
    system: systemPrompt,
    messages,
    temperature: 0.7,
  });

  return result.toTextStreamResponse();
}
