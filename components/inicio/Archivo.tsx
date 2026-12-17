'use client';

import { useRef, useState, type CSSProperties } from 'react';
import { llano } from '@/lib/buscar';
import { FOTOS, VIDEOS } from '@/lib/datos';
import { useVisible } from '@/lib/movimiento';
import { useCapas } from '../Capas';
import Img from '../Img';
import { Aparece, Titulo } from '../Movimiento';

const TAMANO = '(max-width: 899px) 50vw, 33vw';

export default function Archivo() {
  const { abrirFotos, abrirVideo } = useCapas();
  const [modo, setModo] = useState<'fotos' | 'videos'>('fotos');
  const [texto, setTexto] = useState('');
  const [cuantas, setCuantas] = useState(6);
  const grilla = useRef<HTMLDivElement>(null);
  const visible = useVisible(grilla, 12);

  const q = llano(texto.trim());
  const fotos = FOTOS.filter(([, t]) => !q || llano(t).includes(q)).slice(0, q ? undefined : cuantas);
  const videos = VIDEOS.filter((v) => !q || llano(v.t).includes(q));
  const nada = modo === 'fotos' ? !fotos.length : !videos.length;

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
          <button className="pill" aria-pressed={modo === 'fotos'} onClick={() => setModo('fotos')}>
            Fotos
          </button>
          <button className="pill" aria-pressed={modo === 'videos'} onClick={() => setModo('videos')}>
            Videos
          </button>
        </Aparece>
      </div>

      <div className={`grid ${visible ? '' : 'espera'}`} ref={grilla}>
        {modo === 'fotos'
          ? fotos.map(([f, t], i) => (
              <button
                key={f}
                className="foto"
                style={{ '--i': i % 6 } as CSSProperties}
                aria-label={`Ampliar: ${t}`}
                onClick={() =>
                  abrirFotos(
                    fotos.map((x) => x[0]),
                    i,
                  )
                }
              >
                <Img foto={f} sizes={TAMANO} />
                <em>{t}</em>
                <svg className="ex" viewBox="0 0 31 31" aria-hidden="true">
                  <use href="#expand" />
                </svg>
              </button>
            ))
          : videos.map((v, i) => (
              <button
                key={v.t}
                className="foto vid"
                style={{ '--i': i } as CSSProperties}
                aria-label={`Reproducir: ${v.t}`}
                onClick={() => abrirVideo(v)}
              >
                <Img foto={v.fotos[0]} sizes={TAMANO} />
                <span className="play" />
                <em>
                  {v.t}
                  {!v.archivo && <small>Recorrido en fotos</small>}
                </em>
              </button>
            ))}
      </div>
      {nada && (
        <p className="vacio">
          No encontramos {modo} con “{texto}”.
        </p>
      )}

      <div className="arch-b">
        {modo === 'fotos' ? (
          <>
            <button className="btn solo" onClick={() => setModo('videos')}>
              <b>Ver videos</b>
            </button>
            {!q && cuantas < FOTOS.length && (
              <button className="btn solo" onClick={() => setCuantas((c) => c + 9)}>
                <b>Ver más fotos</b>
              </button>
            )}
          </>
        ) : (
          <button className="btn solo" onClick={() => setModo('fotos')}>
            <b>Ver fotos</b>
          </button>
        )}
      </div>
    </section>
  );
}
