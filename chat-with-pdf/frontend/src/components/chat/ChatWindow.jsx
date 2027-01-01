import { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";

function ChatWindow({ messages = [] }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages]);

  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-8 py-8">
      <div className="mx-auto max-w-4xl space-y-8">
        {messages.length === 0 ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
            <div className="mb-5 text-6xl">🤖</div>

            <h2 className="mb-3 text-3xl font-bold text-white">
              Welcome to DocChat AI
            </h2>

            <p className="max-w-md text-gray-400">
              Ask questions about your uploaded PDF.
              Your AI-powered document assistant is ready.
            </p>
          </div>
        ) : (
          messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
            />
          ))
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}

export default ChatWindow;