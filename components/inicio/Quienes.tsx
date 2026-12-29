"use client";

import { useEffect, useState } from "react";
import { obtenerEquipo, type MiembroEquipo } from "@/lib/api";
import { QUIENES } from "@/lib/textos";
import { HILO_GRANDE } from "@/lib/trazos";
import { Boton } from "../Comunes";
import { Aparece, Foto, Titulo, Trazo } from "../Movimiento";
import Equipo from "./Equipo";
import Loader from "@/components/Loader";

export default function Quienes() {
  const [itemsEquipo, setItemsEquipo] = useState<MiembroEquipo[]>([]);
  const [indiceEquipo, setIndiceEquipo] = useState(0);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let activo = true;

    async function cargarEquipo() {
      setCargando(true);
      setError(null);

      try {
        const datos = await obtenerEquipo();
        if (!activo) return;
        setItemsEquipo(datos);
        setIndiceEquipo(0);
      } catch {
        if (!activo) return;
        setError("No se pudo cargar el equipo.");
        setItemsEquipo([]);
      } finally {
        if (activo) setCargando(false);
      }
    }

    cargarEquipo();

    return () => {
      activo = false;
    };
  }, []);

  const integranteActual =
    itemsEquipo.length > 0
      ? itemsEquipo[indiceEquipo % itemsEquipo.length]
      : undefined;
  const imagenActual = integranteActual?.image ?? null;

  return (
    <div className="hilo-wrap">
      <svg className="hilo-big" viewBox="0 1109 1920 680" aria-hidden="true">
        <g fill="none" stroke="#2e4d5e" strokeWidth="33">
          <Trazo
            d={HILO_GRANDE}
            desde={1}
            hasta={0.1}
            transform="translate(-24 1028)"
          />
          <Trazo
            d={HILO_GRANDE}
            desde={1}
            hasta={0.1}
            transform="translate(1347 1089)"
          />
        </g>
      </svg>

      <section className="quienes" id="quienes-somos">
        <div className="in quienes-in">
          <div>
            <Aparece as="p" className="eye">
              02 - Quiénes somos
            </Aparece>
            <Titulo className="t1">{QUIENES.t}</Titulo>
            <Aparece as="p" className="p">
              {QUIENES.p}
            </Aparece>
            <Aparece>
              <Boton href="/#equipo">Nuestro Equipo</Boton>
            </Aparece>
          </div>
          <Foto foto="taller" />
        </div>
      </section>

      <section className="equipo in" id="equipo">
        {cargando ? (
          <Loader />
        ) : error ? (
          <p className="p">{error}</p>
        ) : itemsEquipo.length === 0 ? (
          <p className="p">No hay integrantes disponibles.</p>
        ) : (
          <>
            <Equipo
              items={itemsEquipo}
              indice={indiceEquipo}
              onCambiarIndice={setIndiceEquipo}
            />
            <div>
              {imagenActual ? (
                <img
                  key={integranteActual?.id ?? indiceEquipo}
                  src={imagenActual}
                  alt={integranteActual?.title || "Integrante del equipo"}
                  className="equipo-foto"
                />
              ) : (
                <Foto key={indiceEquipo} foto="ronda" />
              )}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
