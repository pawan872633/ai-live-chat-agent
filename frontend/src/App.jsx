import React, { useState } from "react";
import ChatBox from "./components/ChatBox";
import InputBox from "./components/InputBox";
import { sendMessage } from "./api/chatApi";

function App() {
  const [messages, setMessages] = useState([]);
  const [sessionId, setSessionId] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSend = async (text) => {
    if (!text.trim()) return;

    // 1️⃣ Add user message
    const userMsg = { sender: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      // 2️⃣ Send to backend
      const res = await sendMessage(text, sessionId);

      // 3️⃣ Save sessionId (important)
      if (!sessionId && res.sessionId) {
        setSessionId(res.sessionId);
      }

      // 4️⃣ Add AI message
      const aiMsg = { sender: "ai", text: res.reply };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "❌ Error talking to AI" }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h2 className="app-title">🤖 AI Live Chat Agent</h2>
      <ChatBox messages={messages} loading={loading} />
      <InputBox onSend={handleSend} disabled={loading} />
    </div>
  );
}

export default App;
