"use client";

import type { CSSProperties } from "react";
import { EQUIPO } from "@/lib/datos";
import { Flecha } from "../Comunes";
import { Aparece } from "../Movimiento";

type EquipoProps = {
  indice: number;
  onCambiarIndice: (nuevoIndice: number) => void;
};

export default function Equipo({ indice, onCambiarIndice }: EquipoProps) {
  const mover = (paso: number) => {
    const siguiente = (indice + paso + EQUIPO.length) % EQUIPO.length;
    onCambiarIndice(siguiente);
  };

  return (
    <div>
      <Aparece as="p" className="eye">
        Nuestro equipo
      </Aparece>
      <div className="team" style={{ "--i": indice } as CSSProperties}>
        {EQUIPO.map(([nombre, rol], k) => (
          <button
            key={nombre}
            type="button"
            className={k === indice ? "on" : undefined}
            aria-pressed={k === indice}
            onClick={() => onCambiarIndice(k)}
          >
            <b>{nombre}</b>
            <span>{rol}</span>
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
