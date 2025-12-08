import React from 'react'
import ReactDOM from 'react-dom/client'
import NuevaCuenta from '../NuevaCuenta.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <NuevaCuenta />
  </React.StrictMode>,
)

// Use contextBridge
window.ipcRenderer.on('main-process-message', (_event, message) => {
  console.log(message)
})