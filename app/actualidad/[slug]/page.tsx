import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Enlace from "@/components/Enlace";
import Img from "@/components/Img";
import { Aparece } from "@/components/Movimiento";
import BarraLectura from "@/components/nota/BarraLectura";
import Compartir from "@/components/nota/Compartir";
import Reproductor from "@/components/Reproductor";
import Tira from "@/components/Tira";
import { NOTAS, VIDEOS } from "@/lib/datos";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => NOTAS.map(({ slug }) => ({ slug }));

const buscarNota = async ({ params }: Props) => {
  const { slug } = await params;
  return NOTAS.find((n) => n.slug === slug) ?? notFound();
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const nota = await buscarNota(props);
  return { title: nota.t, description: nota.b ?? nota.r };
}

export default async function PaginaNota(props: Props) {
  const nota = await buscarNota(props);
  return (
    <main>
      <section className="hero pag nota-h">
        <div className="hero-bg">
          <Img foto={nota.foto} sizes="100vw" className="on" inmediata />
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
          {nota.c.map((p) =>
            p.startsWith("## ") ? (
              <Aparece as="h2" key={p}>
                {p.slice(3)}
              </Aparece>
            ) : (
              <Aparece as="p" key={p}>
                {p}
              </Aparece>
            ),
          )}
        </article>
        <aside>
          <Reproductor video={VIDEOS[nota.video]} />
          <Tira fotos={nota.fotos} tipo="mini" />
        </aside>
      </section>

      <section className="in otras">
        <p className="eye">Actualidad</p>
        <h2 className="t1">Novedades y noticias</h2>
        <div className="otras-g">
          {NOTAS.filter((n) => n !== nota).map((n) => (
            <Enlace key={n.slug} href={`/actualidad/${n.slug}`}>
              <Img foto={n.foto} sizes="(max-width: 899px) 100vw, 50vw" />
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
