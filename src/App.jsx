import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";

export default function App() {
  const [messages, setMessages] = useState([
    { text: "Hello! How can I help you today?", sender: "bot" },
  ]);

  const [loading, setLoading] = useState(false); // 🛑🛑🛑 يجب استبدال هذا بالرابط الجديد الذي أعطاك إياه ngrok 🛑🛑🛑

 
  const API_URL = "https://unexpeditiously-artiodactylous-glinda.ngrok-free.dev/chat";


  const handleSend = async (text) => {
    // 1. إضافة رسالة المستخدم على الفور
    setMessages((prev) => [...prev, { text, sender: "user" }]);
    setLoading(true); // تفعيل حالة التحميل

    try {
      // 2. إرسال الطلب إلى API
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        }, // إرسال النص بصيغة JSON
        body: JSON.stringify({ text }),
      }); // التأكد من نجاح الطلب

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      } // 3. معالجة الرد

      const data = await response.json(); // إضافة رد البوت (يجب أن يكون data.reply)
      setMessages((prev) => [...prev, { text: data.reply, sender: "bot" }]);
    } catch (err) {
      // 4. معالجة الأخطاء
      console.error("Fetch Error:", err);
      setMessages((prev) => [
        ...prev,
        {
          text: "Error: Failed to fetch reply. Check Colab/Ngrok status and CORS settings.",
          sender: "bot",
        },
      ]);
    } finally {
      setLoading(false); // إيقاف حالة التحميل
    }
  };

  return (
    <div className="flex h-screen w-screen">
            <Sidebar />     {" "}
      <div className="flex flex-col flex-1">
                {/* تمرير حالة التحميل إلى نافذة الدردشة */}
                <ChatWindow messages={messages} loading={loading} />
                <ChatInput onSend={handleSend} />     {" "}
      </div>
         {" "}
    </div>
  );
}
