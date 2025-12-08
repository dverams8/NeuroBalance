import React from 'react'
import ReactDOM from 'react-dom/client'
import Contrasenia from '../Contrasenia'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Contrasenia />
  </React.StrictMode>,
)

// Use contextBridge
window.ipcRenderer.on('main-process-message', (_event, message) => {
  console.log(message)
})