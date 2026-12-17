import { EQUIPO, FOTOS, INNOVA, LOGROS, NOTAS, PASOS } from './datos';
import { COMUNIDADES, CONTACTO, COOPERATIVA, INNOVACION, PROGRAMA, QUIENES, RED } from './textos';

// Minúsculas y sin tildes, para que "innovacion" encuentre "Innovación".
export const llano = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export type Entrada = { t: string; p: string; href: string };

const INDICE: Entrada[] = [
  { t: QUIENES.t, p: QUIENES.p, href: '/#quienes-somos' },
  { t: 'Nuestro equipo', p: EQUIPO.map((e) => e.join(', ')).join('. '), href: '/#equipo' },
  { t: COMUNIDADES.t, p: COMUNIDADES.p, href: '/#comunidades' },
  {
    t: INNOVACION.t,
    p: [INNOVACION.pregunta, ...INNOVA.map((i) => `${i.t} ${i.p}`), ...INNOVACION.cierre].join(' '),
    href: '/#innovacion',
  },
  { t: 'Archivo Audiovisual', p: FOTOS.map((f) => f[1]).join('. '), href: '/#archivo' },
  { t: RED.t, p: `${RED.a} ${RED.b}contactanos.`, href: '/#red' },
  { t: 'El programa', p: PROGRAMA.p.join(' '), href: '/programa' },
  { t: PROGRAMA.chaco.t, p: PROGRAMA.chaco.p.join(' '), href: '/programa#chaco' },
  { t: PROGRAMA.modelo.t, p: PROGRAMA.modelo.p.join(' '), href: '/programa#modelo' },
  { t: PROGRAMA.innovacion.t, p: PROGRAMA.innovacion.p.join(' '), href: '/programa#innovacion-biocultural' },
  { t: '¿Cómo trabajamos?', p: PASOS.map((p) => `${p.t} ${p.p}`).join(' '), href: '/programa#como-trabajamos' },
  { t: PROGRAMA.futuro.t, p: PROGRAMA.futuro.p.join(' '), href: '/programa#hacia-donde-vamos' },
  { t: 'Cooperativa N’amel', p: `${COOPERATIVA.a} ${COOPERATIVA.b}`, href: '/cooperativa' },
  { t: '¿Qué conseguimos?', p: LOGROS.join(' '), href: '/cooperativa#que-conseguimos' },
  ...NOTAS.map((n) => ({ t: n.t, p: [n.r, ...n.c].join(' ').replaceAll('## ', ''), href: `/actualidad/${n.slug}` })),
  {
    t: 'Contacto',
    p: `Mail ${CONTACTO.mail}. Cel. ${CONTACTO.cel}. Cooperativa N’amel: ${CONTACTO.tienda}`,
    href: '/#contacto',
  },
];

export function buscar(consulta: string): Entrada[] {
  const q = llano(consulta.trim());
  if (q.length < 2) return [];
  return INDICE.filter((e) => llano(e.t).includes(q) || llano(e.p).includes(q)).sort(
    (a, b) => Number(llano(b.t).includes(q)) - Number(llano(a.t).includes(q)),
  );
}

// Fragmento del texto alrededor de la primera coincidencia.
export function recorte(texto: string, consulta: string) {
  const desde = Math.max(0, llano(texto).indexOf(llano(consulta.trim())) - 60);
  const inicio = desde ? texto.indexOf(' ', desde) + 1 : 0;
  return (inicio ? '…' : '') + texto.slice(inicio, inicio + 170) + (inicio + 170 < texto.length ? '…' : '');
}
