import React, { useRef, useState } from "react";
import { useDocument } from "../context/DocumentContext";
import { uploadPDF } from "../services/api";

const MAX_FILE_SIZE = 50 * 1024 * 1024;

const PDFUploader = () => {
  const fileInputRef = useRef(null);

  const {selectedFile,setSelectedFile,setDocumentId,} = useDocument();

  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // Validate selected PDF
  const validateFile = (file) => {
    if (!file || isUploading) return;

    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Please select a valid PDF file.");
      return;
    }

    if (file.size === 0) {
      setError("The selected PDF is empty.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("File size must not exceed 50 MB.");
      return;
    }

    setSelectedFile(file);
    setError("");
    setUploadSuccess(false);
  };

  // Upload PDF to FastAPI
  const handleUpload = async () => {
    if (!selectedFile || isUploading || uploadSuccess) return;

    try {
      setIsUploading(true);
      setError("");

      const result = await uploadPDF(selectedFile);

      if (!result.document_id) {
      throw new Error("Backend did not return a document ID");}

      setDocumentId(result.document_id);

      console.log("Upload successful:", result);

      setUploadSuccess(true);}
      
      catch (err) {
      console.error("Upload failed:", err);

      setError(err.message || "PDF upload failed.");
      setUploadSuccess(false);
    } finally {
      setIsUploading(false);
    }
  };

  // Handle file selection
  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    validateFile(file);

    event.target.value = "";
  };

  // Handle drag and drop
  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);

    if (isUploading) return;

    const file = event.dataTransfer.files?.[0];
    validateFile(file);
  };

  const handleDragOver = (event) => {
    event.preventDefault();

    if (!isUploading) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    setIsDragging(false);
  };

  // Remove selected PDF
  const removeFile = () => {
    if (isUploading) return;

    setSelectedFile(null);
    setError("");
    setUploadSuccess(false);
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
              disabled={isUploading}
              className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-3 font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:scale-105 disabled:opacity-50"
            >
              📁 Choose PDF
            </button>

            <p className="mt-5 text-sm text-gray-400">
              Supports PDF files up to 50 MB
            </p>
          </>
        ) : (
          <>
            {/* Selected PDF */}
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

            {/* Upload Button */}
            <button
              type="button"
              onClick={handleUpload}
              disabled={isUploading || uploadSuccess}
              className="mt-5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isUploading
                ? "Uploading..."
                : uploadSuccess
                ? "Uploaded Successfully ✓"
                : "Upload PDF"}
            </button>

            {/* Remove Button */}
            <button
              type="button"
              onClick={removeFile}
              disabled={isUploading}
              className="mt-4 rounded-xl border border-red-400/40 px-6 py-2 text-red-300 transition hover:bg-red-500/10 disabled:opacity-50"
            >
              Remove File
            </button>

            {/* Success Message */}
            {uploadSuccess && (
              <p role="status" className="mt-4 text-sm font-medium text-green-400">
                ✅ Your PDF has been uploaded successfully!
              </p>
            )}
          </>
        )}

        {/* Error Message */}
        {error && (
          <p role="alert" className="mt-5 text-sm text-red-400">
            {error}
          </p>
        )}

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleFileChange}
          disabled={isUploading}
          className="hidden"
        />
      </div>
    </div>
  );
};

export default PDFUploader;