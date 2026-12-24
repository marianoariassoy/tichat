"use client";
// Piezas animadas reutilizables. Los estilos están en styles/17-apariciones.css.

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import type { Foto as ClaveFoto } from "@/lib/datos";
import { lim, quieto, useScroll, useVisible } from "@/lib/movimiento";
import Img from "./Img";

const clases = (...c: (string | false | undefined)[]) =>
  c.filter(Boolean).join(" ") || undefined;

/** Aparece desde abajo al entrar en pantalla. */
export function Aparece({
  as: E = "div",
  className,
  children,
}: {
  as?: ElementType;
  className?: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const v = useVisible(ref);
  return (
    <E ref={ref} data-r className={clases(className, v && "in-v")}>
      {children}
    </E>
  );
}

/** Título que se arma palabra por palabra. */
export function Titulo({
  as: E = "h2",
  className,
  children,
}: {
  as?: ElementType;
  className?: string;
  children: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const v = useVisible(ref);
  return (
    <E ref={ref} data-w className={clases(className, v && "in-v")}>
      {children.split(" ").flatMap((p, i) => [
        i ? " " : "",
        <span key={i} className="w" style={{ "--i": i } as CSSProperties}>
          {p}
        </span>,
      ])}
    </E>
  );
}

/** Línea que crece de izquierda a derecha. */
export function Linea() {
  const ref = useRef<HTMLHRElement>(null);
  const v = useVisible(ref);
  return <hr ref={ref} data-hr className={clases(v && "in-v")} />;
}

/** Foto que se descubre y se desplaza apenas con el scroll. */
export function Foto({
  foto,
  alt,
  sizes = "(max-width: 899px) 100%, 55vw",
}: {
  foto: ClaveFoto;
  alt?: string;
  sizes?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [v, setV] = useState(false);
  useScroll(() => {
    const e = ref.current;
    if (!e) return;
    const r = e.getBoundingClientRect();
    if (r.height && r.top < innerHeight * 0.82) setV(true);
    paralaje(e, r, 0.065);
  });
  return (
    <figure ref={ref} className={clases("ph", v && "in-v")} data-ph>
      <Img foto={foto} alt={alt} sizes={sizes} />
    </figure>
  );
}

/** Foto de fondo a todo el ancho, con paralaje. */
export function Fondo({ foto }: { foto: ClaveFoto }) {
  const ref = useRef<HTMLDivElement>(null);
  useScroll(
    () =>
      ref.current &&
      paralaje(ref.current, ref.current.getBoundingClientRect(), 0.11),
  );
  return (
    <div className="bg" ref={ref}>
      <Img foto={foto} sizes="100vw" />
    </div>
  );
}

function paralaje(e: HTMLElement, r: DOMRect, fuerza: number) {
  if (quieto() || !r.height || r.bottom < -80 || r.top > innerHeight + 80)
    return;
  const k = lim(
    (r.top + r.height / 2 - innerHeight / 2) / (innerHeight / 2 + r.height / 2),
    -1,
    1,
  );
  e.style.setProperty("--y", `${(-k * fuerza * r.height).toFixed(1)}px`);
}

/** Trazo de SVG que se dibuja con el scroll. `desde` y `hasta` son alturas de la pantalla (1 = abajo, 0 = arriba). */
export function Trazo({
  d,
  desde,
  hasta,
  ...resto
}: {
  d: string;
  desde: number;
  hasta: number;
  transform?: string;
  strokeWidth?: number;
}) {
  const ref = useRef<SVGPathElement>(null);
  useScroll(() => {
    const p = ref.current;
    if (!p || quieto()) return;
    const r = p.ownerSVGElement!.getBoundingClientRect();
    const k = lim(
      (innerHeight * desde - r.top) /
        (innerHeight * (desde - hasta) + r.height * 0.55),
    );
    p.style.strokeDashoffset = String(1 - k);
  });
  return <path ref={ref} data-draw pathLength={1} d={d} {...resto} />;
}

/** Texto que se enciende palabra por palabra a medida que se lee. */
export function Lectura({ children }: { children: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const palabras = children.split(" ");
  const [leidas, setLeidas] = useState(0);
  useScroll(() => {
    const r = ref.current!.getBoundingClientRect();
    const k = quieto()
      ? 1
      : lim((innerHeight * 0.86 - r.top) / (r.height + innerHeight * 0.34));
    setLeidas(Math.ceil(k * palabras.length));
  });
  return (
    <p ref={ref} data-lee>
      {palabras.flatMap((p, i) => [
        i ? " " : "",
        <span key={i} className={i < leidas ? "ya" : undefined}>
          {p}
        </span>,
      ])}
    </p>
  );
}

/** Número que cuenta desde cero al aparecer. */
export function Contador({
  n,
  pre = "",
  ancho = 1,
}: {
  n: number;
  pre?: string;
  ancho?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const v = useVisible(ref);
  const [valor, setValor] = useState(n);
  useEffect(() => {
    if (!v || quieto()) return;
    const t0 = performance.now();
    let id = requestAnimationFrame(function paso(t) {
      const k = lim((t - t0) / 1700);
      setValor(Math.round(n * (1 - (1 - k) ** 3)));
      if (k < 1) id = requestAnimationFrame(paso);
    });
    return () => cancelAnimationFrame(id);
  }, [v, n]);
  return (
    <dd ref={ref}>
      {pre}
      {String(valor).padStart(ancho, "0")}
    </dd>
  );
}
