import React from "react";
import "./../CSS/Cuestionario.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGear, faHouse, faUser } from "@fortawesome/free-solid-svg-icons";

function Cuestionario() {
  const usuarioActual = parseInt(localStorage.getItem("usuario_id") || "", 10);

  if (isNaN(usuarioActual)) {
    window.location.href = "http://localhost:5173/";
    return null;
  }

  return (
    <>

      <div className="content">
        <div className="left-panel"></div>

        <div className="right-panel">
          <h3>Información del mes</h3>

          <div className="info-item">
            <span className="label">Dolores:</span>
            <div className="value-box">15</div>
          </div>

          <div className="info-item">
            <span className="label">Intensidad media:</span>
            <div className="value-box">8/10</div>
          </div>

          <div className="info-item">
            <span className="label">Medicamento Más Utilizado:</span>
            <div className="value-box">Triptan</div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cuestionario;
