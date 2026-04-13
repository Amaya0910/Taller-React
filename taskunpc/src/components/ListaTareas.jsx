import TareaCard from "./TareaCard";

function ListaTareas({ tareas }) {
  return (
    <div>
      {tareas.map((tarea) => (
        <TareaCard key={tarea.id} {...tarea} />
      ))}
    </div>
  );
}

export default ListaTareas;
