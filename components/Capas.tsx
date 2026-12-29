"use client";
// Buscador, visor de fotos y videos, y avisos. Se abren desde cualquier componente con useCapas().

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Foto, Video } from "@/lib/datos";
import Buscador from "./Buscador";
import Visor from "./Visor";

type FotoItem = Foto | string;

type Abierta =
  | { tipo: "buscador" }
  | { tipo: "fotos"; fotos: FotoItem[]; i: number; titulos?: string[] }
  | { tipo: "video"; video: Video }
  | null;

type Capas = {
  abrirBuscador: () => void;
  abrirFotos: (fotos: FotoItem[], i: number, titulos?: string[]) => void;
  abrirVideo: (video: Video) => void;
  aviso: (texto: string) => void;
};

const Contexto = createContext<Capas | null>(null);
export const useCapas = () => {
  const c = useContext(Contexto);
  if (!c) throw new Error("useCapas se usa dentro de <Capas>");
  return c;
};

export default function Capas({ children }: { children: ReactNode }) {
  const [abierta, setAbierta] = useState<Abierta>(null);
  const [toast, setToast] = useState({ texto: "", ve: false });
  const foco = useRef<HTMLElement | null>(null);
  const reloj = useRef<ReturnType<typeof setTimeout>>(undefined);

  const api = useMemo<Capas>(() => {
    const abrir = (a: Abierta) => {
      foco.current = document.activeElement as HTMLElement;
      setAbierta(a);
    };
    return {
      abrirBuscador: () => abrir({ tipo: "buscador" }),
      abrirFotos: (fotos, i, titulos) =>
        abrir({ tipo: "fotos", fotos, i, titulos }),
      abrirVideo: (video) => abrir({ tipo: "video", video }),
      aviso: (texto) => {
        setToast({ texto, ve: true });
        clearTimeout(reloj.current);
        reloj.current = setTimeout(() => setToast({ texto, ve: false }), 3200);
      },
    };
  }, []);

  const cerrar = useCallback(() => {
    setAbierta(null);
    foco.current?.focus({ preventScroll: true });
  }, []);

  return (
    <Contexto value={api}>
      {children}
      {abierta?.tipo === "buscador" && <Buscador cerrar={cerrar} />}
      {abierta && abierta.tipo !== "buscador" && (
        <Visor {...abierta} cerrar={cerrar} />
      )}
      <div className={`toast ${toast.ve ? "on" : ""}`} role="status">
        {toast.texto}
      </div>
    </Contexto>
  );
}

/** Para diálogos: bloquea el scroll, cierra con Escape y retiene el foco adentro. */
export function useDialogo(cerrar: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") cerrar();
      if (e.key !== "Tab" || !ref.current) return;
      const f = [
        ...ref.current.querySelectorAll<HTMLElement>("button, a, input"),
      ].filter((x) => x.offsetParent);
      const fin = e.shiftKey ? f[0] : f[f.length - 1];
      if (document.activeElement === fin) {
        e.preventDefault();
        (e.shiftKey ? f[f.length - 1] : f[0]).focus();
      }
    };
    document.addEventListener("keydown", tecla);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", tecla);
    };
  }, [cerrar]);
  return ref;
}
