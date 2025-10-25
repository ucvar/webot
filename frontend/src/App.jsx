import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import MessageInput from "./components/MessageInput";
import RightPanel from "./components/RightPanel";
import UserPanel from "./components/UserPanel";

export default function App() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Привет! Я твой минималистичный ассистент 👋" },
  ]);

  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (msg) => {
    setMessages((prev) => [...prev, msg]);
  };

  const handleDelete = (id) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== id));
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Главный экран с чатами */}
        <Route
          path="/"
          element={
            <div className="flex h-screen w-screen bg-gradient-to-br from-[#0a0a0a] to-[#1c1c1f] overflow-hidden relative">
              <Sidebar />
              <div className="flex-1 flex flex-col">
                <ChatWindow messages={messages} onDelete={handleDelete} isTyping={isTyping} />
                <MessageInput userId={123} onNewMessage={handleSend} setIsTyping={setIsTyping} />
              </div>
              <RightPanel />
            </div>
          }
        />

        {/* Экран пользователя */}
        <Route path="/user" element={<UserPanel />} />
      </Routes>
    </BrowserRouter>
  );
}
