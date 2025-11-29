import React from "react";
import MessageBubble from "./MessageBubble";

export default function ChatWindow({ messages }) {
  return (
    <div className="flex-1 p-6 bg-gray-800 text-white flex flex-col overflow-y-auto w-full">
      {messages.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-gray-400">
          ابدأ المحادثة الآن ✨
        </div>
      ) : (
        messages.map((msg, idx) => (
          <MessageBubble key={idx} text={msg.text} sender={msg.sender} />
        ))
      )}
    </div>
  );
}
