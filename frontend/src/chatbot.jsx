import React, { useState } from "react";
import "./Chatbot.css";  

const Chatbot = () => {
  const [showChat, setShowChat] = useState(false);  
  const [messages, setMessages] = useState([]);  
  const [userMessage, setUserMessage] = useState("");  

  const toggleChat = () => {
    setShowChat(!showChat);
  };

  const handleSendMessage = async () => {
    if (!userMessage.trim()) return;  

    
    setMessages((prevMessages) => [
      ...prevMessages,
      { role: "user", content: userMessage },
    ]);
    setUserMessage("");  

   
    try {
      const response = await fetch("http://localhost:3001/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });
      const data = await response.json();

      
      setMessages((prevMessages) => [
        ...prevMessages,
        { role: "bot", content: data.reply },
      ]);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div>
      
      <div className="chatbot-icon" onClick={toggleChat}>
        💬
      </div>

      {showChat && (
        <div className="chatbox">
          <div className="chatbox-header">
            <h3>Chat with us</h3>
            <button onClick={toggleChat}>X</button>
          </div>

          <div className="chatbox-body">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chat-message ${msg.role === "user" ? "user" : "bot"}`}
              >
                {msg.content}
              </div>
            ))}
          </div>

          <div className="chatbox-footer">
            <input
              type="text"
              value={userMessage}
              onChange={(e) => setUserMessage(e.target.value)}
              placeholder="Type a message..."
            />
            <button onClick={handleSendMessage}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;