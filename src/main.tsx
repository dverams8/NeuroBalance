import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './Paginas/Login.tsx'
import NuevoDolor from './Paginas/NuevoDolor.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

// Use contextBridge
window.ipcRenderer.on('main-process-message', (_event, message) => {
  console.log(message)
})
