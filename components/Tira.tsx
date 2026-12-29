"use client";

import { useRef } from "react";
import { alt, type Foto } from "@/lib/datos";
import { quieto } from "@/lib/movimiento";
import { useCapas } from "./Capas";
import { Flecha } from "./Comunes";
import Img from "./Img";

type FotoItem = Foto | string;

function esUrl(valor: string): boolean {
  return (
    valor.startsWith("http://") ||
    valor.startsWith("https://") ||
    valor.startsWith("/")
  );
}

/** Tira de fotos deslizable. `tipo` elige el estilo: carrusel grande o miniaturas de la nota. */
export default function Tira({
  fotos,
  tipo,
  titulos,
}: {
  fotos: FotoItem[];
  tipo: "carr" | "mini";
  titulos?: string[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { abrirFotos } = useCapas();

  const mover = (s: number) => {
    const c = ref.current;
    if (!c || !c.firstElementChild) return;
    const fin = c.scrollLeft + c.clientWidth > c.scrollWidth - 8;
    const inicio = c.scrollLeft < 8;
    const ancho = (c.firstElementChild as HTMLElement).offsetWidth;
    const left =
      s > 0 && fin
        ? 0
        : s < 0 && inicio
          ? c.scrollWidth
          : c.scrollLeft + s * ancho;
    c.scrollTo({ left, behavior: quieto() ? "auto" : "smooth" });
  };

  if (!fotos.length) return null;

  const sizes =
    tipo === "carr"
      ? "(max-width: 899px) 82vw, 34vw"
      : "(max-width: 899px) 33vw, 16vw";

  return (
    <div className={tipo}>
      <button
        type="button"
        className="l"
        aria-label="Fotos anteriores"
        onClick={() => mover(-1)}
      >
        <Flecha izq />
      </button>
      <div className={`${tipo}-s`} ref={ref}>
        {fotos.map((f, i) => {
          const etiqueta =
            titulos?.[i]?.trim() ||
            (!esUrl(f) ? alt(f as Foto) : `Foto ${i + 1}`);
          return (
            <button
              key={`${f}-${i}`}
              type="button"
              aria-label={`Ampliar: ${etiqueta}`}
              onClick={() => abrirFotos(fotos, i, titulos)}
            >
              <Img foto={f} alt={etiqueta} sizes={sizes} />
            </button>
          );
        })}
      </div>
      <button
        type="button"
        className="r"
        aria-label="Más fotos"
        onClick={() => mover(1)}
      >
        <Flecha />
      </button>
    </div>
  );
}
