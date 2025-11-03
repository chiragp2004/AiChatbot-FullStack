import { useState, useRef, useEffect } from "react";
import { useChatContext } from "../context/ChatContext";
import { useChat } from "../hooks/useChat";
import Message from "./Message";
import "./ChatBox.css";

function ChatBox() {
  const { messages, clearMessages } = useChatContext();
  const { sendMessage, loading } = useChat();
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSend = async () => {
    if (input.trim() && !loading) {
      await sendMessage(input);
      setInput("");
      inputRef.current?.focus();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClearChat = () => {
    if (window.confirm("Are you sure you want to clear the chat history?")) {
      clearMessages();
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="header-content">
          <div className="header-title">
            <h1>🤖 AI Assistant</h1>
            <p>Powered by Chirag</p>
          </div>
          {messages.length > 0 && (
            <button className="clear-btn" onClick={handleClearChat} title="Clear chat">
              🗑️
            </button>
          )}
        </div>
      </div>

      <div className="messages">
        {messages.length === 0 ? (
          <div className="welcome-message">
            <div className="welcome-icon">👋</div>
            <h2>Welcome to AI Assistant!</h2>
            <p>Ask me anything - I'm here to help!</p>
            <div className="suggestions">
              <button onClick={() => setInput("What can you help me with?")}>
                💡 What can you help with?
              </button>
              <button onClick={() => setInput("Tell me a fun fact")}>
                🎯 Tell me a fun fact
              </button>
              <button onClick={() => setInput("Help me write code")}>
                💻 Help me write code
              </button>
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg, i) => (
              <Message key={i} msg={msg} />
            ))}
            {loading && (
              <div className="loading-indicator">
                <div className="typing-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span>AI is thinking...</span>
              </div>
            )}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="input-container">
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask me anything..."
          disabled={loading}
        />
        <button onClick={handleSend} disabled={loading || !input.trim()}>
          {loading ? "⏳" : "Send"}
        </button>
      </div>
    </div>
  );
}

export default ChatBox;