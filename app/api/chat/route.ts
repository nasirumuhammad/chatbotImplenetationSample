import { convertToModelMessages, streamText } from "ai";
import { google } from "@ai-sdk/google";

export async function POST(req: Request) {
  const { messages } = await req.json();
  const modelMessages = convertToModelMessages(messages);
  const result = streamText({
    model: google("gemini-2.5-flash"),
    system: "You are a helpful assistant.",
    messages: modelMessages,
  });

  return result.toUIMessageStreamResponse();
}
