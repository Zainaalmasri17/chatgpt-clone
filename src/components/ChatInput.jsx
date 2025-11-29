import React, { useState } from "react";
import { Upload, ChevronDown, FileImage, FileText } from "lucide-react";

export default function ChatInput({ onSend, model, setModel, onFileSelect }) {
  const [input, setInput] = useState("");
  const [openMenu, setOpenMenu] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    onFileSelect?.(file);
    e.target.value = "";
    setOpenMenu(false);
  };

  return (
    <div className="p-4 bg-gray-900 flex items-center gap-3 border-t border-gray-700 relative">
      {/* Drop-down لاختيار الموديل */}
      <select
        value={model}
        onChange={(e) => setModel(e.target.value)}
        className="bg-gray-700 text-white px-3 py-2 rounded-lg focus:outline-none"
      >
        <option value="lama">Lama</option>
        <option value="deepseek">DeepSeek</option>
        <option value="auto">Auto</option>
      </select>

      {/* حقل الكتابة */}
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyPress}
        className="flex-1 p-3 rounded-lg bg-gray-700 text-white focus:outline-none"
        placeholder="Write your question here..."
      />

      {/* Dropdown لرفع الملفات */}
      <div className="relative">
        <button
          onClick={() => setOpenMenu(!openMenu)}
          className="bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded-lg text-white flex items-center gap-2"
        >
          <Upload size={18} />
          <ChevronDown size={16} />
        </button>

        {openMenu && (
          <div className="absolute bottom-full mb-2 right-0 bg-gray-800 border border-gray-700 rounded-xl shadow-xl overflow-hidden z-50 w-56">
            <label className="flex items-center gap-3 px-4 py-3 hover:bg-gray-700 cursor-pointer text-white text-sm">
              <FileImage size={18} className="text-blue-400" />
              <span>Upload Image</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>

            <label className="flex items-center gap-3 px-4 py-3 hover:bg-gray-700 cursor-pointer text-white text-sm">
              <FileText size={18} className="text-green-400" />
              <span>Upload PDF</span>
              <input
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>
          </div>
        )}
      </div>

      {/* زر الإرسال */}
      <button
        onClick={handleSend}
        className="bg-blue-600 hover:bg-blue-500 px-5 py-2 rounded-lg text-black font-semibold transition-colors"
      >
        Send
      </button>
    </div>
  );
}
