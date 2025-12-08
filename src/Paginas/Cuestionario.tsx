import React from "react";
import "./../CSS/Cuestionario.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGear, faHouse, faUser } from '@fortawesome/free-solid-svg-icons';


function Cuestionario() {
  return (
    <>
    

    <div className="mes-container">
        <div className='left-icons'>
            <div className="icon-circle" onClick={() => close()}>
                <>
                    <FontAwesomeIcon icon={faHouse} />
                </>
            </div>
            <div className="icon-circle">
                <>
                    <FontAwesomeIcon icon={faGear} />
                </>
            </div>
        </div>
        <div className="month-nav">
          <i className="fa-solid fa-arrow-left arrow"></i>
          <span className="month-text">ENERO</span>
          <i className="fa-solid fa-arrow-right arrow"></i>
        </div>

            <div className="icon-circle profile" onClick={() => window.open('http://localhost:5173/index.html')}>
                <>
                    <FontAwesomeIcon icon={faUser} />
                </>
            </div>
      </div>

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
