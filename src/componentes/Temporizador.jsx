import { useState, useEffect } from "react";

function Temporizador() {
  const [contador, setContador] = useState(0);
  const [boton, setBoton] = useState(true);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setContador((prev) => {
        if (boton) {
          return prev + 1;
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(intervalo);
  }, [boton]);
  return (
    <div>
      <button onClick={() => setBoton(!boton)}>
        {boton ? "Detener" : "Iniciar"}
      </button>
      {contador}
    </div>
  );
}

export default Temporizador;
