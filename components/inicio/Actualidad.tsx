"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { obtenerActualidad, type NotaActualidad } from "@/lib/api";
import { useDeslizar } from "@/lib/movimiento";
import { Boton, Chevron, Puntos } from "../Comunes";
import { Fondo } from "../Movimiento";
import Loader from "@/components/Loader";

// Evita que "de" e "y" queden solas al final del renglón.
const unir = (t: string) => t.replace(/ (de|y) /g, " $1\u00a0");

export default function Actualidad() {
  const [notas, setNotas] = useState<NotaActualidad[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [{ i, lado }, setE] = useState({ i: 0, lado: 1 });

  useEffect(() => {
    let activo = true;

    async function cargarActualidad() {
      setCargando(true);
      setError(null);

      try {
        const datos = await obtenerActualidad();
        if (!activo) return;
        setNotas(datos);
        setE({ i: 0, lado: 1 });
      } catch {
        if (!activo) return;
        setError("No se pudieron cargar las novedades.");
        setNotas([]);
      } finally {
        if (activo) setCargando(false);
      }
    }

    cargarActualidad();

    return () => {
      activo = false;
    };
  }, []);

  const total = notas.length;
  const indice = total > 0 ? i % total : 0;

  const mover = (s: number) => {
    if (total === 0) return;
    setE((e) => ({ i: (e.i + s + total) % total, lado: s }));
  };

  const dedos = useDeslizar(
    () => mover(1),
    () => mover(-1),
  );

  const visibles =
    total > 0
      ? [0, 1, 2].slice(0, total).map((k) => notas[(indice + k) % total])
      : [];

  return (
    <section className="actu" id="actualidad" aria-roledescription="carrusel">
      <Fondo foto="monte" />
      {total > 1 && (
        <Chevron
          lado="l"
          aria-label="Nota anterior"
          onClick={() => mover(-1)}
        />
      )}

      {cargando ? (
        <div className="cards">
          <div className="card gr">
            <Puntos />
            <div className="meta">
              <span>06 - Actualidad</span>
            </div>
            <Loader />
          </div>
        </div>
      ) : error ? (
        <div className="cards">
          <div className="card gr">
            <Puntos />
            <div className="meta">
              <span>06 - Actualidad</span>
            </div>
            <p className="p">{error}</p>
          </div>
        </div>
      ) : total === 0 ? (
        <div className="cards">
          <div className="card gr">
            <Puntos />
            <div className="meta">
              <span>06 - Actualidad</span>
            </div>
            <p className="p">No hay notas publicadas por el momento.</p>
          </div>
        </div>
      ) : (
        <div className="cards" key={indice} {...dedos}>
          {visibles.map((n, k) => (
            <div
              key={`${n.slug}-${n.id}`}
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
      )}

      {total > 1 && (
        <Chevron
          lado="r"
          aria-label="Nota siguiente"
          onClick={() => mover(1)}
        />
      )}

      {total > 0 && (
        <div className="pts">
          {notas.map((n, k) => (
            <button
              key={`${n.slug}-${n.id}`}
              type="button"
              className={k === indice ? "on" : undefined}
              aria-label={n.t}
              onClick={() => setE({ i: k, lado: k < indice ? -1 : 1 })}
            />
          ))}
        </div>
      )}
    </section>
  );
}
