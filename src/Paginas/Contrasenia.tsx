import React, { useState } from 'react'
import "./../CSS/Contrasenia.css";
import { supabase } from "../supabase"

const Contrasenia = () => {
  const [email, setEmail] = useState("")
  const [mensaje, setMensaje] = useState("")
  const [emailValido, setEmailValido] = useState(false)
  const [nuevaContra, setNuevaContra] = useState("")

  async function validarEmail(email: string) {
    const re = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i
    setEmail(email)

    if (!re.test(email)) {
      setMensaje("Correo inválido")
      setEmailValido(false)
      return
    }

    const { data } = await supabase
      .from("Usuarios")
      .select("correo")
      .eq("correo", email)
      .single()

    if (data) {
      setMensaje("Correo válido")
      setEmailValido(true)
    } else {
      setMensaje("Correo inexistente")
      setEmailValido(false)
    }
  }

  async function cambiarContrasenia() {
    if (!emailValido) return

    const { error } = await supabase
      .from("Usuarios")
      .update({ contrasenia: nuevaContra })
      .eq("correo", email)

    if (error) {
      alert("Error al cambiar contraseña")
      return
    }

    alert("Contraseña actualizada correctamente")
    window.location.href = "/Login"
  }

  return (
    <div className="contrasenia-container">
      <h1>Recuperación de la contraseña</h1>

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
        type="password"
        placeholder="Ingrese su nueva contraseña"
        disabled={!emailValido}
        value={nuevaContra}
        onChange={(e) => setNuevaContra(e.target.value)}
      />

      <button type="button" onClick={() => window.location.href = "/Login"}>
        Salir
      </button>
      <button type="button" onClick={cambiarContrasenia}>
        Cambiar contraseña
      </button>
    </div>
  );
};

export default Contrasenia
