import { useTareas } from "../context/useTareas";

function TareaCard({ id, titulo, materia, fecha, completada }) {
  const { toggleTarea } = useTareas();

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "16px",
        marginBottom: "12px",
        opacity: completada ? 0.5 : 1,
      }}
    >
      <h3 style={{ textDecoration: completada ? "line-through" : "none" }}>
        {titulo}
      </h3>
      <p>
        <strong>Materia:</strong> {materia}
      </p>
      <p>
        <strong>Fecha:</strong> {fecha}
      </p>
      <p>
        <strong>Estado:</strong> {completada ? "✅ Completada" : "⏳ Pendiente"}
      </p>
      <button onClick={() => toggleTarea(id)}>
        {completada ? "Marcar pendiente" : "Marcar completada"}
      </button>
    </div>
  );
}

export default TareaCard;
