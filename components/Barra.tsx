"use client";

import { useRef } from "react";
import { lim, useScroll } from "@/lib/movimiento";

/** Barra de progreso según el scroll total de la sección principal. */
export default function BarraLecturaHome() {
  const ref = useRef<HTMLDivElement>(null);

  useScroll(() => {
    const el = document.documentElement;
    const total = el.scrollHeight - window.innerHeight;
    const progreso = total > 0 ? lim(window.scrollY / total) : 0;
    ref.current?.style.setProperty("--p", String(progreso));
  });

  return <div className="lectura" ref={ref} />;
}
