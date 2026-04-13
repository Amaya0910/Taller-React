function FiltroBar({ filtro, setFiltro }) {
  const opciones = ["todas", "pendientes", "completadas"];

  return (
    <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
      {opciones.map((f) => (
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
  );
}

export default FiltroBar;
