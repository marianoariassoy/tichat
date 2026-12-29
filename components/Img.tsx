import Image from "next/image";
import { alt as descripcion, TAM, type Foto } from "@/lib/datos";

type Props = {
  foto: Foto | string;
  sizes: string;
  alt?: string;
  className?: string;
  inmediata?: boolean | "baja";
  archivo?: string;
};

/** Foto del sitio por su nombre. Next genera los tamaños para cada pantalla. `archivo` usa otro recorte de la misma foto. */
export default function Img({
  foto,
  sizes,
  alt,
  className,
  inmediata,
  archivo,
}: Props) {
  const clave = (archivo ?? foto) as Foto;
  const dims = TAM[clave];

  if (!dims) {
    const src =
      typeof foto === "string" &&
      (foto.startsWith("http://") ||
        foto.startsWith("https://") ||
        foto.startsWith("/"))
        ? foto
        : `/img/${clave}.webp`;

    return (
      <img
        src={src}
        alt={alt ?? ""}
        sizes={sizes}
        className={className}
        loading={inmediata ? "eager" : "lazy"}
      />
    );
  }

  const [width, height] = dims;

  return (
    <Image
      src={`/img/${clave}.webp`}
      width={width}
      height={height}
      sizes={sizes}
      quality={85}
      alt={alt ?? descripcion(clave)}
      className={className}
      loading={inmediata ? "eager" : "lazy"}
      fetchPriority={
        inmediata === "baja" ? "low" : inmediata ? "high" : undefined
      }
    />
  );
}
