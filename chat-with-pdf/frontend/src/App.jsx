import { BrowserRouter, Routes, Route } from "react-router-dom";

import { DocumentProvider } from "./context/DocumentContext";
import Home from "./pages/Home";
import Chat from "./pages/Chat";

function App() {
  return (
    <DocumentProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
        </Routes>
      </BrowserRouter>
    </DocumentProvider>
  );
}

export default App;