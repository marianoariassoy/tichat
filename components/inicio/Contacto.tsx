import { CONTACTO } from "@/lib/textos";
import { Puntos } from "../Comunes";
import { Aparece, Titulo } from "../Movimiento";
import Redes from "../Redes";
import Formulario from "./Formulario";

export default function Contacto() {
  return (
    <section className="cont" id="contacto">
      <div className="in cont-in">
        <div>
          <Titulo className="t0">Contacto</Titulo>
          <Puntos />
          <Aparece className="datos">
            <p>
              <b>Tichat</b>
            </p>
            <p>
              <b>Mail.</b>{" "}
              <a href={`mailto:${CONTACTO.mail}`}>{CONTACTO.mail}</a>
            </p>
            <p>
              <b>Cel.</b>{" "}
              <a href={`tel:${CONTACTO.cel.replaceAll(" ", "")}`}>
                {CONTACTO.cel}
              </a>
            </p>
            <p>
              <b>Cooperativa N’amel</b>
            </p>
            <p>
              <a
                href={`https://${CONTACTO.tienda}`}
                target="_blank"
                rel="noopener"
              >
                {CONTACTO.tienda}
              </a>
            </p>
          </Aparece>
          <Aparece className="redes">
            <b className="mb-4 block">Nuestras Redes</b>
            <Redes />
          </Aparece>
        </div>
        <Formulario />
      </div>
    </section>
  );
}
