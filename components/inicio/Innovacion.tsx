import { INNOVACION } from "@/lib/textos";
import { Aparece, Fondo, Titulo } from "../Movimiento";
import Onda from "./Onda";

export default function Innovacion() {
  return (
    <section className="inno" id="innovacion">
      <Fondo foto="manos" />
      <div className="in">
        <Aparece as="p" className="eye">
          04 - Innovación
        </Aparece>
        <Titulo className="t1">{INNOVACION.t}</Titulo>
        <Aparece as="p" className="lead">
          {INNOVACION.pregunta}
        </Aparece>
        <Onda />
        <Aparece className="lead">
          {INNOVACION.cierre.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Aparece>
      </div>
    </section>
  );
}
