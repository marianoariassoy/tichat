/* eslint-disable @next/next/no-img-element -- son logos chicos: no hace falta optimizarlos */
import type { CSSProperties } from "react";
import { obtenerColaboracion } from "@/lib/api";
import { RED } from "@/lib/textos";
import Enlace from "../Enlace";
import { Aparece, Titulo } from "../Movimiento";

export const dynamic = "force-dynamic";

export default async function Colaboracion() {
  const logos = await obtenerColaboracion();

  return (
    <section className="red in" id="red">
      <Aparece as="p" className="eye">
        07 - Red de colaboración
      </Aparece>
      <Titulo className="t1">{RED.t}</Titulo>
      <Aparece as="p" className="p">
        {RED.a}
      </Aparece>
      <ul className="logos">
        {logos.map((l, idx) => (
          <Aparece as="li" key={`${l.rol}-${l.src}-${idx}`}>
            <span>{l.rol}</span>
            <img
              src={l.src}
              alt={l.alt}
              style={{ "--w": l.ancho } as CSSProperties}
            />
          </Aparece>
        ))}
      </ul>
      <Aparece as="p" className="p">
        {RED.b}
        <Enlace href="/#contacto">contactanos</Enlace>.
      </Aparece>
    </section>
  );
}
