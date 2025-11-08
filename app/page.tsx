"use client";

import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function Page() {
  const { messages, status, sendMessage } = useChat();
  const [input, setInput] = useState("");
  const handleSubmit = (e: any) => {
    e.preventDefault();
    sendMessage({ text: input });
    setInput("");
  };

  return (
    <main className="min-h-screen  py-8">
      <div className=" bg-white rounded-xl">
        <h1 className="text-2xl font-semibold text-gray-900 mb-4 text-center">
          💬 AI Chatbot
        </h1>

        <div className="overflow-y-auto space-y-4 p-4 flex flex-col">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`p-3 rounded-lg whitespace-pre-wrap ${
                message.role === "user"
                  ? "bg-blue-100 text-right w-fit self-end"
                  : "bg-gray-200 text-left"
              }`}
            >
              {message.parts.map((part, index) =>
                part.type === "text" ? (
                  <ReactMarkdown key={index} remarkPlugins={[remarkGfm]}>
                    {part.text}
                  </ReactMarkdown>
                ) : null
              )}
            </div>
          ))}

          {status === "streaming" && (
            <div className="italic text-gray-500 text-sm">AI is typing...</div>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 mt-4 border-t pt-4"
        >
          <input
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-blue-200"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={status !== "ready"}
          />
          <button
            type="submit"
            disabled={status !== "ready"}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
          >
            Send
          </button>
        </form>
      </div>
    </main>
  );
}
