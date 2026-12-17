"use client";

import { useState, type CSSProperties } from "react";
import { buscar, llano, recorte } from "@/lib/buscar";
import { useDialogo } from "./Capas";
import Enlace from "./Enlace";

function Marcado({ texto, q }: { texto: string; q: string }) {
  const i = llano(texto).indexOf(llano(q));
  if (i < 0 || llano(texto).length !== texto.length) return texto;
  return (
    <>
      {texto.slice(0, i)}
      <mark>{texto.slice(i, i + q.length)}</mark>
      {texto.slice(i + q.length)}
    </>
  );
}

export default function Buscador({ cerrar }: { cerrar: () => void }) {
  const ref = useDialogo(cerrar);
  const [texto, setTexto] = useState("");
  const q = texto.trim();
  const lista = buscar(q);
  const estado =
    q.length < 2
      ? "Probá con chaguar, cooperativa, innovación o Tartagal."
      : lista.length
        ? `${lista.length} ${lista.length === 1 ? "resultado" : "resultados"}`
        : `Sin resultados para “${q}”. Probá con otra palabra.`;

  return (
    <div
      className="busca"
      id="busca"
      role="dialog"
      aria-modal="true"
      aria-label="Buscar en el sitio"
      ref={ref}
    >
      <div className="in">
        <button className="x" aria-label="Cerrar" onClick={cerrar} />
        <input
          id="q"
          type="search"
          autoFocus
          autoComplete="off"
          placeholder="¿Qué estás buscando?"
          aria-label="Buscar"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <p id="qn" aria-live="polite">
          {estado}
        </p>
        <div id="qr">
          {lista.map((e, i) => (
            <Enlace
              key={e.href}
              href={e.href}
              onClick={cerrar}
              style={{ "--i": i } as CSSProperties}
            >
              <b>
                <Marcado texto={e.t} q={q} />
              </b>
              <span>
                <Marcado texto={recorte(e.p, q)} q={q} />
              </span>
            </Enlace>
          ))}
        </div>
      </div>
    </div>
  );
}
