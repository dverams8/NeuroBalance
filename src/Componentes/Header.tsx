import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGear, faHouse, faUser } from '@fortawesome/free-solid-svg-icons';
import "../CSS/Header.css";

const Header = () => {

  function IrInicio() {
    window.location.href = "/src/Mains/MainInicio.tsx"
  }

  function Perfil(){
    window.location.href = "/Login"
  }

  return (
    <div>
      <header>
        <div className='left-icons'>
          <div className="icon-circle" onClick={() => IrInicio()}> 
            <FontAwesomeIcon icon={faHouse} />
          </div>
          <div className="icon-circle">
            <FontAwesomeIcon icon={faGear} />
          </div>
        </div>
        <div className="icon-circle profile" onClick={() => Perfil()}>
          <FontAwesomeIcon icon={faUser} />
        </div>
      </header>
    </div>
  )
}

export default Header