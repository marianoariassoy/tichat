import type { Metadata } from "next";
import { Puntos } from "@/components/Comunes";
import Img from "@/components/Img";
import { Aparece, Foto, Linea, Titulo, Trazo } from "@/components/Movimiento";
import HiloHero from "@/components/programa/HiloHero";
import Pasos from "@/components/programa/Pasos";
import { PROGRAMA } from "@/lib/textos";
import { HILO_A, HILO_B } from "@/lib/trazos";

export const metadata: Metadata = {
  title: "El programa",
  description: PROGRAMA.p[0],
};

const Parrafos = ({
  p,
  className = "p",
}: {
  p: string[];
  className?: string;
}) =>
  p.map((t, i) => (
    <Aparece as="p" className={className} key={`${i}-${t.slice(0, 24)}`}>
      {t}
    </Aparece>
  ));

export default function Programa() {
  const { chaco, modelo, innovacion, futuro } = PROGRAMA;

  return (
    <main className="programa overflow-x-clip">
      <section className="hero pag">
        <div className="hero-bg">
          <Img foto="entrevista" sizes="100vw" className="on" inmediata />
        </div>
        <HiloHero />
        <Puntos className="hero-d" />
        <div className="in hero-in">
          <p className="eye bl">El programa</p>
          <Titulo as="h1" className="t1">
            {PROGRAMA.t}
          </Titulo>
          <Parrafos p={PROGRAMA.p} className="hero-p" />
        </div>
      </section>

      <section className="duo a min-w-0" id="chaco">
        <div className="duo-t min-w-0">
          <Titulo className="t2">{chaco.t}</Titulo>
          <Linea />
          <Parrafos p={chaco.p} />
        </div>
        <Foto foto="recorrido" sizes="(max-width: 899px) 100vw, 55vw" />
      </section>

      <section className="modelo in" id="modelo">
        <Titulo className="t2 coral">{modelo.t}</Titulo>
        <Linea />
        <Parrafos p={modelo.p} />
      </section>

      <div className="foto-hilo relative max-w-full overflow-clip">
        {/* recorte de mujer-monte.webp que coincide con el dibujo del hilo */}
        <Img
          foto="mujer-monte"
          archivo="hilo"
          sizes="(max-width: 700px) 100vw, 100vw"
        />
        <svg
          viewBox="0 0 1920 1120"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g fill="none" stroke="#fff">
            <g clipPath="url(#corteA)">
              <Trazo d={HILO_A} desde={0.2} hasta={0.2} strokeWidth={22.4} />
            </g>
            <Trazo d={HILO_B} desde={0.2} hasta={0.2} strokeWidth={20} />
          </g>
        </svg>
      </div>

      <section className="duo b min-w-0" id="innovacion-biocultural">
        <Foto foto="fibra-verde" sizes="(max-width: 899px) 100vw, 55vw" />
        <div className="duo-t min-w-0">
          <Titulo className="t2 verde">{innovacion.t}</Titulo>
          <Linea />
          <Parrafos p={innovacion.p} />
        </div>
      </section>

      <section className="como in" id="como-trabajamos">
        <Titulo className="t2">¿Cómo trabajamos?</Titulo>
        <Pasos />
      </section>

      <section className="duo c min-w-0" id="hacia-donde-vamos">
        <div className="duo-t min-w-0">
          <Titulo className="t2">{futuro.t}</Titulo>
          <Linea />
          <Parrafos p={futuro.p} />
        </div>
        <Foto foto="charla" sizes="(max-width: 899px) 100vw, 55vw" />
      </section>
    </main>
  );
}
