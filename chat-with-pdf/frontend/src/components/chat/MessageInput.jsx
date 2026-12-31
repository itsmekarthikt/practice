import { useState } from "react";

function MessageInput({ onSend }) {
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const text = message.trim();

    if (!text) return;

    onSend(text);
    setMessage("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-3 rounded-2xl border border-purple-500/30 bg-[#1a1635] p-3 shadow-lg"
    >
      <input
        type="text"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Ask anything about your PDF..."
        aria-label="Your question"
        className="min-w-0 flex-1 bg-transparent px-4 py-3 text-white outline-none placeholder:text-gray-500"
      />

      <button
        type="submit"
        disabled={!message.trim()}
        className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Send ➤
      </button>
    </form>
  );
}

export default MessageInput;