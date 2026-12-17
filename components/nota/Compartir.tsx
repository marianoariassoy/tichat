'use client';

import { useEffect, useRef, useState } from 'react';
import { useCapas } from '../Capas';

export default function Compartir({ titulo }: { titulo: string }) {
  const { aviso } = useCapas();
  const [url, setUrl] = useState(''); // con dirección = menú abierto
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!url) return;
    const afuera = (e: Event) => !ref.current?.contains(e.target as Node) && setUrl('');
    document.addEventListener('click', afuera);
    return () => document.removeEventListener('click', afuera);
  }, [url]);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(url);
      aviso('Enlace copiado');
    } catch {
      aviso('No se pudo copiar desde este navegador');
    }
    setUrl('');
  };

  return (
    <div className="comp" ref={ref}>
      <button
        className="btn solo"
        aria-expanded={!!url}
        onClick={() => setUrl(url ? '' : location.origin + location.pathname)}
      >
        <b>Compartir</b>
      </button>
      {url && (
        <div className="comp-m">
          <button onClick={copiar}>Copiar enlace</button>
          <a href={`https://wa.me/?text=${encodeURIComponent(`${titulo} ${url}`)}`} target="_blank" rel="noopener">
            WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}
