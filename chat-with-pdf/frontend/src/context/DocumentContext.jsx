import { createContext, useContext, useState } from "react";

const DocumentContext = createContext(null);

export function DocumentProvider({ children }) {
  const [selectedFile, setSelectedFile] = useState(null);

  return (
    <DocumentContext.Provider
      value={{ selectedFile, setSelectedFile }}
    >
      {children}
    </DocumentContext.Provider>
  );
}

export function useDocument() {
  const context = useContext(DocumentContext);

  if (!context) {
    throw new Error("useDocument must be used inside DocumentProvider");
  }

  return context;
}