/* eslint-disable @next/next/no-img-element -- son logos chicos: no hace falta optimizarlos */
import type { CSSProperties } from 'react';
import { RED } from '@/lib/textos';
import Enlace from '../Enlace';
import { Aparece, Titulo } from '../Movimiento';

const LOGOS = [
  { rol: 'Desarrollado por', src: '/img/pronorte.svg', alt: 'Pronorte', ancho: 175 },
  { rol: 'Financiado por', src: '/img/cfi.svg', alt: 'Consejo Federal de Inversiones', ancho: 219 },
  { rol: 'Partner en territorio', src: '/img/alianza.png', alt: 'Alianza Wichi', ancho: 165 },
  {
    rol: 'Investigación para innovación',
    src: '/img/ucasal.png',
    alt: 'UCASAL, Universidad Católica de Salta',
    ancho: 206,
  },
];

export default function Colaboracion() {
  return (
    <section className="red in" id="red">
      <Aparece as="p" className="eye">
        07 - Red de colaboración
      </Aparece>
      <Titulo className="t1">{RED.t}</Titulo>
      <Aparece as="p" className="p">
        {RED.a}
      </Aparece>
      <ul className="logos">
        {LOGOS.map((l) => (
          <Aparece as="li" key={l.rol}>
            <span>{l.rol}</span>
            <img src={l.src} alt={l.alt} style={{ '--w': l.ancho } as CSSProperties} />
          </Aparece>
        ))}
      </ul>
      <Aparece as="p" className="p">
        {RED.b}
        <Enlace href="/#contacto">contactanos</Enlace>.
      </Aparece>
    </section>
  );
}
