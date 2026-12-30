import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Enlace from "@/components/Enlace";
import Img from "@/components/Img";
import { Aparece } from "@/components/Movimiento";
import BarraLectura from "@/components/nota/BarraLectura";
import Compartir from "@/components/nota/Compartir";
import Reproductor from "@/components/Reproductor";
import Tira from "@/components/Tira";
import {
  obtenerNotaPorSlug,
  obtenerNotasDetalle,
  type NotaDetalle,
} from "@/lib/api";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

function esUrl(valor: string): boolean {
  return (
    valor.startsWith("http://") ||
    valor.startsWith("https://") ||
    valor.startsWith("/")
  );
}

const buscarNota = async ({ params }: Props): Promise<NotaDetalle> => {
  const { slug } = await params;
  const nota = await obtenerNotaPorSlug(slug);
  if (!nota) notFound();
  return nota;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const nota = await buscarNota(props);
  return { title: nota.t, description: nota.b ?? nota.r };
}

export default async function PaginaNota(props: Props) {
  const [nota, todas] = await Promise.all([
    buscarNota(props),
    obtenerNotasDetalle(),
  ]);

  const otrasNotas = todas.filter((n) => n.slug !== nota.slug);
  const videoObjeto =
    nota.video && typeof nota.video === "object" ? nota.video : null;
  const fotosValidas = nota.fotos.filter(Boolean);
  const titulosFotos = fotosValidas.map((_, i) => `${nota.t} — ${i + 1}`);

  return (
    <main>
      <section className="hero pag nota-h">
        <div className="hero-bg ">
          {esUrl(nota.foto) ? (
            <img
              src={nota.foto}
              alt={nota.t}
              className=" h-full w-full object-cover"
            />
          ) : (
            <img
              src={nota.foto}
              alt={nota.t}
              className=" w-full h-full object-cover"
            />
          )}
        </div>
        <div className="in hero-in">
          <div>
            <p className="fecha">{nota.f}</p>
            <h1 className="font-bold text-3xl md:text-6xl">{nota.t}</h1>
            <p className="hero-p">{nota.b ?? nota.r}</p>
          </div>
          <Compartir titulo={nota.t} />
        </div>
      </section>

      <section className="nota-c">
        <article>
          {nota.c.map((p, idx) =>
            p.startsWith("## ") ? (
              <Aparece as="h2" key={`${idx}-${p.slice(0, 24)}`}>
                {p.slice(3)}
              </Aparece>
            ) : (
              <Aparece as="p" key={`${idx}-${p.slice(0, 24)}`}>
                {p}
              </Aparece>
            ),
          )}
        </article>
        <aside>
          {videoObjeto && <Reproductor video={videoObjeto as never} empezar />}
          {fotosValidas.length > 0 && (
            <Tira
              fotos={fotosValidas as never}
              tipo="mini"
              titulos={titulosFotos}
            />
          )}
        </aside>
      </section>

      <section className="in otras">
        <p className="eye">Actualidad</p>
        <h2 className="t1">Novedades y noticias</h2>
        <div className="otras-g">
          {otrasNotas.map((n) => (
            <Enlace key={n.slug} href={`/actualidad/${n.slug}`}>
              {esUrl(n.foto) ? (
                <img
                  src={n.foto}
                  alt={n.t}
                  loading="lazy"
                  sizes="(max-width: 899px) 100vw, 50vw"
                />
              ) : (
                <Img foto={n.foto} sizes="(max-width: 899px) 100vw, 50vw" />
              )}
              <time>{n.f}</time>
              <span className="t2">{n.t}</span>
            </Enlace>
          ))}
        </div>
      </section>
      <BarraLectura />
    </main>
  );
}
