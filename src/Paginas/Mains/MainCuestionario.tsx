import React from 'react'
import ReactDOM from 'react-dom/client'
import Cuestionario from '../Cuestionario'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Cuestionario />
  </React.StrictMode>,
)

// Use contextBridge
window.ipcRenderer.on('main-process-message', (_event, message) => {
  console.log(message)
})