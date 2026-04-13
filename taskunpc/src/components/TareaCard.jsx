function TareaCard({ titulo, materia, fecha, completada }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "16px",
        marginBottom: "12px",
      }}
    >
      <h3>{titulo}</h3>
      <p>
        <strong>Materia:</strong> {materia}
      </p>
      <p>
        <strong>Fecha:</strong> {fecha}
      </p>
      <p>
        <strong>Estado:</strong> {completada ? "✅ Completada" : "⏳ Pendiente"}
      </p>
    </div>
  );
}

export default TareaCard;
