import Header from "./components/Header";
import ListaTareas from "./components/ListaTareas";
import { tareasIniciales } from "./data/tareas";

function App() {
  const pendientes = tareasIniciales.filter((t) => !t.completada).length;

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", padding: "0 16px" }}>
      <Header pendientes={pendientes} />
      <ListaTareas />
    </div>
  );
}

export default App;
