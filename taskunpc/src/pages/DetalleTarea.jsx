import { useParams, useNavigate } from "react-router-dom";
import { useTareas } from "../context/useTareas";

function DetalleTarea() {
  const { id } = useParams();
  const { tareas, eliminarTarea } = useTareas();
  const navigate = useNavigate();

  const tarea = tareas.find((t) => t.id === Number(id));

  if (!tarea)
    return <p style={{ textAlign: "center" }}>Tarea no encontrada.</p>;

  function handleEliminar() {
    eliminarTarea(tarea.id);
    navigate("/");
  }

  return (
    <div style={{ maxWidth: "500px", margin: "40px auto", padding: "0 16px" }}>
      <h2>{tarea.titulo}</h2>
      <p>
        <strong>Materia:</strong> {tarea.materia}
      </p>
      <p>
        <strong>Fecha:</strong> {tarea.fecha}
      </p>
      <p>
        <strong>Estado:</strong>{" "}
        {tarea.completada ? "✅ Completada" : "⏳ Pendiente"}
      </p>
      <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
        <button
          onClick={() => navigate("/")}
          style={{
            padding: "8px 16px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        >
          ← Volver
        </button>
        <button
          onClick={handleEliminar}
          style={{
            padding: "8px 16px",
            background: "#e74c3c",
            color: "white",
            border: "none",
            borderRadius: "6px",
          }}
        >
          🗑 Eliminar
        </button>
      </div>
    </div>
  );
}

export default DetalleTarea;
