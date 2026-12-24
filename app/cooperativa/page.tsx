import type { Metadata } from "next";
import LogoVivo from "@/components/cooperativa/LogoVivo";
import Logros from "@/components/cooperativa/Logros";
import TituloLogros from "@/components/cooperativa/TituloLogros";
import { Fondo, Lectura } from "@/components/Movimiento";
import Tira from "@/components/Tira";
import { COOP } from "@/lib/datos";
import { COOPERATIVA } from "@/lib/textos";

export const metadata: Metadata = {
  title: "Cooperativa N’amel",
  description: COOPERATIVA.b,
};

export default function Cooperativa() {
  return (
    <main className="coop">
      <LogoVivo />
      <section className="n-txt">
        <Lectura>{COOPERATIVA.a}</Lectura>
      </section>
      <div className="n-foto">
        <Fondo foto="mesa" />
      </div>
      <section className="n-txt">
        <Lectura>{COOPERATIVA.b}</Lectura>
      </section>
      <section className="n-que" id="que-conseguimos">
        <TituloLogros />
        <Logros />
      </section>
      <Tira fotos={COOP} tipo="carr" />
      <div className="n-pie in">
        <svg viewBox="0 0 586.71 77.12" aria-hidden="true">
          <use href="#namel" fill="#967d75" />
        </svg>
        <em>
          Cooperativa <span>/2026</span>
          <br />
          de mujeres artesanas
        </em>
      </div>
    </main>
  );
}
