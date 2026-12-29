"use client";

import { useEffect, useState } from "react";
import { alt, type Foto, type Video } from "@/lib/datos";
import { useDeslizar } from "@/lib/movimiento";
import { useDialogo } from "./Capas";
import { Chevron } from "./Comunes";
import Img from "./Img";
import Reproductor from "./Reproductor";

type FotoItem = Foto | string;

type Props = { cerrar: () => void } & (
  | { tipo: "fotos"; fotos: FotoItem[]; i: number; titulos?: string[] }
  | { tipo: "video"; video: Video }
);

function esUrl(valor: string): boolean {
  return (
    valor.startsWith("http://") ||
    valor.startsWith("https://") ||
    valor.startsWith("/")
  );
}

export default function Visor(p: Props) {
  const ref = useDialogo(p.cerrar);
  const fotos = p.tipo === "fotos" ? p.fotos : [];
  const titulos = p.tipo === "fotos" ? p.titulos : undefined;
  const [i, setI] = useState(p.tipo === "fotos" ? p.i : 0);
  const varias = fotos.length > 1;
  const mover = (s: number) =>
    varias && setI((v) => (v + s + fotos.length) % fotos.length);
  const dedos = useDeslizar(
    () => mover(1),
    () => mover(-1),
  );

  useEffect(() => {
    if (!varias) return;
    const n = fotos.length;
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") setI((v) => (v - 1 + n) % n);
      if (e.key === "ArrowRight") setI((v) => (v + 1) % n);
    };
    document.addEventListener("keydown", tecla);
    return () => document.removeEventListener("keydown", tecla);
  }, [varias, fotos.length]);

  const fotoActual = fotos[i] ?? "";
  const tituloActual =
    p.tipo === "fotos"
      ? titulos?.[i]?.trim() ||
        (!esUrl(fotoActual) ? alt(fotoActual as Foto) : "")
      : "";

  return (
    <div
      className="visor"
      role="dialog"
      aria-modal="true"
      aria-label={p.tipo === "fotos" ? "Visor de fotos" : "Visor de video"}
      ref={ref}
      onClick={(e) => e.target === e.currentTarget && p.cerrar()}
      {...dedos}
    >
      <button className="x" aria-label="Cerrar" autoFocus onClick={p.cerrar} />
      {varias && (
        <Chevron
          lado="l"
          aria-label="Foto anterior"
          onClick={() => mover(-1)}
        />
      )}
      <div id="vS">
        {p.tipo === "fotos" ? (
          <Img
            key={fotoActual}
            foto={fotoActual}
            alt={tituloActual || undefined}
            sizes="84vw"
            inmediata
          />
        ) : (
          <Reproductor video={p.video} empezar />
        )}
      </div>
      {varias && (
        <Chevron
          lado="r"
          aria-label="Foto siguiente"
          onClick={() => mover(1)}
        />
      )}
      <p id="vC" aria-live="polite">
        {p.tipo === "fotos" &&
          `${tituloActual ? `${tituloActual} · ` : ""}${i + 1} de ${fotos.length}`}
      </p>
    </div>
  );
}
