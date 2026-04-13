import { useState } from "react";
import { useTareas } from "../context/useTareas";
import Header from "../components/Header";
import ListaTareas from "../components/ListaTareas";
import FiltroBar from "../components/FiltroBar";
import BotonNuevo from "../components/BotonNuevo";

function Inicio() {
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
      <FiltroBar filtro={filtro} setFiltro={setFiltro} />
      <ListaTareas tareas={tareasFiltradas} />
      <BotonNuevo />
    </div>
  );
}

export default Inicio;
