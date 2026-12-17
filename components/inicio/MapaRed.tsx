'use client';

import { useEffect, useRef, useState } from 'react';
import { quieto } from '@/lib/movimiento';
import { LINEAS, PUNTOS } from '@/lib/red';

/** Red de comunidades: se dibuja al aparecer, respira y se abre alrededor del puntero. */
export default function MapaRed() {
  const ref = useRef<SVGSVGElement>(null);
  const puntero = useRef([-9e3, -9e3]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const svg = ref.current!;
    const lineas = svg.querySelectorAll('line');
    const circulos = svg.querySelectorAll('circle');
    const corrido = PUNTOS.map(() => [0, 0]);
    let id = 0;

    // Mueve los nodos directo en el SVG: son 60 por segundo, sin pasar por React.
    const latir = (ms: number) => {
      const t = ms / 1000;
      const [mx, my] = puntero.current;
      PUNTOS.forEach((p, i) => {
        const dx = p.x - mx;
        const dy = p.y - my;
        const d = Math.hypot(dx, dy) || 1;
        const f = d < 170 ? ((170 - d) / 170) * 34 : 0;
        const c = corrido[i];
        c[0] += (Math.sin(t * 0.7 + i * 1.7) * 5 + (dx / d) * f - c[0]) * 0.1;
        c[1] += (Math.cos(t * 0.6 + i * 2.3) * 5 + (dy / d) * f - c[1]) * 0.1;
        circulos[i].setAttribute('cx', (p.x + c[0]).toFixed(1));
        circulos[i].setAttribute('cy', (p.y + c[1]).toFixed(1));
      });
      LINEAS.forEach(([a, b], i) => {
        const l = lineas[i];
        l.setAttribute('x1', (PUNTOS[a].x + corrido[a][0]).toFixed(1));
        l.setAttribute('y1', (PUNTOS[a].y + corrido[a][1]).toFixed(1));
        l.setAttribute('x2', (PUNTOS[b].x + corrido[b][0]).toFixed(1));
        l.setAttribute('y2', (PUNTOS[b].y + corrido[b][1]).toFixed(1));
      });
      id = requestAnimationFrame(latir);
    };

    // Solo se anima mientras está en pantalla.
    const ojo = new IntersectionObserver(
      ([e]) => {
        cancelAnimationFrame(id);
        if (!e.isIntersecting) return;
        setVisible(true);
        if (!quieto()) id = requestAnimationFrame(latir);
      },
      { threshold: 0.15 },
    );
    ojo.observe(svg);
    return () => {
      ojo.disconnect();
      cancelAnimationFrame(id);
    };
  }, []);

  return (
    <svg
      ref={ref}
      className={`net ${visible ? 'in-v' : ''}`}
      viewBox="0 0 1300 745"
      role="img"
      aria-label="Red de puntos conectados que representa a las comunidades del territorio"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        puntero.current = [((e.clientX - r.left) / r.width) * 1300, ((e.clientY - r.top) / r.height) * 745];
      }}
      onPointerLeave={() => {
        puntero.current = [-9e3, -9e3];
      }}
    >
      {LINEAS.map(([a, b], i) => (
        <line
          key={i}
          pathLength={1}
          x1={PUNTOS[a].x}
          y1={PUNTOS[a].y}
          x2={PUNTOS[b].x}
          y2={PUNTOS[b].y}
          style={{ transitionDelay: `${(PUNTOS[a].x / 2200).toFixed(2)}s` }}
        />
      ))}
      {PUNTOS.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={p.r}
          fill={p.c}
          style={{ transitionDelay: `${(p.x / 2000 + 0.1).toFixed(2)}s` }}
        />
      ))}
    </svg>
  );
}
