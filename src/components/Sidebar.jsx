import React from "react";
import { Plus, MessageSquare } from "lucide-react";

export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 text-white flex flex-col p-4 border-r border-gray-800 shadow-lg">
      {/* العنوان */}
      <h2 className="text-2xl font-bold mb-6 text-center tracking-wide">
        ChatGPT
      </h2>

      {/* زر محادثة جديدة */}
      <button className="flex items-center justify-center gap-2 mb-4 bg-blue-600 hover:bg-blue-500 text-black font-semibold py-2.5 rounded-lg transition-colors">
        <Plus size={18} />
        New Chat
      </button>

      {/* قائمة المحادثات */}
      <div className="flex-1 mt-4 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-900">
        <ul className="space-y-1">
          <li className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-800 cursor-pointer transition-colors">
            <MessageSquare size={18} className="text-blue-400" />
            <span>Chat 1</span>
          </li>
          <li className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-800 cursor-pointer transition-colors">
            <MessageSquare size={18} className="text-blue-400" />
            <span>Chat 2</span>
          </li>
          <li className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-800 cursor-pointer transition-colors">
            <MessageSquare size={18} className="text-blue-400" />
            <span>Chat 3</span>
          </li>
        </ul>
      </div>

      {/* الفوتر */}
      <div className="mt-6 pt-4 border-t border-gray-800 text-sm text-gray-400 text-center">
        <p>© 2025 Chat App</p>
      </div>
    </div>
  );
}
