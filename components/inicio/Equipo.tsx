'use client';

import { useState, type CSSProperties } from 'react';
import { EQUIPO } from '@/lib/datos';
import { Flecha } from '../Comunes';
import { Aparece } from '../Movimiento';

export default function Equipo() {
  const [i, setI] = useState(0);
  const mover = (s: number) => setI((v) => (v + s + EQUIPO.length) % EQUIPO.length);
  return (
    <div>
      <Aparece as="p" className="eye">
        Nuestro equipo
      </Aparece>
      <div className="team" style={{ '--i': i } as CSSProperties}>
        {EQUIPO.map(([nombre, rol], k) => (
          <button key={nombre} className={k === i ? 'on' : undefined} onClick={() => setI(k)}>
            <b>{nombre}</b>
            <span>{rol}</span>
          </button>
        ))}
      </div>
      <div className="arrows">
        <button aria-label="Integrante anterior" onClick={() => mover(-1)}>
          <Flecha izq />
        </button>
        <button aria-label="Integrante siguiente" onClick={() => mover(1)}>
          <Flecha />
        </button>
      </div>
    </div>
  );
}
