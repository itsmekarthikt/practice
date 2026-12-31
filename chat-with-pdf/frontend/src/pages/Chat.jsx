import { useState } from "react";
import ChatSidebar from "../components/chat/ChatSidebar";
import ChatWindow from "../components/chat/ChatWindow";
import MessageInput from "../components/chat/MessageInput";

const initialMessages = [];

function Chat() {
  const [messages, setMessages] = useState(initialMessages);

  const handleSendMessage = (text) => {
    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
    };

    setMessages((previous) => [...previous, userMessage]);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#0c0924]">
      <ChatSidebar />

      <main className="flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <header className="border-b border-purple-500/20 px-8 py-5">
          <h2 className="text-xl font-semibold text-white">
            💬 Chat with Your PDF
          </h2>

          <p className="text-sm text-gray-400">
            Ask questions about your uploaded document
          </p>
        </header>
        {/* Chat Window */}
        <ChatWindow messages={messages} />

        {/* Message Input */}
        <div className="border-t border-purple-500/20 px-8 py-5">
          <div className="mx-auto max-w-4xl">
            <MessageInput onSend={handleSendMessage} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default Chat;