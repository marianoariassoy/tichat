'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Video } from '@/lib/datos';
import { lim, quieto } from '@/lib/movimiento';
import Img from './Img';

const SEGUNDOS = 4.5; // por foto

/** Reproduce el video. Si todavía no hay archivo, arma un recorrido con sus fotos. */
export default function Reproductor({ video, empezar = false }: { video: Video; empezar?: boolean }) {
  if (!video.archivo) return <Recorrido video={video} empezar={empezar} />;
  return (
    <div className="player">
      <video controls playsInline autoPlay={empezar} poster={`/img/${video.fotos[0]}.webp`} src={video.archivo} />
    </div>
  );
}

function Recorrido({ video, empezar }: { video: Video; empezar: boolean }) {
  const total = SEGUNDOS * video.fotos.length;
  const [t, setT] = useState(0);
  const [andando, setAndando] = useState(empezar);
  const cajas = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!andando) return;
    let antes = performance.now();
    let id = requestAnimationFrame(function paso(ahora) {
      const dt = Math.min(0.1, Math.max(0, (ahora - antes) / 1000));
      antes = ahora;
      setT((v) => Math.min(total, v + dt));
      id = requestAnimationFrame(paso);
    });
    return () => cancelAnimationFrame(id);
  }, [andando, total]);

  useEffect(() => {
    if (t >= total) {
      setAndando(false);
      setT(0);
    }
    if (quieto()) return;
    cajas.current.forEach((c, i) => {
      const img = c?.firstElementChild as HTMLElement | null;
      if (img) img.style.transform = `scale(${1 + lim((t - i * SEGUNDOS) / SEGUNDOS, 0, 1.2) * 0.12})`;
    });
  }, [t, total]);

  const actual = Math.min(video.fotos.length - 1, Math.floor(t / SEGUNDOS));
  const avance = (t / total) * 100;
  return (
    <div className={`player ${andando ? 'va' : ''}`} onClick={() => setAndando((a) => !a)}>
      {video.fotos.map((f, i) => (
        <div key={f} className={`fr ${i === actual ? 'on' : ''}`} ref={(e) => void (cajas.current[i] = e)}>
          <Img foto={f} sizes="(max-width: 899px) 100vw, 60vw" />
        </div>
      ))}
      <button className="play" aria-label={andando ? 'Pausar' : 'Reproducir'} />
      <small>{video.t} · recorrido en fotos</small>
      <input
        type="range"
        min={0}
        max={100}
        step={0.1}
        value={avance}
        aria-label="Avance"
        style={{ '--v': avance } as CSSProperties}
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => setT((Number(e.target.value) / 100) * total * 0.999)}
      />
    </div>
  );
}
