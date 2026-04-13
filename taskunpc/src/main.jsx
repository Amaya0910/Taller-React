import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { TareasProvider } from "./context/TareasProvider";
import App from "./App";
import NuevaTarea from "./pages/NuevaTarea";
import DetalleTarea from "./pages/DetalleTarea";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <TareasProvider>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/nueva" element={<NuevaTarea />} />
          <Route path="/tarea/:id" element={<DetalleTarea />} />
        </Routes>
      </TareasProvider>
    </BrowserRouter>
  </StrictMode>,
);
