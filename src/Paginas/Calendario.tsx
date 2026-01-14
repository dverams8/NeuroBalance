import React, { useState, useEffect } from "react";
import "../CSS/App.css";
import "../CSS/Calendario.css";
import Header from "../Componentes/Header";
import { supabase } from "../supabase";

const diasSemana = ["L", "M", "X", "J", "V", "S", "D"];

interface Registro {
  id: number;
  intensidad: number;
  tratamiento: string;
  fecha: string; // DD-MM-YYYY
  notas: string | null;
  id_user: number;
}

export default function Calendar() {
  const [mesActual, setMesActual] = useState(new Date().getMonth());
  const [anioActual, setAnioActual] = useState(new Date().getFullYear());
  const [diaSeleccionado, setDiaSeleccionado] = useState<number | null>(null);
  const [registrosMes, setRegistrosMes] = useState<Registro[]>([]);
  const [registrosDia, setRegistrosDia] = useState<Registro[]>([]);
  const usuarioActual = parseInt(localStorage.getItem("usuario_id") || "", 10);

  if (isNaN(usuarioActual)) {
    window.location.href = "http://localhost:5173/";
    return null;
  }

  const fechaBase = new Date(anioActual, mesActual, 1);
  const primerDiaSemana = fechaBase.getDay() === 0 ? 6 : fechaBase.getDay() - 1;
  const diasMes = new Date(anioActual, mesActual + 1, 0).getDate();

  // Precargar todos los registros del usuario y filtrar los del mes actual
  const fetchRegistrosMes = async () => {
    if (!usuarioActual) return;

    const { data, error } = await supabase
      .from("Registros")
      .select("*")
      .eq("id_user", 2 /*parseInt(usuarioActual.toString())*/);

    if (error) {
      console.error("Error cargando registros:", error);
      setRegistrosMes([]);
      return;
    }

    console.log("Todos los registros del usuario:", data);

    const registrosDelMes = (data || []).filter((r) => {
      if (!r.fecha) return false;

      // Limpiar espacios
      const fechaStr = r.fecha.trim();

      // Parsear DD-MM-YYYY
      const partes = fechaStr.split("-");
      if (partes.length !== 3) {
        console.warn("Formato de fecha incorrecto:", fechaStr);
        return false;
      }

      const [dd, mm, yyyy] = partes.map(Number);

      // Depuración
      console.log("Parseando fecha:", fechaStr, "->", dd, mm, yyyy);

      return mm === mesActual + 1 && yyyy === anioActual;
    });

    console.log("Registros filtrados del mes:", registrosDelMes);

    setRegistrosMes(registrosDelMes);
  };

  // Cada vez que cambia el mes o año, recargamos los registros
  useEffect(() => {
    fetchRegistrosMes();
    setDiaSeleccionado(null);
    setRegistrosDia([]);
  }, [mesActual, anioActual]);

  // Filtrar los registros del día seleccionado
  useEffect(() => {
    if (diaSeleccionado === null) {
      setRegistrosDia([]);
      return;
    }
    const diaStr = String(diaSeleccionado).padStart(2, "0");
    const mesStr = String(mesActual + 1).padStart(2, "0");
    const fecha = `${diaStr}-${mesStr}-${anioActual}`;
    const registrosDelDia = registrosMes.filter((r) => r.fecha === fecha);
    setRegistrosDia(registrosDelDia);
  }, [diaSeleccionado, registrosMes]);

  const cambiarMes = (incremento: number) => {
    let nuevoMes = mesActual + incremento;
    let nuevoAnio = anioActual;

    if (nuevoMes > 11) {
      nuevoMes = 0;
      nuevoAnio += 1;
    } else if (nuevoMes < 0) {
      nuevoMes = 11;
      nuevoAnio -= 1;
    }

    setMesActual(nuevoMes);
    setAnioActual(nuevoAnio);
    setDiaSeleccionado(null); // Reset día seleccionado
  };

  // Función para saber si un día tiene registro
  const diaTieneRegistro = (dia: number) => {
    const diaStr = String(dia).padStart(2, "0");
    const mesStr = String(mesActual + 1).padStart(2, "0");
    const fecha = `${diaStr}-${mesStr}-${anioActual}`;
    return registrosMes.some((r) => r.fecha === fecha);
  };

  return (
    <div className="pantalla-calendario">
      <Header />

      <div className="cal-container">
        <div className="cal-header">
          <button onClick={() => cambiarMes(-1)}>◀</button>
          <h2>
            {fechaBase.toLocaleString("es-ES", { month: "long" }).toUpperCase()}{" "}
            {anioActual}
          </h2>
          <button onClick={() => cambiarMes(1)}>▶</button>
        </div>

        <div className="cal-grid">
          {diasSemana.map((d) => (
            <div key={d} className="cal-dia-semana">
              {d}
            </div>
          ))}

          {Array(primerDiaSemana)
            .fill(null)
            .map((_, i) => (
              <div key={"empty-" + i}></div>
            ))}

          {Array.from({ length: diasMes }, (_, i) => i + 1).map((dia) => (
            <div
              key={dia}
              className={`cal-dia ${dia === diaSeleccionado ? "sel" : ""} ${
                diaTieneRegistro(dia) ? "con-registro" : ""
              }`}
              onClick={() => setDiaSeleccionado(dia)}
            >
              {dia}
            </div>
          ))}
        </div>

        <div className="cal-panel-registros">
          <h3>Registros del día</h3>
          {diaSeleccionado ? (
            registrosDia.length > 0 ? (
              <ul>
                {registrosDia.map((r) => (
                  <li key={r.id}>
                    {`Tratamiento: ` + r.tratamiento}{" "}
                    {r.notas ? `- {r.notas}` : ""}{" "}
                    {`(Intensidad: ` + r.intensidad + `/100)`}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No hay registros para este día.</p>
            )
          ) : (
            <p>Selecciona un día</p>
          )}
        </div>

        <button className="cal-descargar">⬇ Descargar calendario</button>
      </div>
    </div>
  );
}
