"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { PASOS } from "@/lib/datos";
import { quieto } from "@/lib/movimiento";

/** Pasos de trabajo: avanzan solos hasta que la persona elige uno. */
export default function Pasos() {
  const [i, setI] = useState(0);
  const [solo, setSolo] = useState(true);

  useEffect(() => {
    if (!solo || quieto()) return;
    const id = setInterval(
      () => !document.hidden && setI((v) => (v + 1) % PASOS.length),
      4500,
    );
    return () => clearInterval(id);
  }, [solo]);

  const elegir = (k: number) => {
    setSolo(false);
    setI(k);
  };
  const p = PASOS[i];
  return (
    <>
      <div
        className="pasos"
        role="tablist"
        aria-label="Cómo trabajamos"
        style={{ "--p": 0.07 + i * 0.216 } as CSSProperties}
      >
        {PASOS.map((s, k) => (
          <button
            key={s.t}
            role="tab"
            aria-selected={k === i}
            aria-label={s.t}
            className={k === i ? "on" : undefined}
            style={{ "--c": s.c } as CSSProperties}
            onClick={() => elegir(k)}
          >
            <svg aria-hidden="true">
              <use href={`#${s.ic}`} />
            </svg>
          </button>
        ))}
      </div>
      <div className="paso-t" role="tabpanel" key={i}>
        <h3>{p.t}</h3>
        <p>{p.p}</p>
      </div>
      <div className="pts pp">
        {PASOS.map((s, k) => (
          <button
            key={s.t}
            className={k === i ? "on" : undefined}
            aria-label={`Paso ${k + 1}`}
            style={{ "--c": k === 1 ? "#2e4d5e" : s.c } as CSSProperties}
            onClick={() => elegir(k)}
          />
        ))}
      </div>
    </>
  );
}
