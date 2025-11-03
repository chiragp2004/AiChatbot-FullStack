import React from "react";
import { ChatProvider } from "./context/ChatContext";
import ChatBox from "./components/ChatBox";
import "./App.css";

function App() {
  return (
    <ChatProvider>
      <div className="app">
        <ChatBox />
      </div>
    </ChatProvider>
  );
}

export default App;