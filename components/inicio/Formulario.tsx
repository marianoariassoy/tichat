"use client";
// Valida los datos y deja el correo redactado para enviarlo por Gmail o por la app de correo.
// Para que llegue solo hace falta un servicio de envío: el lugar para llamarlo es enviar().

import { useRef, useState, type FormEvent } from "react";
import { CONTACTO } from "@/lib/textos";
import { useCapas } from "../Capas";
import { Flecha } from "../Comunes";
import { Aparece } from "../Movimiento";

const VACIO = { nombre: "", mail: "", tel: "", msj: "" };
type Campo = keyof typeof VACIO;

function revisar(d: typeof VACIO): [Campo, string] | null {
  if (!d.nombre.trim()) return ["nombre", "Escribí tu nombre y apellido."];
  if (!/^\S+@\S+\.\S+$/.test(d.mail.trim()))
    return ["mail", "Revisá el e-mail, tiene que ser como nombre@correo.com."];
  if (!d.msj.trim()) return ["msj", "Escribí tu mensaje."];
  return null;
}

export default function Formulario() {
  const { aviso } = useCapas();
  const [d, setD] = useState(VACIO);
  const [error, setError] = useState<[Campo, string] | null>(null);
  const [listo, setListo] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);

  const enviar = async (e: FormEvent) => {
    e.preventDefault();
    const mal = revisar(d);
    setError(mal);
    if (mal) {
      (form.current!.elements.namedItem(mal[0]) as HTMLElement)?.focus();
      return;
    }

    setEnviando(true);
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: d.nombre.trim(),
          mail: d.mail.trim(),
          tel: d.tel.trim(),
          msj: d.msj.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(["msj", data?.error ?? "No se pudo enviar. Probá de nuevo."]);
        return;
      }

      setEnviado(true);
      aviso("Mensaje enviado");
    } catch {
      setError(["msj", "Sin conexión. Podés usar el respaldo o reintentar."]);
    } finally {
      setEnviando(false);
    }
  };

  const campo = (name: Campo) => ({
    name,
    placeholder: " ", // el CSS lo usa para subir la etiqueta cuando hay texto
    value: d[name],
    className: error?.[0] === name ? "mal" : undefined,
    "aria-invalid": error?.[0] === name || undefined,
    onChange: (e: { target: { value: string } }) => {
      setD({ ...d, [name]: e.target.value });
      setError(null);
    },
  });

  if (listo) {
    const asunto = encodeURIComponent(
      `Consulta desde la web de ${d.nombre.trim()}`,
    );
    const texto = `${d.msj.trim()}\n\n${[d.nombre, d.mail, d.tel]
      .map((s) => s.trim())
      .filter(Boolean)
      .join("\n")}`;
    const cuerpo = encodeURIComponent(texto);
    const copiar = async () => {
      try {
        await navigator.clipboard.writeText(texto);
        aviso("Mensaje copiado");
      } catch {
        aviso("No se pudo copiar desde este navegador");
      }
    };
    return (
      <div className="listo" role="status">
        <h3 className="t2">Tu mensaje está listo</h3>
        <p>
          Elegí cómo mandarlo a {CONTACTO.mail}. Se abre ya redactado, solo
          falta que lo confirmes.
        </p>
        <p className="ops">
          <a
            className="btn solo"
            target="_blank"
            rel="noopener"
            href={`https://mail.google.com/mail/?view=cm&to=${CONTACTO.mail}&su=${asunto}&body=${cuerpo}`}
          >
            <b>Abrir en Gmail</b>
          </a>
          <a
            className="btn solo"
            href={`mailto:${CONTACTO.mail}?subject=${asunto}&body=${cuerpo}`}
          >
            <b>Abrir en mi correo</b>
          </a>
          <button type="button" className="btn solo borde" onClick={copiar}>
            <b>Copiar mensaje</b>
          </button>
        </p>
        <button
          type="button"
          className="volver"
          onClick={() => setListo(false)}
        >
          Editar el mensaje
        </button>
      </div>
    );
  }

  return (
    <Aparece>
      <form ref={form} noValidate onSubmit={enviar}>
        <label>
          <span>Nombre y Apellido</span>
          <input autoComplete="name" {...campo("nombre")} />
        </label>
        <label>
          <span>E-mail</span>
          <input type="email" autoComplete="email" {...campo("mail")} />
        </label>
        <label>
          <span>Contacto telefónico</span>
          <input type="tel" autoComplete="tel" {...campo("tel")} />
        </label>
        <label className="ta">
          <span>Mensaje</span>
          <textarea {...campo("msj")} />
        </label>
        <p className="err" role="alert">
          {error?.[1]}
        </p>
        <button className="btn" disabled={enviando}>
          <b>{enviando ? "Enviando..." : "Enviar"}</b>
          <i>
            <Flecha />
          </i>
        </button>
      </form>
    </Aparece>
  );
}
