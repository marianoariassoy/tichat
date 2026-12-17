'use client';

import Link from 'next/link';
import type { ComponentProps, MouseEvent } from 'react';
import { useNavegar } from './Navegacion';

/** Link de Next con el telón de transición entre páginas. */
export default function Enlace({
  href,
  onClick,
  ...resto
}: Omit<ComponentProps<typeof Link>, 'href'> & { href: string }) {
  const navegar = useNavegar();
  const alClic = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (navegar(href)) e.preventDefault();
  };
  return <Link href={href} onClick={alClic} {...resto} />;
}
