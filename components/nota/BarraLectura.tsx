'use client';

import { useRef } from 'react';
import { lim, useScroll } from '@/lib/movimiento';

/** Línea coral que avanza a medida que se lee la nota. */
export default function BarraLectura() {
  const ref = useRef<HTMLDivElement>(null);
  useScroll(() => {
    const r = document.querySelector('article')?.getBoundingClientRect();
    if (r) ref.current?.style.setProperty('--p', String(lim((innerHeight * 0.5 - r.top) / r.height)));
  });
  return <div className="lectura" ref={ref} />;
}
