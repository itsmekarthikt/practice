import { createContext, useContext, useState } from "react";

const DocumentContext = createContext(null);

export function DocumentProvider({ children }) {
  const [selectedFile, setSelectedFileState] = useState(null);
  const [documentId, setDocumentId] = useState(null);

  const setSelectedFile = (file) => {
    setSelectedFileState(file);

    // A newly selected file hasn't been uploaded yet.
    setDocumentId(null);
  };

  return (
    <DocumentContext.Provider
      value={{
        selectedFile,
        setSelectedFile,
        documentId,
        setDocumentId,
      }}
    >
      {children}
    </DocumentContext.Provider>
  );
}

export function useDocument() {
  const context = useContext(DocumentContext);

  if (!context) {
    throw new Error(
      "useDocument must be used inside DocumentProvider"
    );
  }

  return context;
}