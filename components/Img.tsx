import Image from 'next/image';
import { alt as descripcion, TAM, type Foto } from '@/lib/datos';

type Props = { foto: Foto; sizes: string; alt?: string; className?: string; inmediata?: boolean | 'baja'; archivo?: string };

/** Foto del sitio por su nombre. Next genera los tamaños para cada pantalla. `archivo` usa otro recorte de la misma foto. */
export default function Img({ foto, sizes, alt, className, inmediata, archivo }: Props) {
  const [width, height] = TAM[foto];
  return (
    <Image
      src={`/img/${archivo ?? foto}.webp`}
      width={width}
      height={height}
      sizes={sizes}
      quality={85}
      alt={alt ?? descripcion(foto)}
      className={className}
      loading={inmediata ? 'eager' : 'lazy'}
      fetchPriority={inmediata === 'baja' ? 'low' : inmediata ? 'high' : undefined}
    />
  );
}
