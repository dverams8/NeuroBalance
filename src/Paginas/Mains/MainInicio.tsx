import React from 'react'
import ReactDOM from 'react-dom/client'
import Inicio from '../Inicio'
import { checkAuth } from "./../../Componentes/checkAut";

checkAuth();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Inicio />
  </React.StrictMode>,
)

// Use contextBridge
window.ipcRenderer.on('main-process-message', (_event, message) => {
  console.log(message)
})