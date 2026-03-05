import { useState } from "react";
import "./App.css";
import ListaTareas from "./componentes/ListaTareas";
import BuscadorUsuarios from "./componentes/BuscadorUsuarios";
import Temporizador from "./componentes/Temporizador";

function App() {
  const [vistaActiva, setVistaActiva] = useState("tareas");
  const [temaOscuro, setTemaOscuro] = useState(false);

  return (
    <div
      style={{
        backgroundColor: temaOscuro ? "#333" : "#FFF",
        color: temaOscuro ? "#FFF" : "#000",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <header>
        <h1>Dashboard de Productividad</h1>
        <button onClick={() => setTemaOscuro(!temaOscuro)}>
          Cambiar a Modo {temaOscuro ? "Claro" : "Oscuro"}
        </button>
      </header>

      <nav style={{ margin: "20px 0" }}>
        <button onClick={() => setVistaActiva("tareas")}>
          Gestor de Tareas
        </button>
        <button onClick={() => setVistaActiva("buscador")}>
          Buscar Usuario
        </button>
        <button onClick={() => setVistaActiva("temporizador")}>
          Temporizador
        </button>
      </nav>

      <main>
        {vistaActiva === "tareas" && (
          // MISIÓN 1: Colocar aquí <ListaTareas />

          <ListaTareas />
        )}

        {vistaActiva === "buscador" && (
          // MISIÓN 2: Colocar aquí <BuscadorUsuarios />
          <BuscadorUsuarios />
        )}

        {vistaActiva === "temporizador" && (
          // MISIÓN 3: Colocar aquí <Temporizador />
          <Temporizador />
        )}
      </main>
    </div>
  );
}

export default App;
