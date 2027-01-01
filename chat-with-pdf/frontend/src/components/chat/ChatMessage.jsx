import React from "react";

function ChatMessage({ message }) {
  // Identify whether the message belongs to the user or AI
  const isUser = message.role === "user";

  return (
    <div
      className={`flex w-full items-start gap-3 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {/* AI Avatar */}
      {!isUser && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 text-xl shadow-lg shadow-purple-500/20">
          🤖
        </div>
      )}

      {/* Message Bubble */}
      <div
        className={`max-w-[75%] rounded-2xl px-5 py-4 shadow-lg ${
          isUser
            ? "rounded-br-md bg-gradient-to-r from-purple-600 to-blue-600 text-white"
            : "rounded-bl-md border border-purple-500/20 bg-white/5 text-gray-200"
        }`}
      >
        {/* Message Content */}
        <p className="whitespace-pre-wrap break-words leading-relaxed">
          {message.content}
        </p>

        {/* PDF Source Reference */}
        {!isUser && message.source && (
          <div className="mt-4 border-t border-purple-500/20 pt-3">
            <span className="inline-flex items-center gap-2 rounded-lg bg-purple-500/10 px-3 py-2 text-xs font-medium text-purple-300">
              📄 {message.source.document} · Page {message.source.page}
            </span>
          </div>
        )}
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-xl">
          👤
        </div>
      )}
    </div>
  );
}

export default ChatMessage;