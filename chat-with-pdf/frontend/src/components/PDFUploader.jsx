import React, { useRef, useState } from "react";
import { useDocument } from "../context/DocumentContext";

const MAX_FILE_SIZE = 50 * 1024 * 1024;

const PDFUploader = () => {
  const fileInputRef = useRef(null);
  const { selectedFile, setSelectedFile } = useDocument();
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");

  const validateFile = (file) => {
    if (!file) return;

    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Please select a valid PDF file.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("File size must be less than 50 MB.");
      return;
    }

    setSelectedFile(file);
    setError("");
  };

  const handleFileChange = (event) => {
    validateFile(event.target.files[0]);
    event.target.value = "";
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);

    validateFile(event.dataTransfer.files[0]);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const removeFile = () => {
    setSelectedFile(null);
    setError("");
  };

  return (
    <div className="w-full">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`relative flex min-h-[350px] flex-col items-center justify-center rounded-3xl border-2 border-dashed p-8 text-center transition-all duration-300 ${
          isDragging
            ? "border-purple-400 bg-purple-500/20"
            : "border-purple-400/50 bg-purple-500/5 hover:border-purple-400 hover:bg-purple-500/10"
        }`}
      >
        {!selectedFile ? (
          <>
            {/* Upload Icon */}
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600/30 to-blue-600/30 text-5xl">
              ☁️
            </div>

            <h2 className="mb-3 text-2xl font-bold text-white">
              Upload Your PDF
            </h2>

            <p className="mb-6 text-gray-400">
              Drag and drop your file here, or click to browse
            </p>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-3 font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:scale-105"
            >
              📁 Choose PDF
            </button>

            <p className="mt-5 text-sm text-gray-400">
              Supports PDF files up to 50 MB
            </p>
          </>
        ) : (
          <>
            <div className="mb-5 text-6xl">📄</div>

            <h3 className="mb-2 text-xl font-semibold text-white">
              PDF Selected Successfully!
            </h3>

            <p className="max-w-full break-all text-purple-300">
              {selectedFile.name}
            </p>

            <p className="mt-2 text-sm text-gray-400">
              {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
            </p>

            <button
              type="button"
              onClick={removeFile}
              className="mt-6 rounded-xl border border-red-400/40 px-6 py-2 text-red-300 transition hover:bg-red-500/10"
            >
              Remove File
            </button>
          </>
        )}

        {error && (
          <p role="alert" className="mt-5 text-sm text-red-400">
            {error}
          </p>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
    </div>
  );
};

export default PDFUploader;