import { useState } from "react";
import Header from "./components/Header";
import ListaTareas from "./components/ListaTareas";
import { useTareas } from "./context/useTareas";
import { Link } from "react-router-dom";

function App() {
  const { tareas } = useTareas();
  const [filtro, setFiltro] = useState("todas");

  const tareasFiltradas = tareas.filter((t) => {
    if (filtro === "pendientes") return !t.completada;
    if (filtro === "completadas") return t.completada;
    return true;
  });

  const pendientes = tareas.filter((t) => !t.completada).length;

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", padding: "0 16px" }}>
      <Header pendientes={pendientes} />

      <Link to="/nueva">
        <button
          style={{
            marginBottom: "16px",
            padding: "8px 16px",
            background: "#4a90e2",
            color: "white",
            border: "none",
            borderRadius: "6px",
          }}
        >
          + Nueva Tarea
        </button>
      </Link>

      <div style={{ marginBottom: "16px", display: "flex", gap: "8px" }}>
        {["todas", "pendientes", "completadas"].map((f) => (
          <button
            key={f}
            onClick={() => setFiltro(f)}
            style={{
              padding: "6px 14px",
              borderRadius: "6px",
              border: "1px solid #4a90e2",
              background: filtro === f ? "#4a90e2" : "white",
              color: filtro === f ? "white" : "#4a90e2",
              cursor: "pointer",
            }}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <ListaTareas tareas={tareasFiltradas} />
    </div>
  );
}

export default App;
