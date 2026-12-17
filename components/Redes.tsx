'use client';

import { REDES } from '@/lib/datos';
import { useCapas } from './Capas';

const LISTA = [
  { n: 'YouTube', url: REDES.youtube, ic: '#yt', caja: '0 0 47.5 33.46' },
  { n: 'Instagram', url: REDES.instagram, ic: '#ig', caja: '0 0 37.37 37.36' },
];

export default function Redes() {
  const { aviso } = useCapas();
  return (
    <span>
      {LISTA.map(({ n, url, ic, caja }) => (
        <a
          key={n}
          href={url || '#'}
          aria-label={n}
          target={url ? '_blank' : undefined}
          rel="noopener"
          onClick={(e) => {
            if (url) return;
            e.preventDefault();
            aviso('Este enlace se agrega muy pronto');
          }}
        >
          <svg viewBox={caja}>
            <use href={ic} />
          </svg>
        </a>
      ))}
    </span>
  );
}
