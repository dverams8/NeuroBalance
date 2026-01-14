import React from "react";
import "../CSS/Inicio.css";
import Header from "../Componentes/Header";

const Inicio = () => {
  const usuarioActual = parseInt(localStorage.getItem("usuario_id") || "", 10);

  if (isNaN(usuarioActual)) {
    window.location.href = "http://localhost:5173/";
    return null;
  }

  return (
    <div className="Container">
      <Header />
      <main>
        <div className="buttons">
          <button
            className="btn"
            onClick={() => (window.location.href = "/public/HTMLS/Calendario")}
          >
            Calendario
          </button>
          <button
            className="btn"
            onClick={() => (window.location.href = "/public/HTMLS/NuevoDolor")}
          >
            Nuevo Dolor
          </button>
          <button
            className="btn"
            onClick={() => (window.location.href = "/public/HTMLS/Cuestionario")}
          >
            Cuestionario
          </button>
        </div>
      </main>
    </div>
  );
};

export default Inicio;
