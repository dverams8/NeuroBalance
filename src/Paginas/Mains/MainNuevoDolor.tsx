import React from 'react'
import ReactDOM from 'react-dom/client'
import NuevoDolor from '../NuevoDolor'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <NuevoDolor />
  </React.StrictMode>,
)

// Use contextBridge
window.ipcRenderer.on('main-process-message', (_event, message) => {
  console.log(message)
})