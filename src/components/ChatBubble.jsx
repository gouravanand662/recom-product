import React from "react";

export default function ChatBubble({ text, sender }) {
  const isUser = sender === "user";
  return (
    <div className={"msg " + (isUser ? "user" : "bot")}>
      {!isUser && <div className="avatar" aria-hidden>{/* bot avatar */}AI</div>}
      <div className={"bubble " + (isUser ? "user":"bot")}>
        {text}
      </div>
      {isUser && <div style={{width:36}}/>}
    </div>
  );
}
