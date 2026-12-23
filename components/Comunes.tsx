// Piezas chicas que se repiten en varias secciones.
import Enlace from "./Enlace";

export const Flecha = ({ izq }: { izq?: boolean }) => (
  <svg className={izq ? "izq" : undefined} aria-hidden="true">
    <use href="#flecha" />
  </svg>
);

export const Boton = ({
  href,
  children,
}: {
  href: string;
  children: string;
}) => (
  <Enlace className="btn" href={href}>
    <b>{children}</b>
    <i>
      <Flecha />
    </i>
  </Enlace>
);

export const Puntos = ({ className = "" }: { className?: string }) => (
  <span className={`dots ${className}`} aria-hidden="true">
    <i />
    <i />
    <i />
  </span>
);

export const Logo = () => (
  <Enlace className="logo" href="/" aria-label="Tichat, ir al inicio">
    <svg viewBox="0 0 134.59 36.06">
      <use href="#logo" />
    </svg>
  </Enlace>
);

/** Flechas grandes de los carruseles. */
export const Chevron = ({
  lado,
  ...resto
}: { lado: "l" | "r" } & React.ComponentProps<"button">) => (
  <button className={`ch ${lado}`} {...resto}>
    <svg viewBox="0 0 34 66" aria-hidden="true">
      <path d={lado === "l" ? "M32 2 2 33l30 31" : "m2 2 30 31L2 64"} />
    </svg>
  </button>
);
