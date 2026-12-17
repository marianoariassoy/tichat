import { QUIENES } from '@/lib/textos';
import { HILO_GRANDE } from '@/lib/trazos';
import { Boton } from '../Comunes';
import { Aparece, Foto, Titulo, Trazo } from '../Movimiento';
import Equipo from './Equipo';

export default function Quienes() {
  return (
    <div className="hilo-wrap">
      <svg className="hilo-big" viewBox="0 1109 1920 680" aria-hidden="true">
        <g fill="none" stroke="#2e4d5e" strokeWidth="33">
          <Trazo d={HILO_GRANDE} desde={1} hasta={0.1} transform="translate(-24 1028)" />
          <Trazo d={HILO_GRANDE} desde={1} hasta={0.1} transform="translate(1347 1089)" />
        </g>
      </svg>
      <section className="quienes" id="quienes-somos">
        <div className="in quienes-in">
          <div>
            <Aparece as="p" className="eye">
              02 - Quiénes somos
            </Aparece>
            <Titulo className="t1">{QUIENES.t}</Titulo>
            <Aparece as="p" className="p">
              {QUIENES.p}
            </Aparece>
            <Aparece>
              <Boton href="/#equipo">Nuestro Equipo</Boton>
            </Aparece>
          </div>
          <Foto foto="taller" />
        </div>
      </section>
      <section className="equipo in" id="equipo">
        <Equipo />
        <Foto foto="ronda" />
      </section>
    </div>
  );
}
