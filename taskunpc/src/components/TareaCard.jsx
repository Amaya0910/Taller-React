import { Link } from "react-router-dom";
import { useTareas } from "../context/useTareas";

function TareaCard({ id, titulo, materia, fecha, completada }) {
  const { toggleTarea } = useTareas();

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "16px",
        marginBottom: "12px",
        opacity: completada ? 0.6 : 1,
        background: completada ? "#f9f9f9" : "white",
        boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
        transition: "opacity 0.3s",
      }}
    >
      {/* Título con tachado si está completada */}
      <h3
        style={{
          margin: "0 0 8px 0",
          textDecoration: completada ? "line-through" : "none",
          color: completada ? "#999" : "#222",
        }}
      >
        {titulo}
      </h3>

      <p style={{ margin: "4px 0", color: "#555" }}>
        📚 <strong>Materia:</strong> {materia}
      </p>
      <p style={{ margin: "4px 0", color: "#555" }}>
        📅 <strong>Fecha:</strong> {fecha}
      </p>
      <p style={{ margin: "4px 0" }}>
        {completada ? "✅ Completada" : "⏳ Pendiente"}
      </p>

      {/* Botones */}
      <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
        <button
          onClick={() => toggleTarea(id)}
          style={{
            padding: "6px 12px",
            borderRadius: "6px",
            border: "1px solid #4a90e2",
            background: completada ? "white" : "#4a90e2",
            color: completada ? "#4a90e2" : "white",
            cursor: "pointer",
          }}
        >
          {completada ? "↩ Desmarcar" : "✔ Completar"}
        </button>

        <Link to={`/tarea/${id}`}>
          <button
            style={{
              padding: "6px 12px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              background: "white",
              cursor: "pointer",
            }}
          >
            👁 Ver detalle
          </button>
        </Link>
      </div>
    </div>
  );
}

export default TareaCard;
