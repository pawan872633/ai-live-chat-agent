import React, { useEffect, useRef } from "react";
import Message from "./Message";

function ChatBox({ messages, loading }) {
  const bottomRef = useRef(null);

  // Auto-scroll to bottom on new message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="chat-box">
      {messages.length === 0 && (
        <div className="empty-chat">
          👋 Hi! Ask me anything about shipping, returns, or support.
        </div>
      )}

      {messages.map((msg, index) => (
        <Message key={index} sender={msg.sender} text={msg.text} />
      ))}

      {loading && (
        <div className="typing-indicator">
          🤖 AI is typing...
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}

export default ChatBox;
