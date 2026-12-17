import { Boton } from '@/components/Comunes';
import Img from '@/components/Img';

export default function NoEncontrada() {
  return (
    <main>
      <section className="hero pag">
        <div className="hero-bg">
          <Img foto="monte" sizes="100vw" className="on" inmediata />
        </div>
        <div className="in hero-in">
          <h1 className="t1">No encontramos esta página.</h1>
          <p className="hero-p">Puede que el enlace haya cambiado.</p>
          <Boton href="/">Volver al inicio</Boton>
        </div>
      </section>
    </main>
  );
}
