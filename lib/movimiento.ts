'use client';

import { useEffect, useLayoutEffect, useRef, useState, type RefObject, type TouchEvent } from 'react';

export const lim = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** true si la persona pidió menos animaciones en su sistema. */
export const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── scroll compartido: un solo listener para todo el sitio ── */
const oyentes = new Set<() => void>();
let pendiente = false;
export const pedirCuadro = () => {
  if (pendiente) return;
  pendiente = true;
  requestAnimationFrame(() => {
    pendiente = false;
    oyentes.forEach((f) => f());
  });
};

/** Ejecuta `f` en cada cuadro de scroll o cambio de tamaño, y al montar. */
export function useScroll(f: () => void) {
  const ultima = useRef(f);
  useEffect(() => {
    ultima.current = f;
  });
  // useLayoutEffect: se da de baja en el mismo instante en que el elemento sale de la página.
  useLayoutEffect(() => {
    const g = () => ultima.current();
    if (!oyentes.size) {
      addEventListener('scroll', pedirCuadro, { passive: true });
      addEventListener('resize', pedirCuadro);
    }
    oyentes.add(g);
    pedirCuadro();
    return () => {
      oyentes.delete(g);
      if (!oyentes.size) {
        removeEventListener('scroll', pedirCuadro);
        removeEventListener('resize', pedirCuadro);
      }
    };
  }, []);
}

/** Pasa a true la primera vez que el elemento entra en pantalla (o si ya quedó arriba). */
export function useVisible<T extends Element>(ref: RefObject<T | null>, margen = 10) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const ojo = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setVisible(true);
        ojo.disconnect();
      },
      { rootMargin: `99999px 0px -${margen}% 0px` },
    );
    if (ref.current) ojo.observe(ref.current);
    return () => ojo.disconnect();
  }, [ref, margen]);
  return visible;
}

/** Deslizar con el dedo a izquierda o derecha. */
export function useDeslizar(izquierda: () => void, derecha: () => void) {
  const inicio = useRef([0, 0]);
  return {
    onTouchStart: (e: TouchEvent) => {
      inicio.current = [e.touches[0].clientX, e.touches[0].clientY];
    },
    onTouchEnd: (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - inicio.current[0];
      const dy = e.changedTouches[0].clientY - inicio.current[1];
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.6) (dx < 0 ? izquierda : derecha)();
    },
  };
}
