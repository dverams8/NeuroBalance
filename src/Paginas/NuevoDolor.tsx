import React, { useState, useEffect, FC } from "react";
import "../CSS/NuevoDolor.css";
import Header from "../Componentes/Header";
import ModalNota from "./../Componentes/ModalNota";
import { supabase } from "../supabase";

const NuevoDolor: FC = () => {
  const [intensidad, setIntensidad] = useState<number>(50);
  const [tratamiento, setTratamiento] = useState<string>("Tratamiento");
  const [fechaSeleccionada, setFechaSeleccionada] = useState<Date>(new Date());
  const [fechaFormateada, setfechaFormateada] = useState("");
  const [notaAgregada, setnotaAgregada] = useState(false)

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [nota, setNota] = useState<string>("");

  const usuarioActual = parseInt(localStorage.getItem("usuario_id") || "", 10);

  if (isNaN(usuarioActual)) {
    window.location.href = "http://localhost:5173/";
    return null;
  }

  function formatear(fecha: Date): string {
    const dia = String(fecha.getDate()).padStart(2, "0");
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const anio = fecha.getFullYear();
    return `${dia}-${mes}-${anio}`;
  }

  useEffect(() => {
    setfechaFormateada(formatear(fechaSeleccionada));
  }, [fechaSeleccionada]);

  const cambiarDia = (incremento: number): void => {
    const nuevaFecha = new Date(fechaSeleccionada);
    nuevaFecha.setDate(nuevaFecha.getDate() + incremento);
    setFechaSeleccionada(nuevaFecha);
  };

  async function guardarRegistro() {
    const { error } = await supabase.from("Registros").insert([
      {
        intensidad,
        tratamiento,
        fecha: fechaFormateada,
        notas: nota,
        id_user: 2,
      },
    ]);

    if (error) {
      alert("Error al guardar el registro: " + error.message);
      return;
    }

    alert("Registro almacenado correctamente");
    setnotaAgregada(true);
  }

  return (
    <>
      <Header />

      <div className="pant-tratamiento">
        <div className="cal-header">
          <button onClick={() => cambiarDia(-1)}>◀</button>

          <div className="cal-date-container">
            <h2>{fechaFormateada}</h2>
          </div>

          <button onClick={() => cambiarDia(1)}>▶</button>
        </div>

        <div className="pt-content">
          <div className="pt-slider-section">
            <label className="pt-label">Intensidad</label>
            <div className="pt-slider-row">
              <input
                type="range"
                min="0"
                max="100"
                value={intensidad}
                onChange={(e) => setIntensidad(+e.target.value)}
                className="pt-slider"
              />
              <div className="pt-slider-value">{intensidad}%</div>
            </div>
          </div>

          <div className="pt-inputs-row">
            <div className="pt-btn-note-container">
              <button className="pt-btn" onClick={() => setIsModalOpen(true)}>
                {nota.length > 0 ? "Editar Nota" : "Agregar Nota"}
              </button>
            </div>

            <div className="pt-select-container">
              <select
                className="pt-select"
                value={tratamiento}
                onChange={(e) => setTratamiento(e.target.value)}
              >
                <option>Tratamiento</option>
                <option>Triptan</option>
                <option>Analgésico</option>
                <option>Antiflamatorio</option>
              </select>
            </div>
          </div>

          <button className="pt-btn-save" onClick={guardarRegistro}>
            Guardar Informe
          </button>
        </div>

        <ModalNota
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          nota={nota}
          setNota={setNota}
        />
      </div>
    </>
  );
};

export default NuevoDolor;
