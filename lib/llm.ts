"use server";
import { google } from "@ai-sdk/google";
import { generateText } from "ai";

type Props = {
  role: "user" | "assistant";
  content: string;
}[];
export async function chatGemini(messages: Props) {
  const prompt =
    messages
      .map((message) =>
        message.role === "user"
          ? `User: ${message.content}`
          : `AI: ${message.content}`
      )
      .join("\n") + "\nAI:";

  const result = await generateText({
    model: google("gemini-2.5-flash"),
    prompt,
    maxOutputTokens: 500,
  });
}
