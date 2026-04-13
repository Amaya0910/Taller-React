import { Link } from "react-router-dom";

function BotonNuevo() {
  return (
    <Link to="/nueva">
      <button
        style={{
          position: "fixed",
          bottom: "24px",
          right: "24px",
          width: "56px",
          height: "56px",
          borderRadius: "50%",
          background: "#4a90e2",
          color: "white",
          fontSize: "28px",
          border: "none",
          cursor: "pointer",
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        }}
      >
        +
      </button>
    </Link>
  );
}

export default BotonNuevo;
