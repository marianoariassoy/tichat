"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  obtenerBiblioteca,
  type FotoArchivo,
  type VideoArchivo,
} from "@/lib/api";
import { llano } from "@/lib/buscar";
import { useVisible } from "@/lib/movimiento";
import { useCapas } from "../Capas";
import Img from "../Img";
import { Aparece, Titulo } from "../Movimiento";
import Loader from "@/components/Loader";

const TAMANO = "(max-width: 899px) 50vw, 33vw";

function esUrlExterna(valor: string): boolean {
  return (
    valor.startsWith("http://") ||
    valor.startsWith("https://") ||
    valor.startsWith("/")
  );
}

export default function Archivo() {
  const { abrirFotos, abrirVideo } = useCapas();
  const [modo, setModo] = useState<"fotos" | "videos">("fotos");
  const [texto, setTexto] = useState("");
  const [cuantas, setCuantas] = useState(6);

  const [listaFotos, setListaFotos] = useState<FotoArchivo[]>([]);
  const [listaVideos, setListaVideos] = useState<VideoArchivo[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const grilla = useRef<HTMLDivElement>(null);
  const visible = useVisible(grilla, 12);

  useEffect(() => {
    let activo = true;

    async function cargarArchivo() {
      setCargando(true);
      setError(null);

      try {
        const { fotos: fotosApi, videos: videosApi } =
          await obtenerBiblioteca();
        if (!activo) return;
        setListaFotos(fotosApi);
        setListaVideos(videosApi);
      } catch {
        if (!activo) return;
        setError("No se pudo cargar el archivo audiovisual.");
        setListaFotos([]);
        setListaVideos([]);
      } finally {
        if (activo) setCargando(false);
      }
    }

    cargarArchivo();

    return () => {
      activo = false;
    };
  }, []);

  const q = llano(texto.trim());
  const fotosFiltradas = listaFotos.filter(
    (f) => !q || llano(f.title).includes(q),
  );
  const fotos = fotosFiltradas.slice(0, q ? undefined : cuantas);
  const videos = listaVideos.filter((v) => !q || llano(v.title).includes(q));
  const nada =
    !cargando && !error && (modo === "fotos" ? !fotos.length : !videos.length);

  return (
    <section className="arch in" id="archivo">
      <div className="arch-h">
        <div>
          <Aparece as="p" className="eye">
            05 - Biblioteca
          </Aparece>
          <Titulo className="t1">Archivo Audiovisual</Titulo>
        </div>
        <Aparece className="arch-c">
          <input
            type="search"
            placeholder={`Buscar ${modo}`}
            aria-label={`Buscar ${modo}`}
            autoComplete="off"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
          />
          <button
            type="button"
            className="pill"
            aria-pressed={modo === "fotos"}
            onClick={() => setModo("fotos")}
          >
            Fotos
          </button>
          <button
            type="button"
            className="pill"
            aria-pressed={modo === "videos"}
            onClick={() => setModo("videos")}
          >
            Videos
          </button>
        </Aparece>
      </div>

      <div className={`grid ${visible ? "" : "espera"}`} ref={grilla}>
        {cargando ? (
          <Loader />
        ) : error ? (
          <p className="vacio">{error}</p>
        ) : modo === "fotos" ? (
          fotos.map((f, i) => (
            <button
              key={f.id}
              type="button"
              className="foto"
              style={{ "--i": i % 6 } as CSSProperties}
              aria-label={`Ampliar: ${f.title}`}
              onClick={() => {
                const validas = fotos.filter((x) => Boolean(x.image));
                const idx = validas.findIndex((x) => x.id === f.id);
                if (validas.length > 0 && idx >= 0) {
                  abrirFotos(
                    validas.map((x) => x.image) as never,
                    idx,
                    validas.map((x) => x.title),
                  );
                }
              }}
            >
              {esUrlExterna(f.image) ? (
                <img
                  src={f.image}
                  alt={f.title}
                  loading="lazy"
                  sizes={TAMANO}
                />
              ) : (
                <Img foto={f.image} sizes={TAMANO} />
              )}
              <em>{f.title}</em>
              <svg className="ex" viewBox="0 0 31 31" aria-hidden="true">
                <use href="#expand" />
              </svg>
            </button>
          ))
        ) : (
          videos.map((v, i) => {
            const miniatura = v.image ?? v.fotos?.[0] ?? "";
            return (
              <button
                key={`${v.id}-${i}`}
                type="button"
                className="foto vid"
                style={{ "--i": i } as CSSProperties}
                aria-label={`Reproducir: ${v.title}`}
                onClick={() =>
                  abrirVideo({
                    ...v,
                    t: v.title,
                    archivo: v.archivo ?? "",
                    fotos: (miniatura ? [miniatura] : []) as never,
                  } as never)
                }
              >
                {miniatura ? (
                  esUrlExterna(miniatura) ? (
                    <img
                      src={miniatura}
                      alt={v.title}
                      loading="lazy"
                      sizes={TAMANO}
                    />
                  ) : (
                    <Img foto={miniatura} sizes={TAMANO} />
                  )
                ) : null}
                <span className="play" />
                <em>
                  {v.title}
                  {!v.archivo && <small>Recorrido en fotos</small>}
                </em>
              </button>
            );
          })
        )}
      </div>

      {nada && (
        <p className="vacio">
          No encontramos {modo} con “{texto}”.
        </p>
      )}

      <div className="arch-b">
        {modo === "fotos" ? (
          <>
            <button
              type="button"
              className="btn solo"
              onClick={() => setModo("videos")}
            >
              <b>Ver videos</b>
            </button>
            {!q && cuantas < listaFotos.length && (
              <button
                type="button"
                className="btn solo"
                onClick={() => setCuantas((c) => c + 9)}
              >
                <b>Ver más fotos</b>
              </button>
            )}
          </>
        ) : (
          <button
            type="button"
            className="btn solo"
            onClick={() => setModo("fotos")}
          >
            <b>Ver fotos</b>
          </button>
        )}
      </div>
    </section>
  );
}
