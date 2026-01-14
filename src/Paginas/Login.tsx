import React, { useState } from "react";
import "../CSS/App.css";
import logo from "../assets/logo.png";
import { supabase } from "../supabase";

function Login() {
  const [userInput, setUserInput] = useState("");
  const [passInput, setPassInput] = useState("");

  async function validarLogin() {
    const { data: usuario, error } = await supabase
      .from("Usuarios")
      .select("*")
      .eq("nombre", userInput)
      .eq("contrasenia", passInput)
      .single();

    if (error || !usuario) {
      alert("Usuario o Contraseña incorrectos");
      return;
    }

    localStorage.setItem("usuario_id", usuario.id);
    localStorage.setItem("usuario_nombre", usuario.nombre);
    localStorage.setItem("usuario_correo", usuario.correo);

    console.log("Login exitoso");
    window.location.href = "/public/HTMLS/Inicio.html";
  }

  return (
    <div className="container">
      <img src={logo} alt="Logo NeuroBalance" className="logo" />

      <input
        type="text"
        placeholder="Usuario"
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
      />

      <input
        type="password"
        placeholder="Contraseña"
        value={passInput}
        onChange={(e) => setPassInput(e.target.value)}
      />

      <button
        type="button"
        className="link"
        onClick={() => window.location.href = "/public/HTMLS/NuevaCuenta"}
      >
        No tengo cuenta
      </button>

      <button
        type="button"
        className="link"
        onClick={() => window.location.href = "/public/HTMLS/RecuContrasenia"}
      >
        He olvidado mi contraseña
      </button>

      <button onClick={validarLogin}>Acceder</button>
    </div>
  );
}

export default Login;