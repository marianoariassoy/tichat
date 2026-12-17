'use client';

import { useRef } from 'react';
import { useVisible } from '@/lib/movimiento';

export default function TituloLogros() {
  const ref = useRef<HTMLDivElement>(null);
  const v = useVisible(ref);
  return (
    <div ref={ref} className={`n-tit ${v ? 'in-v' : ''}`}>
      <svg className="n-s" viewBox="0 0 232.22 225.94" aria-hidden="true">
        <use href="#nshape" fill="#bd5317" />
      </svg>
      <h2>
        <span>¿Qué</span> <span>conseguimos?</span>
      </h2>
      <em className="y">/2026</em>
      <em className="c">
        Cooperativa
        <br />
        de mujeres artesanas
      </em>
      <svg className="n-w" viewBox="0 0 586.71 77.12" aria-hidden="true">
        <use href="#namel" fill="#bd5317" />
      </svg>
    </div>
  );
}
