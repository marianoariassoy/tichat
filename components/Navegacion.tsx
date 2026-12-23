"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { quieto } from "@/lib/movimiento";

const Contexto = createContext<(href: string) => boolean>(() => false);

/** Devuelve `navegar(href)`: true si la transición se hizo cargo; false si debe seguir el enlace normal. */
export const useNavegar = () => useContext(Contexto);

const sinBarra = (r: string) => r.replace(/\/$/, "");

// Mientras dura un salto a una sección, la barra no reaparece sola.
let saltoHasta = 0;
export const enSalto = () => performance.now() < saltoHasta;

export default function Navegacion({ children }: { children: ReactNode }) {
  const ruta = usePathname();
  const router = useRouter();
  const [telon, setTelon] = useState("");
  const anterior = useRef(ruta);
  const reloj = useRef<ReturnType<typeof setTimeout>>(undefined);

  const navegar = (href: string) => {
    saltoHasta = performance.now() + 900;
    if (
      sinBarra(new URL(href, location.href).pathname) === sinBarra(ruta) ||
      quieto()
    )
      return false;
    setTelon("sube");
    clearTimeout(reloj.current);
    reloj.current = setTimeout(() => {
      router.push(href);
      reloj.current = setTimeout(() => setTelon(""), 6000); // por si la página no llega a cargar
    }, 620);
    return true;
  };

  // Cuando la página nueva ya está montada, el telón se va.
  useEffect(() => {
    if (anterior.current === ruta) return;
    anterior.current = ruta;
    clearTimeout(reloj.current);
    reloj.current = setTimeout(() => {
      setTelon((t) => (t ? "va" : ""));
      reloj.current = setTimeout(() => setTelon(""), 650);
    }, 160);
  }, [ruta]);

  return (
    <Contexto value={navegar}>
      {children}
      <div className={`telon ${telon}`} aria-hidden="true">
        <svg viewBox="0 0 134.59 36.06">
          <use href="#logo" />
        </svg>
      </div>
    </Contexto>
  );
}
