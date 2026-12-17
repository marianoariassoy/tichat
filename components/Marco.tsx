"use client";

import { usePathname } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { MENU } from "@/lib/datos";
import { HILO_A } from "@/lib/trazos";
import { pedirCuadro, useScroll } from "@/lib/movimiento";
import { useCapas } from "./Capas";
import { Logo } from "./Comunes";
import Enlace from "./Enlace";
import { enSalto } from "./Navegacion";
import Redes from "./Redes";

/** Barra, menú del celular y pie, alrededor de cada página. */
export default function Marco({ children }: { children: ReactNode }) {
  const ruta = usePathname();
  const { abrirBuscador } = useCapas();
  const [menu, setMenu] = useState(false);
  const [seccion, setSeccion] = useState("");
  const fija = useBarraFija();

  useScroll(() => {
    if (ruta !== "/" || enSalto()) return;
    let a = "";
    for (const [, href] of MENU) {
      const s = document.getElementById(href.split("#")[1] ?? "");
      if (s && s.getBoundingClientRect().top < innerHeight * 0.45) a = href;
    }
    setSeccion(a);
  });

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    if (!menu) return;
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("keydown", tecla);
    return () => document.removeEventListener("keydown", tecla);
  }, [menu]);

  const activa = ruta.startsWith("/programa")
    ? "/programa"
    : ruta.startsWith("/cooperativa")
      ? "/#comunidades"
      : ruta.startsWith("/actualidad")
        ? "/#actualidad"
        : ruta === "/"
          ? seccion
          : "";

  const enlaces = (
    <div className="font-medium text-xs">
      {MENU.map(([t, href], i) => (
        <Enlace
          key={href}
          href={href}
          aria-current={href === activa ? "true" : undefined}
          style={{ "--i": i } as CSSProperties}
          onClick={() => setMenu(false)}
        >
          {t}
        </Enlace>
      ))}
    </div>
  );
  const buscar = () => {
    setMenu(false);
    abrirBuscador();
  };
  const clase = [
    ruta === "/" && "en-inicio",
    ruta.startsWith("/cooperativa") && "en-coop",
    menu && "menu-on",
  ];

  return (
    <div className={clase.filter(Boolean).join(" ")}>
      <a className="skip" href="#contenido">
        Ir al contenido
      </a>
      <header className={`bar ${fija}`}>
        <Logo />
        <nav className="nav" aria-label="Principal">
          {enlaces}
        </nav>
        <button className="buscar" aria-label="Buscar" onClick={buscar}>
          <span className="text-xs font-medium">Buscar</span>
        </button>
        <button
          className="burger"
          aria-label={menu ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menu}
          onClick={() => setMenu((m) => !m)}
        >
          <i />
          <i />
        </button>
      </header>
      {menu && (
        <div className="menu">
          <nav aria-label="Menú">
            {enlaces}
            <button className="buscar" onClick={buscar}>
              Buscar
            </button>
          </nav>
          <svg className="menu-h" viewBox="-94 830 900 290" aria-hidden="true">
            <path
              fill="none"
              stroke="#6c9a88"
              strokeWidth="22"
              pathLength={1}
              d={HILO_A}
            />
          </svg>
        </div>
      )}

      <div id="contenido">{children}</div>

      <footer className="pie">
        <div className="in">
          <div className="pie-a">
            <Logo />
            <button className="buscar" onClick={buscar}>
              Buscar
            </button>
          </div>
          <div className="pie-b">
            <nav aria-label="Pie de página">{enlaces}</nav>
            <div className="redes">
              <b>Nuestras Redes</b>
              <Redes />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

/** La barra queda arriba en la portada y vuelve, fija, cuando se sube. Devuelve sus clases. */
function useBarraFija() {
  const [clase, setClase] = useState("");
  const actual = useRef({ clase: "", y: 0 });
  useScroll(() => {
    const a = actual.current;
    const y = scrollY;
    let c = a.clase;
    if (y > innerHeight * 0.7) {
      if (!c) {
        c = "fija"; // primero se ubica fuera de la pantalla; la transición se activa en el cuadro siguiente
        requestAnimationFrame(pedirCuadro);
      } else if (c === "fija") c = "fija lista";
      else if (Math.abs(y - a.y) > 4)
        c = y < a.y && !enSalto() ? "fija lista ve" : "fija lista";
    } else if (y < 90 || c !== "fija lista ve") c = "";
    actual.current = { clase: c, y };
    setClase(c);
  });
  return clase;
}
