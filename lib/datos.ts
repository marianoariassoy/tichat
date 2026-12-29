/* ── CONTENIDO EDITABLE ──
   Equipo, carrusel, notas, fotos, videos y redes. Los textos largos de cada
   sección están en lib/textos.ts. */

// Medidas de cada foto de public/img. Al sumar una foto, agregala acá y en FOTOS.
export const TAM = {
  haz: [2000, 1335],
  telar: [1673, 1117],
  sombrero: [1655, 1105],
  faja: [1643, 1097],
  colgante: [1605, 1072],
  manos: [2000, 1335],
  cosecha: [1688, 1127],
  ronda: [1600, 1068],
  monte: [2000, 1335],
  taller: [1600, 1068],
  entrevista: [2000, 1335],
  "fibra-verde": [2000, 1335],
  recorrido: [2000, 1335],
  "mujer-monte": [2000, 1335],
  charla: [2000, 1335],
  comunidad: [2000, 1335],
  "fibra-clara": [1085, 724],
  encuentro: [1156, 772],
  planta: [1078, 719],
  aguja: [2000, 1335],
  lectura: [1064, 703],
  costura: [1061, 707],
  mesa: [1600, 1068],
  dialogo: [846, 565],
} as const satisfies Record<string, readonly [number, number]>;
export type Foto = keyof typeof TAM;
export type Video = { t: string; archivo: string; fotos: Foto[] };
export type Portada = {
  foto: Foto;
  mini: Foto;
  n: string;
  sec: string;
  corto: string;
  t: string;
  p: string;
  b: string;
  h: string;
};
export type Nota = {
  slug: string; // dirección: /actualidad/slug
  f: string; // fecha
  t: string; // título
  foto: Foto;
  video: number; // posición en VIDEOS
  fotos: Foto[];
  r: string; // resumen para la home
  b?: string; // bajada de la nota (si falta, usa el resumen)
  c: string[]; // párrafos; una línea que empieza con "## " es un subtítulo
};

// Pegá acá los enlaces de las redes.
export const REDES = { youtube: "", instagram: "" };

export const MENU = [
  ["El programa", "/programa"],
  ["¿Quiénes somos?", "/#quienes-somos"],
  ["Comunidades y territorio", "/#comunidades"],
  ["Innovación", "/#innovacion"],
  ["Archivo", "/#archivo"],
  ["Actualidad", "/#actualidad"],
  ["Red de colaboración", "/#red"],
  ["Contacto", "/#contacto"],
];

export const HERO: Portada[] = [
  {
    foto: "haz",
    mini: "haz",
    n: "01",
    sec: "El programa",
    corto: "El conocimiento del territorio abre nuevas formas de desarrollo.",
    t: "El conocimiento del territorio abre nuevas formas de desarrollo.",
    p: "Somos una plataforma de innovación biocultural que articula conocimientos comunitarios, investigación aplicada, diseño y desarrollo productivo, para explorar formas de generar valor, a partir de los recursos, las capacidades, y la identidad de cada territorio.",
    b: "Conocé el programa",
    h: "/programa",
  },
  {
    foto: "telar",
    mini: "telar",
    n: "02",
    sec: "Comunidades",
    corto: "El conocimiento nace en el territorio",
    t: "El conocimiento nace en el territorio.",
    p: "En la región del Gran Chaco, el conocimiento sobre el chaguar se construye a través de la experiencia, la observación y la transmisión entre generaciones.",
    b: "Conocé las comunidades",
    h: "/#comunidades",
  },
  {
    foto: "colgante",
    mini: "dialogo",
    n: "03",
    sec: "Innovación",
    corto: "Innovar sin reemplazar",
    t: "Innovar sin reemplazar",
    p: "¿Qué nuevas posibilidades pueden surgir cuando el conocimiento tradicional se encuentra con la investigación aplicada, el diseño y la experimentación?",
    b: "Ver innovación",
    h: "/#innovacion",
  },
];

export const EQUIPO = [
  ["Paulina Neyman", "Diseño y dirección general del programa Tichat"],
  ["Sebastian Gómez", "Coordinación territorial"],
  ["Sol Fernández", "Asistencia Técnica"],
  ["Liliana Paniagua", "Incidencia Internacional"],
];

export const INNOVA = [
  {
    ic: "ic_gear",
    c: "#9fb8c8",
    t: "Mejorar los procesos existentes.",
    p: "Identificar herramientas y ajustes que puedan reducir la exigencia física, facilitar determinadas operaciones y mejorar las condiciones de trabajo.",
  },
  {
    ic: "ic_seed",
    c: "#57798e",
    t: "Aprovechar mejor la materia prima.",
    p: "Explorar posibles usos para fibras cortas y restos de material que no se destinan al hilado tradicional.",
  },
  {
    ic: "ic_bulb",
    c: "#6fa896",
    t: "Investigar nuevas aplicaciones.",
    p: "Estudiar las propiedades de la fibra para identificar posibles usos funcionales y combinaciones con otros materiales.",
  },
  {
    ic: "ic_hands",
    c: "#f46767",
    t: "Fortalecer la calidad.",
    p: "Hacer visibles los criterios que las artesanas ya utilizan y desarrollar referencias compartidas que permitan mejorar la consistencia sin imponer un modelo industrial.",
  },
  {
    ic: "ic_doc",
    c: "#bcb095",
    t: "Documentar y transmitir conocimientos.",
    p: "Construir herramientas para registrar técnicas, materiales, diseños y experiencias, facilitando su transmisión y abriendo nuevas posibilidades de investigación.",
  },
];

// Los textos de los pasos 2 a 5 son PROVISORIOS: el diseño solo trae el paso 1.
export const PASOS = [
  {
    ic: "w_pin",
    c: "#9fb8c8",
    t: "Investigación territorial y social.",
    p: "Comprendemos las prácticas, los conocimientos, las relaciones comunitarias y las condiciones del territorio.",
  },
  {
    ic: "w_micro",
    c: "#57798e",
    t: "Investigación aplicada.",
    p: "Estudiamos las propiedades de la fibra para identificar posibles usos funcionales y combinaciones con otros materiales.",
  },
  {
    ic: "w_bulb",
    c: "#6fa896",
    t: "Diseño y experimentación.",
    p: "Exploramos herramientas y nuevas aplicaciones que amplían las capacidades de las artesanas, sin reemplazarlas.",
  },
  {
    ic: "w_people",
    c: "#f46767",
    t: "Fortalecimiento organizacional.",
    p: "Acompañamos a las mujeres para coordinar capacidades, roles y decisiones que se sostengan en el tiempo.",
  },
  {
    ic: "w_net",
    c: "#bcb095",
    t: "Articulación y redes.",
    p: "Conectamos a las comunidades con instituciones, equipos de investigación y nuevos mercados.",
  },
];

export const LOGROS = [
  "Establecer mecanismos comunes para organizar producción, calidad y comercialización de productos desarrollados.",
  "Organizar la toma de decisiones, mientras las comunidades conservan sus propias dinámicas.",
  "La mejora productiva y la apertura de mercados a nivel nacional e internacional.",
  "Una organización propia capaz de aumentar progresivamente su autonomía económica.",
  "Establecimos en conjunto la división de tareas, roles y responsabilidades, fortalecimos los liderazgos.",
  "Registramos capacidades reales de producción, de planificación y control de calidad.",
  "Acompañamos las primeras experiencias comerciales.",
];

// Archivo de fotos: [archivo en public/img, descripción]. Las 6 primeras son las de la portada.
export const FOTOS: [Foto, string][] = [
  ["telar", "Tejedora trabajando en el telar"],
  ["sombrero", "Artesana con sombrero tejido"],
  ["faja", "Artesana mostrando una pieza tejida"],
  ["colgante", "Presentación de una pieza colgante en el taller"],
  ["manos", "Manos separando hojas de chaguar"],
  ["cosecha", "Recolección de chaguar en el monte"],
  ["haz", "Haz de hojas de chaguar recién cortadas"],
  ["fibra-verde", "Fibra teñida puesta a secar"],
  ["fibra-clara", "Fibra de chaguar natural"],
  ["aguja", "Tejido con aguja e hilo de chaguar"],
  ["ronda", "Ronda de trabajo bajo el árbol"],
  ["monte", "Caminata de recolección en el monte"],
  ["comunidad", "Encuentro con mujeres de la comunidad"],
  ["planta", "Planta de chaguar recolectada"],
  ["mujer-monte", "Mujer wichí en el monte chaqueño"],
  ["taller", "Taller con las comunidades"],
  ["encuentro", "Conversación en el encuentro de artesanas"],
  ["entrevista", "Registro audiovisual de una entrevista"],
  ["recorrido", "Recorrido por el monte"],
  ["charla", "Conversación al aire libre"],
  ["mesa", "Trabajo en mesa con la cooperativa"],
  ["lectura", "Lectura de materiales de la cooperativa"],
  ["costura", "Taller de costura"],
  ["dialogo", "Diálogo en el taller"],
];
export const alt = (k: Foto) => FOTOS.find((f) => f[0] === k)?.[1] ?? "";

// Fotos del carrusel de la cooperativa.
export const COOP: Foto[] = [
  "lectura",
  "encuentro",
  "costura",
  "aguja",
  "mesa",
  "sombrero",
];

// Mientras `archivo` esté vacío se reproduce un recorrido con las fotos.
// Con el video listo: copialo en public/ y poné archivo: '/video.mp4'.
export const VIDEOS: Video[] = [
  {
    t: "Las tejedoras del monte",
    archivo: "",
    fotos: ["manos", "cosecha", "haz", "fibra-verde", "telar"],
  },
  {
    t: "Cooperativa N’amel",
    archivo: "",
    fotos: ["mesa", "lectura", "aguja", "costura", "encuentro"],
  },
  {
    t: "El programa en territorio",
    archivo: "",
    fotos: ["recorrido", "ronda", "charla", "taller", "monte"],
  },
];

// El cuerpo de las notas 2 y 3 es PROVISORIO, armado con textos del propio sitio.
export const NOTAS: Nota[] = [
  {
    slug: "las-tejedoras-del-monte",
    f: "17/11/2026",
    t: "Las tejedoras del monte",
    foto: "comunidad",
    video: 0,
    fotos: ["fibra-clara", "encuentro", "planta", "cosecha", "haz", "telar"],
    r: "La planta de chaguar crece en zonas del monte salteño (yungas) y, para la comunidad wichí, es el epicentro de su economía. Actualmente, escasea y pone en riesgo la subsistencia de estas mujeres indígenas. Ellas producen sus artesanías con el hilado y teñido de cada una de las fibras, generando un legado intergeneracional. ¿Cómo actuar cuando desaparece la materia prima de la que viven las mujeres que sostienen a toda una comunidad?",
    b: "La planta de chaguar crece en zonas del monte salteño (yungas) y, para la comunidad wichí, es el epicentro de su economía. Actualmente, escasea y pone en riesgo la subsistencia de estas mujeres indígenas. Ellas producen sus artesanías con el hilado y teñido de cada una de las fibras.",
    c: [
      "Un viaje al corazón de la comunidad wichí en Tartagal, Salta, para conocer el arte ancestral del tejido con chaguar. Descubre cómo las mujeres artesanas transforman esta planta del monte en verdaderas obras de arte, preservando su cultura y enfrentando el desafío de su escasez.",
      "Para la cosmovisión indígena wichí, las mujeres y la comunidad no viven del monte: son el monte. “El chaguar me da la vida”, remarca a Infobae la cacica wichí Jorgelina Jara, líder de la comunidad.",
      "Las mujeres wichí de Tartagal dependen del chaguar para producir artesanías. Confeccionan tejidos y objetos de uso doméstico, que sostienen la economía familiar. La degradación del bosque chaqueño amenaza de manera directa la disponibilidad de esta fibra nativa y pone en riesgo no solo una fuente de ingresos, sino también conocimientos ancestrales y prácticas culturales transmitidas entre generaciones.",
      "Una fibra que escasea: el chaguar —Bromelia hieronymi y especies relacionadas— funciona como indicador biológico de la salud del bosque del Gran Chaco Americano.",
      "Para la comunidad, también representa una medida concreta de equilibrio y de futuro: si el chaguar desaparece, no se pierde únicamente una planta. Se compromete una economía, una cultura y un sistema de conocimiento ancestral que la comunidad wichí transmite entre generaciones, con el corazón y el profundo sentido de un legado.",
      "## ¿Qué ocurre cuando desaparece la materia prima de la que viven las mujeres wichí?",
      "El chaguar crece asociado al bosque chaqueño y su disponibilidad está vinculada a la salud del ecosistema. En esa relación, el cambio climático aparece como parte del problema, no solo por la escasez de la fibra, sino también por el impacto sobre el hábitat.",
      "Aunque el chaguar no suele cultivarse y depende de la conservación del monte, el desafío ante la escasez es producirlo cerca, fuera de su hábitat natural. En la comunidad de Tichat, un proyecto liderado por la ONG Pronorte impulsa el cultivo de chaguaderales en los fondos de las casas de las mujeres wichí. En Tartagal no crece el chaguar de manera directa; las mujeres lo buscan en el monte. Poder traerlo y cultivarlo en los fondos de las casas es una forma concreta de asegurar la sostenibilidad de las artesanías de la comunidad wichí.",
    ],
  },
  // Cuerpo PROVISORIO, armado con textos del propio sitio.
  {
    slug: "comunidades-y-cultura",
    f: "08/11/2026",
    t: "Comunidades y cultura",
    foto: "ronda",
    video: 2,
    fotos: ["encuentro", "sombrero", "faja", "comunidad", "taller"],
    r: "En la región del Gran Chaco, el conocimiento sobre el chaguar se construye a través de la experiencia, la observación y la transmisión entre generaciones. Este saber está vinculado con el monte, la memoria cultural, las formas de organización y las posibilidades de generar ingresos.",
    c: [
      "Las mujeres Wichí reconocen las plantas, seleccionan las hojas, extraen y preparan la fibra, hilan, tiñen y transforman el material. Cada etapa requiere conocimientos específicos que se aprenden con el tiempo y se comparten en la familia y la comunidad.",
      "Los conocimientos de las comunidades indígenas y rurales sobre el monte, las fibras vegetales, los tintes naturales, los alimentos del bosque y otros recursos nativos, permiten explorar alternativas que articulan conservación y generación de ingresos.",
    ],
  },
  {
    slug: "productos-de-chaguar",
    f: "08/11/2026",
    t: "Productos de chaguar",
    foto: "faja",
    video: 1,
    fotos: ["aguja", "colgante", "fibra-verde", "costura", "telar"],
    r: "El arte de reconocer, recolectar y transformar el chaguar, una fibra vegetal nativa, en una fuente de ingresos profundamente vinculada con la cultura y el territorio de las mujeres Wichí.",
    c: [
      "El trabajo con la fibra abre distintas líneas: explorar posibles usos para fibras cortas y restos de material que no se destinan al hilado tradicional, y estudiar sus propiedades para identificar usos funcionales y combinaciones con otros materiales.",
      "Las artesanas ya utilizan criterios de calidad propios. Hacerlos visibles y desarrollar referencias compartidas permite mejorar la consistencia sin imponer un modelo industrial.",
    ],
  },
];
