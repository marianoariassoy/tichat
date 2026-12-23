"use client";

import { useRef } from "react";
import { useVisible } from "@/lib/movimiento";
import { HILO_A } from "@/lib/trazos";

/** Hilo blanco que se dibuja solo al abrir la página. */
export default function HiloHero() {
  const ref = useRef<SVGSVGElement>(null);
  const v = useVisible(ref, 0);
  return (
    <svg
      ref={ref}
      className={`hilo-hero ${v ? "in-v" : ""}`}
      viewBox="0 0 772 202"
      preserveAspectRatio="xMaxYMax meet"
      aria-hidden="true"
    >
      <g transform="translate(86 -911.6) scale(.914 1.08)">
        <path
          pathLength={1}
          fill="none"
          stroke="#fff"
          strokeWidth="23"
          d={HILO_A}
        />
      </g>
    </svg>
  );
}
