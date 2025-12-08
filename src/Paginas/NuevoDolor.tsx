import React, { useState, ChangeEvent, FC } from "react";
import "../CSS/NuevoDolor.css";
import Header from "../Componentes/Header";
import ModalNota from "./../Componentes/ModalNota";
import { supabase } from "../supabase";

const NuevoDolor: FC = () => {
  const [intensidad, setIntensidad] = useState<number>(50);
  const [tratamiento, setTratamiento] = useState<string>("Tratamiento");
  const [fechaSeleccionada, setFechaSeleccionada] = useState<Date>(new Date());
  const [fechaFormateada, setfechaFormateada] = useState("")

  // Estados para el Modal
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [nota, setNota] = useState<string>("");

  //States para el usuario
  const [usuarioActual, setusuarioActual] = useState(localStorage.getItem("usuario_id") || 0);

  const cambiarDia = (incremento: number): void => {
    const nuevaFecha = new Date(fechaSeleccionada);
    nuevaFecha.setDate(nuevaFecha.getDate() + incremento);
    setFechaSeleccionada(nuevaFecha);
  };

  const formatearFecha = (fecha: Date): string => {
    const dia = String(fecha.getDate()).padStart(2, "0");
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const anio = fecha.getFullYear();
    setfechaFormateada(`${dia}/${mes}/${anio}`);
    return `${dia}/${mes}/${anio}`;
  };

  async function guardarRegistro() {
    const { error } = await supabase.from("Registros").insert([
      {
        intensidad: intensidad,
        tratamiento: tratamiento,
        fecha: fechaFormateada,
        notas: nota,
        id_user: parseInt(usuarioActual.toString()),
      },
    ]);

    if (error) {
      alert("Error al guardar el registro: " + error.message)
      return
    }

    alert("Registro almacenado correctamente")
  }

  return (
    <>
      <Header />

      <div className="pant-tratamiento">
        <div className="cal-header">
          <button onClick={() => cambiarDia(-1)}>◀</button>

          {/* Div redondeado central */}
          <div className="cal-date-container">
            <h2>{formatearFecha(fechaSeleccionada)}</h2>
          </div>

          <button onClick={() => cambiarDia(1)}>▶</button>
        </div>

        <div className="pt-content">
          {/* Fila 1: Intensidad */}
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

          {/* Fila 2: Nota y Tratamiento juntos */}
          <div className="pt-inputs-row">
            <div className="pt-btn-note-container">
              <button className="pt-btn" onClick={() => setIsModalOpen(true)}>
                Añadir Nota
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

          {/* Fila 3: Guardar al final */}
          <button
            className="pt-btn-save"
            onClick={() => guardarRegistro()}
          >
            Guardar Informe
          </button>
        </div>
        {/* Renderizado del Modal */}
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
