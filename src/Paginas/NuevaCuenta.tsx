import React, { useState } from 'react'
import "./../CSS/Contrasenia.css";
import { supabase } from "../supabase"

const Cuenta = () => {
  const [email, setEmail] = useState("")
  const [mensaje, setMensaje] = useState("")
  const [emailValido, setEmailValido] = useState(false)
  const [nombre, setNombre] = useState("")
  const [contra, setContra] = useState("")

  async function validarEmail(email: string) {
    const re = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i
    setEmail(email)

    if (!re.test(email)) {
      setMensaje("Correo inválido")
      setEmailValido(false)
      return
    }

    const { data, error } = await supabase
      .from("Usuarios")              
      .select("correo")                
      .eq("correo", email)            
      .single()

    if (data) {
      setMensaje("Correo ya existente")
      setEmailValido(false)
    } else {
      setMensaje("Correo válido")
      setEmailValido(true)
    }
  }

  async function crearUsuario() {
    if (!emailValido) return

    const { error } = await supabase
      .from("Usuarios")              
      .insert([
        {
          nombre: nombre,
          correo: email,               
          contrasenia: contra
        }
      ])

    if (error) {
      alert("Error al crear usuario: " + error.message)
      return
    }

    alert("Usuario creado correctamente")
    window.open("http://localhost:5173/index.html")
    window.close;
  }

  return (
    <div className="contrasenia-container">
      <h1>Nueva Cuenta</h1>

      <input
        type="text"
        placeholder="Ingrese su correo electrónico"
        value={email}
        onChange={(e) => validarEmail(e.target.value)}
        required
      />

      {mensaje && (
        <p style={{ color: emailValido ? "green" : "red" }}>{mensaje}</p>
      )}

      <input
        type="text"
        placeholder="Ingrese su nombre"
        disabled={!emailValido}
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <input
        type="password"
        placeholder="Ingrese su contraseña"
        disabled={!emailValido}
        value={contra}
        onChange={(e) => setContra(e.target.value)}
      />

      <button type="button" onClick={() => window.close()}>
        Salir
      </button>
      <button type="button" onClick={crearUsuario}>
        Generar Usuario
      </button>
    </div>
  );
};

export default Cuenta;
