"use client";

import type { CSSProperties } from "react";
import { EQUIPO } from "@/lib/datos";
import type { MiembroEquipo } from "@/lib/api";
import { Flecha } from "../Comunes";
import { Aparece } from "../Movimiento";

type EquipoProps = {
  items?: MiembroEquipo[];
  indice: number;
  onCambiarIndice: (nuevoIndice: number) => void;
};

const EQUIPO_FALLBACK: MiembroEquipo[] = EQUIPO.map(([nombre, rol], idx) => ({
  id: idx + 1,
  title: nombre ?? "",
  text: rol ?? "",
  image: null,
  top: 0,
}));

export default function Equipo({
  items,
  indice,
  onCambiarIndice,
}: EquipoProps) {
  const lista = items && items.length > 0 ? items : EQUIPO_FALLBACK;
  const total = lista.length;

  const mover = (paso: number) => {
    if (total === 0) return;
    const siguiente = (indice + paso + total) % total;
    onCambiarIndice(siguiente);
  };

  return (
    <div>
      <Aparece as="p" className="eye">
        Nuestro equipo
      </Aparece>
      <div className="team" style={{ "--i": indice } as CSSProperties}>
        {lista.map((integrante, k) => (
          <button
            key={integrante.id ?? `${integrante.title}-${k}`}
            type="button"
            className={k === indice ? "on" : undefined}
            aria-pressed={k === indice}
            onClick={() => onCambiarIndice(k)}
          >
            <b>{integrante.title}</b>
            <span>{integrante.text}</span>
          </button>
        ))}
      </div>
      <div className="arrows">
        <button
          type="button"
          aria-label="Integrante anterior"
          onClick={() => mover(-1)}
        >
          <Flecha izq />
        </button>
        <button
          type="button"
          aria-label="Integrante siguiente"
          onClick={() => mover(1)}
        >
          <Flecha />
        </button>
      </div>
    </div>
  );
}
