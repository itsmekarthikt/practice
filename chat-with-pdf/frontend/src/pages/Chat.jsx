import { useState } from "react";

import ChatSidebar from "../components/chat/ChatSidebar";
import ChatWindow from "../components/chat/ChatWindow";
import MessageInput from "../components/chat/MessageInput";

import { useDocument } from "../context/DocumentContext";
import { askQuestion } from "../services/api";

function Chat() {
  const { selectedFile, documentId } = useDocument();

  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSendMessage = async (text) => {
    if (!documentId || isLoading) return;

    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
    };

    setMessages((previous) => [...previous, userMessage]);
    setIsLoading(true);
    setError("");

    try {
      const response = await askQuestion(documentId, text);

      const firstSource = response.sources?.[0];

      const aiMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: response.answer,
        source: firstSource
          ? {
              document: selectedFile?.name || "Uploaded PDF",
              page: firstSource.page,
            }
          : null,
      };

      setMessages((previous) => [...previous, aiMessage]);
    } catch (err) {
      console.error("Chat API error:", err);

      setError(err.message || "Failed to generate an answer.");
    } finally {
      setIsLoading(false);
    }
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
            {selectedFile
              ? `Document: ${selectedFile.name}`
              : "Upload a PDF to start chatting"}
          </p>
        </header>

        {/* Chat Messages */}
        <ChatWindow messages={messages} />

        {/* Loading Indicator */}
        {isLoading && (
          <div
            role="status"
            className="px-8 py-3 text-sm text-purple-300"
          >
            🤖 AI is analyzing your document...
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            className="mx-8 mb-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
          >
            {error}
          </div>
        )}

        {/* Message Input */}
        <div className="border-t border-purple-500/20 px-8 py-5">
          <div className="mx-auto max-w-4xl">
            <MessageInput
              onSend={handleSendMessage}
              disabled={!documentId || isLoading}
            />

            {!documentId && (
              <p className="mt-3 text-center text-sm text-gray-400">
                Please upload a PDF from the home page first.
              </p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Chat;