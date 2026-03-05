import { useState } from "react";

function ListaTareas() {
  const [tareas, setTareas] = useState([]);
  const [nuevaTarea, setNuevaTarea] = useState("");

  return (
    <div>
      <h2>Lista de Tareas</h2>
      <input
        type="text"
        value={nuevaTarea}
        onChange={(e) => setNuevaTarea(e.target.value)}
      />
      <button onClick={() => setTareas([...tareas, nuevaTarea])}>
        Agregar Tarea
      </button>
      <ul>
        {tareas.map((tarea, index) => (
          <li key={index}>
            {tarea}
            <button
              onClick={() => setTareas(tareas.filter((_, i) => i !== index))}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListaTareas;
