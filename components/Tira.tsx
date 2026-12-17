'use client';

import { useRef } from 'react';
import { alt, type Foto } from '@/lib/datos';
import { quieto } from '@/lib/movimiento';
import { useCapas } from './Capas';
import { Flecha } from './Comunes';
import Img from './Img';

/** Tira de fotos deslizable. `tipo` elige el estilo: carrusel grande o miniaturas de la nota. */
export default function Tira({ fotos, tipo }: { fotos: Foto[]; tipo: 'carr' | 'mini' }) {
  const ref = useRef<HTMLDivElement>(null);
  const { abrirFotos } = useCapas();
  const mover = (s: number) => {
    const c = ref.current!;
    const fin = c.scrollLeft + c.clientWidth > c.scrollWidth - 8;
    const inicio = c.scrollLeft < 8;
    const ancho = (c.firstElementChild as HTMLElement).offsetWidth;
    const left = s > 0 && fin ? 0 : s < 0 && inicio ? c.scrollWidth : c.scrollLeft + s * ancho;
    c.scrollTo({ left, behavior: quieto() ? 'auto' : 'smooth' });
  };
  return (
    <div className={tipo}>
      <button className="l" aria-label="Fotos anteriores" onClick={() => mover(-1)}>
        <Flecha izq />
      </button>
      <div className={`${tipo}-s`} ref={ref}>
        {fotos.map((f, i) => (
          <button key={f} aria-label={`Ampliar: ${alt(f)}`} onClick={() => abrirFotos(fotos, i)}>
            <Img foto={f} sizes={tipo === 'carr' ? '(max-width: 899px) 82vw, 34vw' : '(max-width: 899px) 33vw, 16vw'} />
          </button>
        ))}
      </div>
      <button className="r" aria-label="Más fotos" onClick={() => mover(1)}>
        <Flecha />
      </button>
    </div>
  );
}
