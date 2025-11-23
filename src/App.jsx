import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import ChatBubble from "./components/ChatBubble";
import ProductCard from "./components/ProductCard";

export default function App(){
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! I'm your product guide. What are you looking for today?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");
  const [session, setSession] = useState({});
  const [loading, setLoading] = useState(false);
  const [botTyping, setBotTyping] = useState(false);
  const chatRef = useRef();

  // set your deployed backend URL here
  const API_URL = "https://product-chatbot-backend.onrender.com/chat";

  useEffect(()=>{
    // scroll to bottom whenever messages change
    if(chatRef.current){
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  },[messages, botTyping, loading]);

  async function sendMessage(){
    if(!input.trim()) return;
    const userText = input.trim();
    const msgId = Date.now();
    setMessages(prev => [...prev, { id: msgId, text: userText, sender: "user" }]);
    setInput("");
    setLoading(true);
    setBotTyping(true);

    try {
      const res = await axios.post(API_URL, { message: userText, session });
      const data = res.data;
      // short typing delay to look natural
      await new Promise(r => setTimeout(r, 700));
      setBotTyping(false);
      if(data.session) setSession(data.session);
      if(data.reply) {
        setMessages(prev => [...prev, { id: Date.now()+1, text: data.reply, sender: "bot" }]);
      }
      if(data.products && data.products.length){
        // insert products as product messages
        data.products.forEach(p => {
          setMessages(prev => [...prev, { id: Date.now()+Math.random(), product: p, sender: "product" }]);
        });
      }
    } catch (err) {
      setBotTyping(false);
      setMessages(prev => [...prev, { id: Date.now()+2, text: "Error: could not reach server.", sender: "bot" }]);
    } finally {
      setLoading(false);
    }
  }

  function handleKey(e){
    if(e.key === "Enter"){
      sendMessage();
    }
  }

  function handleQuickStart(){
    const start = "headphones";
    setInput(start);
  }

  return (
    <div className="app">
      <div className="container">
        <div className="left">
          <div className="brand">
            <div className="logo">PC</div>
            <div>
              <div className="h1">Product Chatbot</div>
              <div className="h2">AI-driven product recommendations</div>
            </div>
          </div>
          <div style={{marginTop:12,color:"#374151",fontSize:14}}>
            <p>How to use:</p>
            <ol>
              <li>Type what you need (e.g., "headphones").</li>
              <li>Answer a couple of quick questions.</li>
              <li>Get tailored product suggestions.</li>
            </ol>
            <button style={{marginTop:6}} className="send-btn" onClick={handleQuickStart}>Try "headphones"</button>
          </div>
          <div style={{marginTop:"auto", fontSize:12, color:"#6b7280"}}>
            <div>Demo data: 12 products</div>
            <div style={{marginTop:6}}>Built for client demo • Ready to deploy</div>
          </div>
        </div>

        <div className="right">
          <div className="chat-header">
            <div className="avatar">AI</div>
            <div>
              <div className="title">Product Assistant</div>
              <div style={{fontSize:13,color:"#6b7280"}}>Personalized suggestions — demo</div>
            </div>
          </div>

          <div className="chat-window" ref={chatRef}>
            {messages.map((m, idx) => {
              if(m.sender === "product") return <ProductCard key={m.id} item={m.product} />;
              return <ChatBubble key={m.id} text={m.text} sender={m.sender} />;
            })}

            {botTyping && (
              <div style={{display:"flex", padding:8}}>
                <div className="bubble bot">
                  <div className="typing"><span className="dot"></span><span className="dot"></span><span className="dot"></span></div>
                </div>
              </div>
            )}

            {loading && (
              <div style={{padding:12, display:"flex", justifyContent:"center"}}>
                <div className="loader" />
              </div>
            )}
          </div>

          <div className="input-area">
            <input className="input" value={input} onChange={e=>setInput(e.target.value)} onKeyDown={handleKey} placeholder="Ask me (e.g. 'headphones')" />
            <button className="send-btn" onClick={sendMessage}>Send</button>
          </div>

        </div>
      </div>
    </div>
  );
}
