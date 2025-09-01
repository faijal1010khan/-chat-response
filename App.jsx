import React, { useState, useRef, useEffect } from "react";
import "./App.css";
import { IoSend } from "react-icons/io5";
import "bootstrap/dist/css/bootstrap.min.css";

const App = () => {
  const [prompt, setPrompt] = useState("");
  const [chat, setChat] = useState([
    { sender: "hello" },
    { response: "hello world" },
  ]);
  const messagesEndRef = useRef(null);

  const sendToGemini = () => {
    if (prompt.trim() === "") return;
    const updatedChat = [...chat, { sender: prompt }];
    setChat(updatedChat);
    setPrompt("");

    // Simulated response
    setTimeout(() => {
      setChat((prevChat) => [
        ...prevChat,
        { response: "This is a response to: " + prompt },
      ]);
    }, 500);
  };

  // Auto scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  return (
    <div className="container d-flex flex-column vh-100">
      {/* Chat Header */}
      <div className="py-3 text-center border-bottom bg-light">
        <h5>Chat with Gemini</h5>
      </div>

      {/* Chat Messages */}
      <div
        className="flex-grow-1 overflow-auto p-3"
        style={{ background: "#f7f7f7" }}
      >
        {chat.map((c, index) => (
          <div
            key={index}
            className={`d-flex mb-2 ${
              c.sender ? "justify-content-end" : "justify-content-start"
            }`}
          >
            <div 
              className={`p-2 rounded ${
                c.sender ? "bg-primary text-white" : "bg-secondary text-white"
              }`}
              style={{ maxWidth: "75%" }}
            > 
              {c.sender || c.response}
            </div> 
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <div className="border-top p-3 bg-white d-flex align-items-center">
        <input
          type="text"
          className="form-control me-2"
          placeholder="Type your message..."
          onChange={(e) => setPrompt(e.target.value)}
          value={prompt} 
          onKeyPress={(e) => e.key === "Enter" && sendToGemini()}
        /> 
        <button className="btn btn-primary" onClick={sendToGemini}>
          <IoSend size={20} /> 
        </button>
      </div>
    </div>
  );
};

export default App;
