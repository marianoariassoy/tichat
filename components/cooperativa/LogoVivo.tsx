"use client";

import { useRef } from "react";
import { lim, quieto, useScroll } from "@/lib/movimiento";

/** La N de N’amel con la foto adentro: crece apenas mientras se baja. */
export default function LogoVivo() {
  const caja = useRef<HTMLElement>(null);
  const logo = useRef<SVGSVGElement>(null);
  const foto = useRef<SVGImageElement>(null);
  useScroll(() => {
    if (quieto()) return;
    const r = caja.current!.getBoundingClientRect();
    const k = lim(-r.top / r.height);
    logo.current!.style.setProperty("--z", String(1 + k * 0.35));
    foto.current!.setAttribute(
      "transform",
      `translate(0 ${(-k * 90).toFixed(1)})`,
    );
  });
  return (
    <section className="n-hero" ref={caja}>
      <h1 className="sr">Cooperativa N’amel</h1>
      <svg
        id="nBig"
        ref={logo}
        viewBox="585 259 751 715"
        role="img"
        aria-label="N’amel"
      >
        <clipPath id="nClip">
          <use
            href="#nshape"
            transform="translate(585 259) scale(3.234 3.164)"
          />
        </clipPath>
        <g clipPath="url(#nClip)">
          <image
            ref={foto}
            href="/img/aguja.webp"
            x="419"
            y="225"
            width="1334"
            height="890"
            preserveAspectRatio="xMidYMid slice"
          />
        </g>
        <use href="#namel" transform="translate(667 591)" fill="#f2ebdd" />
      </svg>
    </section>
  );
}
