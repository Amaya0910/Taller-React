import { Routes, Route } from "react-router-dom";
import Inicio from "./pages/Inicio";
import NuevaTarea from "./pages/NuevaTarea";
import DetalleTarea from "./pages/DetalleTarea";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/nueva" element={<NuevaTarea />} />
      <Route path="/tarea/:id" element={<DetalleTarea />} />
    </Routes>
  );
}

export default App;
