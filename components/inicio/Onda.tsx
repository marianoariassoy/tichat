"use client";

import { useRef, useState, type CSSProperties } from "react";
import { INNOVA } from "@/lib/datos";
import { lim, quieto, useScroll } from "@/lib/movimiento";

// Posiciones sobre el dibujo de 1632 × 537: punto (x, y), altura del ícono
// y en qué parte del recorrido (0 a 1) pasa la línea por ahí.
const LUGAR = [
  { x: 160, y: 510, icono: 385, paso: 0.131 },
  { x: 489, y: 27, icono: 148, paso: 0.312 },
  { x: 819, y: 513, icono: 390, paso: 0.493 },
  { x: 1140, y: 24, icono: 150, paso: 0.674 },
  { x: 1478, y: 513, icono: 394, paso: 0.856 },
];
const ONDA =
  "M0 121V348A163.2 163.2 0 0 0 326.4 348V190A163.2 163.2 0 0 1 652.8 190V348A163.2 163.2 0 0 0 979.2 348V190A163.2 163.2 0 0 1 1305.6 190V348A163.2 163.2 0 0 0 1632 348V70";

/** Línea que recorre los cinco ejes a medida que se baja. En celular es una lista vertical. */
export default function Onda() {
  const ref = useRef<HTMLDivElement>(null);
  const lista = useRef<HTMLOListElement>(null);
  const [vistos, setVistos] = useState(0);

  useScroll(() => {
    const e = ref.current!;
    const r = e.getBoundingClientRect();
    const k = quieto()
      ? 1
      : lim((innerHeight * 0.78 - r.top) / (r.height + innerHeight * 0.12));
    e.style.setProperty("--p", String(k));
    const horizontal = innerWidth >= 1200; // igual que en styles/07-innovacion.css
    const n = horizontal
      ? LUGAR.filter((l) => k >= l.paso - 0.02).length
      : [...lista.current!.children].filter(
          (li) => li.getBoundingClientRect().top < innerHeight * 0.8,
        ).length;
    setVistos(quieto() ? LUGAR.length : n);
  });

  return (
    <div className="onda" ref={ref}>
      <svg className="onda-l" viewBox="0 0 1632 537" aria-hidden="true">
        <path
          pathLength={1}
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          d={ONDA}
        />
      </svg>
      <ol ref={lista}>
        {INNOVA.map((s, i) => {
          const l = LUGAR[i];
          const vars = {
            "--c": s.c,
            "--x": `${l.x / 16.32}%`,
            "--y0": `${l.y / 5.37}%`,
            "--yi": `${l.icono / 5.37}%`,
          } as CSSProperties;
          return (
            <li
              key={s.t}
              className={`${i % 2 ? "ar" : "ab"} ${i < vistos ? "on" : ""}`}
              style={vars}
            >
              <span className="d" />
              <svg aria-hidden="true">
                <use href={`#${s.ic}`} />
              </svg>
              <p>
                <b>{s.t}</b> {s.p}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
