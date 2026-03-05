import { useState, useEffect } from "react";

function BuscadorUsuarios() {
  const [textoInput, setTextoInput] = useState(""); // Controla el input
  const [idFinal, setIdFinal] = useState(""); // Controla CUÁNDO buscar
  const [usuario, setUsuario] = useState(null); // Guarda el resultado

  useEffect(() => {
    // Solo buscamos si hay algo escrito en idFinal
    if (!idFinal) return;

    const obtenerDatos = async () => {
      try {
        const respuesta = await fetch(
          `https://jsonplaceholder.typicode.com/users/${idFinal}`,
        );
        const datos = await respuesta.json();
        setUsuario(datos);
      } catch (error) {
        console.error("Error:", error);
      }
    };

    obtenerDatos();
  }, [idFinal]); // <--- Solo se ejecuta cuando idFinal cambia (al pulsar el botón)

  const manejarClick = (e) => {
    e.preventDefault(); // Evita que el formulario recargue la página
    setIdFinal(textoInput); // Aquí es donde "disparamos" el useEffect
  };

  return (
    <div>
      <form onSubmit={manejarClick}>
        <input
          type="text"
          placeholder="ID de usuario (1-10)"
          value={textoInput}
          onChange={(e) => setTextoInput(e.target.value)}
        />
        <button type="submit">Buscar</button>
      </form>

      {/* Mostramos el usuario solo si lo hemos encontrado */}
      {usuario && usuario.name ? (
        <div>
          <p>
            <strong>Resultado:</strong> {usuario.name}
          </p>
        </div>
      ) : (
        idFinal && <p>No se encontró el usuario {idFinal}</p>
      )}
    </div>
  );
}

export default BuscadorUsuarios;
