import React from "react";

export default function MessageBubble({ text, sender }) {
  const isUser = sender === "user";
  return (
    <div className={`my-2 flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`px-4 py-2 rounded-lg max-w-xs break-words ${
          isUser ? "bg-blue-500 text-black" : "bg-gray-700"
        }`}
      >
        {text}
      </div>
    </div>
  );
}
