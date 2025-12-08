import React from 'react'
import "../CSS/Inicio.css";
import Header from '../Componentes/Header';

const Inicio = () => {

  return (
    <div className='Container'>
      <Header />          
      <main>
        <div className="buttons">
          <button className="btn" onClick={() => window.location.href = "/Calendario"}>Calendario</button>
          <button className="btn" onClick={() => window.location.href = "/NuevoDolor"}>Nuevo Dolor</button>
          <button className="btn" onClick={() => window.location.href = "/Cuestionario"}>Cuestionario</button>
        </div>
      </main>
    </div>
  )
}

export default Inicio