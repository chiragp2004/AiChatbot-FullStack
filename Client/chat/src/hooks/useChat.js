import { useState } from "react";
import { useChatContext } from "../context/ChatContext";

export const useChat = () => {
  const { addMessage } = useChatContext();
  const [loading, setLoading] = useState(false);

  const sendMessage = async (text) => {
    addMessage({ sender: "user", text });
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }

      const data = await res.json();
      addMessage({ sender: "bot", text: data.reply });
    } catch (error) {
      console.error("Error:", error);
      
      let errorMsg = "❌ Error: ";
      
      if (error.message.includes("Failed to fetch")) {
        errorMsg += "Cannot connect to backend. Make sure Node.js server is running on port 5000";
      } else if (error.message.includes("Server error")) {
        errorMsg += error.message;
      } else {
        errorMsg += "Something went wrong. Please try again.";
      }
      
      addMessage({
        sender: "bot",
        text: errorMsg,
      });
    } finally {
      setLoading(false);
    }
  };

  return { sendMessage, loading };
};