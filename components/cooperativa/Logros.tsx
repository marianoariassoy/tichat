'use client';

import { useRef, useState } from 'react';
import { LOGROS } from '@/lib/datos';
import { quieto, useScroll } from '@/lib/movimiento';

/** Lista que se enciende a medida que se baja. */
export default function Logros() {
  const ref = useRef<HTMLOListElement>(null);
  const [vistos, setVistos] = useState(0);
  useScroll(() => {
    const n = [...ref.current!.children].filter((li) => li.getBoundingClientRect().top < innerHeight * 0.66).length;
    setVistos(quieto() ? LOGROS.length : n);
  });
  return (
    <ol className="logros" ref={ref}>
      {LOGROS.map((t, i) => (
        <li key={t} className={i < vistos ? 'on' : undefined}>
          <b>0{i + 1}.</b>
          <p>{t}</p>
        </li>
      ))}
    </ol>
  );
}
