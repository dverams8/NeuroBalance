import React from 'react'
import ReactDOM from 'react-dom/client'
import Calendar from '../Calendario'
import { checkAuth } from "../../Componentes/checkAut";

checkAuth();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Calendar />
  </React.StrictMode>,
)

// Use contextBridge
window.ipcRenderer.on('main-process-message', (_event, message) => {
  console.log(message)
})