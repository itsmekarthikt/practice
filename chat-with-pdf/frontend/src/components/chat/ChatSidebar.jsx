import React from "react";
import { useDocument } from "../../context/DocumentContext";

const ChatSidebar = () => {
  // Get selected PDF from React Context
  const { selectedFile } = useDocument();

  // Display only the selected PDF
  const documents = selectedFile
    ? [{ id: 1, name: selectedFile.name }]
    : [];

  return (
    <aside className="flex h-screen w-72 shrink-0 flex-col border-r border-purple-500/20 bg-[#100d2a] p-5">

      {/* Logo */}
      <div className="mb-10 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 text-2xl shadow-lg shadow-purple-500/20">
          📄
        </div>

        <h1 className="text-xl font-bold text-white">
          DocChat <span className="text-purple-400">AI</span>
        </h1>
      </div>

      {/* New Chat Button */}
      <button
        type="button"
        className="mb-8 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 font-semibold text-white transition hover:scale-105"
      >
        <span className="text-xl">+</span>
        New Chat
      </button>

      {/* Documents Heading */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
          Your Documents
        </h2>

        <span className="rounded-lg bg-purple-500/20 px-2 py-1 text-xs text-purple-300">
          {documents.length}
        </span>
      </div>

      {/* Document List */}
      <div className="flex-1 space-y-2 overflow-y-auto">
        {documents.length > 0 ? (
          documents.map((doc) => (
            <button
              key={doc.id}
              type="button"
              className="flex w-full items-center gap-3 rounded-xl border border-purple-500/30 bg-purple-500/20 px-4 py-3 text-left text-white transition hover:bg-purple-500/30"
            >
              <span className="text-xl">📄</span>

              <span className="truncate text-sm font-medium">
                {doc.name}
              </span>
            </button>
          ))
        ) : (
          <p className="px-3 py-4 text-sm text-gray-400">
            No PDF selected yet.
          </p>
        )}
      </div>

      {/* Settings */}
      <div className="border-t border-purple-500/20 pt-5">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-gray-400 transition hover:bg-white/5 hover:text-white"
        >
          <span className="text-xl">⚙️</span>
          Settings
        </button>
      </div>

    </aside>
  );
};

export default ChatSidebar;