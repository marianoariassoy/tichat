"use client";

import { useEffect, useState } from "react";
import { HERO } from "@/lib/datos";
import { quieto, useDeslizar } from "@/lib/movimiento";
import { Boton, Puntos } from "../Comunes";
import Img from "../Img";

const PAUSA = 7000; // igual que la animación "barra" de styles/04-hero.css

export default function Hero() {
  const [i, setI] = useState(0);
  const mover = (s: number) => setI((v) => (v + s + HERO.length) % HERO.length);
  const dedos = useDeslizar(
    () => mover(1),
    () => mover(-1),
  );

  useEffect(() => {
    if (quieto()) return;
    const id = setInterval(() => {
      if (!document.hidden && scrollY < innerHeight)
        setI((v) => (v + 1) % HERO.length);
    }, PAUSA);
    return () => clearInterval(id);
  }, [i]);

  const s = HERO[i];
  return (
    <section className="hero" aria-roledescription="carrusel" {...dedos}>
      <div className="hero-bg">
        {HERO.map((h, k) => (
          <Img
            key={h.n}
            foto={h.foto}
            sizes="100vw"
            className={k === i ? "on" : undefined}
            inmediata={k === 0}
          />
        ))}
      </div>
      <div className="in hero-in">
        <div key={s.n} className="cambia">
          <p className="eye">
            {s.n} - {s.sec}
          </p>
          <h1 className="t1">{s.t}</h1>
          <p className="hero-p">{s.p}</p>
          <Boton href={s.h}>{s.b}</Boton>
        </div>
        <div className="hero-foot">
          <div className="thumbs">
            {HERO.map((h, k) => (
              <button
                key={h.n}
                className={k === i ? "on" : undefined}
                aria-label={`${h.sec}: ${h.corto}`}
                onClick={() => setI(k)}
              >
                <Img
                  foto={h.mini}
                  sizes="(max-width: 899px) 33vw, 12vw"
                  inmediata="baja"
                />
                <span>
                  <small>
                    {h.n}
                    <br />
                    {h.sec}
                  </small>
                  <em style={{ fontStyle: "normal" }}>{h.corto}</em>
                </span>
              </button>
            ))}
          </div>
          <p className="tag">
            <Puntos className="v" />
            Programa de
            <br />
            innovación biocultural
          </p>
        </div>
      </div>
    </section>
  );
}
