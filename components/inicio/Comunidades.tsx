import { COMUNIDADES } from '@/lib/textos';
import { Boton } from '../Comunes';
import { Aparece, Contador, Titulo } from '../Movimiento';
import MapaRed from './MapaRed';

export default function Comunidades() {
  return (
    <section className="comu in" id="comunidades">
      <MapaRed />
      <div className="comu-in">
        <div>
          <Aparece as="p" className="eye">
            03 - Comunidades y territorio
          </Aparece>
          <Titulo className="t1">{COMUNIDADES.t}</Titulo>
          <Aparece as="p" className="p">
            {COMUNIDADES.p}
          </Aparece>
          <Aparece>
            <Boton href="/cooperativa">Cooperativa N’amel</Boton>
          </Aparece>
        </div>
        <Aparece as="dl" className="stats">
          {COMUNIDADES.cifras.map((c) => (
            <div key={c.t}>
              <Contador n={c.n} pre={c.pre} ancho={c.ancho} />
              <dt>{c.t}</dt>
            </div>
          ))}
        </Aparece>
      </div>
    </section>
  );
}
