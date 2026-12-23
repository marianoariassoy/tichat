"use client";

import { useState, type CSSProperties } from "react";
import { NOTAS } from "@/lib/datos";
import { useDeslizar } from "@/lib/movimiento";
import { Boton, Chevron, Puntos } from "../Comunes";
import { Fondo } from "../Movimiento";

// Evita que "de" e "y" queden solas al final del renglón.
const unir = (t: string) => t.replace(/ (de|y) /g, " $1 ");

export default function Actualidad() {
  const [{ i, lado }, setE] = useState({ i: 0, lado: 1 });
  const mover = (s: number) =>
    setE((e) => ({ i: (e.i + s + NOTAS.length) % NOTAS.length, lado: s }));
  const dedos = useDeslizar(
    () => mover(1),
    () => mover(-1),
  );
  const visibles = [0, 1, 2]
    .slice(0, NOTAS.length)
    .map((k) => NOTAS[(i + k) % NOTAS.length]);

  return (
    <section className="actu" id="actualidad" aria-roledescription="carrusel">
      <Fondo foto="monte" />
      <Chevron lado="l" aria-label="Nota anterior" onClick={() => mover(-1)} />
      <div className="cards" key={i} {...dedos}>
        {visibles.map((n, k) => (
          <div
            key={n.slug}
            className={k ? "card" : "card gr"}
            style={{ "--s": lado } as CSSProperties}
          >
            <Puntos />
            <div className="meta">
              {!k && <span>06 - Actualidad</span>}
              <time>{n.f}</time>
            </div>
            <h3>{unir(n.t)}</h3>
            {!k && <p className="p">{n.r}</p>}
            <Boton href={`/actualidad/${n.slug}`}>Leer más</Boton>
          </div>
        ))}
      </div>
      <Chevron lado="r" aria-label="Nota siguiente" onClick={() => mover(1)} />
      <div className="pts">
        {NOTAS.map((n, k) => (
          <button
            key={n.slug}
            className={k === i ? "on" : undefined}
            aria-label={n.t}
            onClick={() => setE({ i: k, lado: k < i ? -1 : 1 })}
          />
        ))}
      </div>
    </section>
  );
}
