function Header({ pendientes }) {
  return (
    <header
      style={{
        background: "#4a90e2",
        color: "white",
        padding: "16px",
        borderRadius: "8px",
        marginBottom: "20px",
      }}
    >
      <h1>📚 Mis Tareas</h1>
      <p>Tareas pendientes: {pendientes}</p>
    </header>
  );
}

export default Header;
