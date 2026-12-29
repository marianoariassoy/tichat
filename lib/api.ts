export interface MiembroEquipo {
  id: number;
  title: string;
  text: string;
  image: string | null;
  top: number;
}

export async function obtenerEquipo(): Promise<MiembroEquipo[]> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, "");

  if (!baseUrl) {
    console.warn("[obtenerEquipo] Falta NEXT_PUBLIC_API_URL");
    return [];
  }

  const endpoint = `${baseUrl}/equipo`;

  try {
    const res = await fetch(endpoint, {
      cache: "no-store",
    });

    if (!res.ok) {
      console.warn("[obtenerEquipo] HTTP", res.status, endpoint);
      return [];
    }

    const data: unknown = await res.json();

    if (!Array.isArray(data)) {
      console.warn("[obtenerEquipo] Respuesta no es un array:", data);
      return [];
    }

    return data as MiembroEquipo[];
  } catch (error) {
    console.warn("[obtenerEquipo] Error de fetch:", endpoint, error);
    return [];
  }
}

export interface FotoArchivo {
  id: number | string;
  title: string;
  image: string;
  slug?: string;
  top?: number;
}

export interface VideoArchivo {
  id: number | string;
  title: string;
  image: string | null;
  archivo?: string | null;
  fotos?: string[];
  top?: number;
}

export interface BibliotecaResponse {
  fotos: FotoArchivo[];
  videos: VideoArchivo[];
}

function normalizarFoto(item: unknown, idx: number): FotoArchivo {
  const registro = (item ?? {}) as Record<string, unknown>;
  return {
    id: (registro.id as number | string) ?? idx + 1,
    title: String(registro.title ?? registro.t ?? ""),
    image: String(registro.image ?? registro.url ?? registro.foto ?? ""),
    slug: typeof registro.slug === "string" ? registro.slug : undefined,
    top: typeof registro.top === "number" ? registro.top : 0,
  };
}

function normalizarVideo(item: unknown, idx: number): VideoArchivo {
  const registro = (item ?? {}) as Record<string, unknown>;
  const fotosArr = Array.isArray(registro.fotos)
    ? registro.fotos.filter((x): x is string => typeof x === "string")
    : [];
  const image =
    typeof registro.image === "string" && registro.image
      ? registro.image
      : (fotosArr[0] ?? null);

  return {
    id: (registro.id as number | string) ?? idx + 1,
    title: String(registro.title ?? registro.t ?? ""),
    image,
    archivo:
      typeof registro.archivo === "string"
        ? registro.archivo
        : typeof registro.video === "string"
          ? registro.video
          : null,
    fotos: fotosArr,
    top: typeof registro.top === "number" ? registro.top : 0,
  };
}

export async function obtenerBiblioteca(): Promise<BibliotecaResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, "");

  if (!baseUrl) {
    console.warn("[obtenerBiblioteca] Falta NEXT_PUBLIC_API_URL");
    return { fotos: [], videos: [] };
  }

  const endpoint = `${baseUrl}/biblioteca`;

  try {
    const res = await fetch(endpoint, {
      cache: "no-store",
    });

    if (!res.ok) {
      console.warn("[obtenerBiblioteca] HTTP", res.status, endpoint);
      return { fotos: [], videos: [] };
    }

    const data: unknown = await res.json();

    // Caso A: { fotos: [...], videos: [...] }
    if (data && typeof data === "object" && !Array.isArray(data)) {
      const obj = data as Record<string, unknown>;
      const fotosRaw = Array.isArray(obj.fotos) ? obj.fotos : [];
      const videosRaw = Array.isArray(obj.videos) ? obj.videos : [];
      return {
        fotos: fotosRaw.map(normalizarFoto),
        videos: videosRaw.map(normalizarVideo),
      };
    }

    // Caso B: array mixto con tipo/archivo/video
    if (Array.isArray(data)) {
      const fotos: FotoArchivo[] = [];
      const videos: VideoArchivo[] = [];

      data.forEach((item, idx) => {
        const registro = (item ?? {}) as Record<string, unknown>;
        const esVideo =
          registro.tipo === "video" ||
          Boolean(registro.archivo) ||
          Boolean(registro.video);

        if (esVideo) {
          videos.push(normalizarVideo(registro, idx));
        } else {
          fotos.push(normalizarFoto(registro, idx));
        }
      });

      return { fotos, videos };
    }

    console.warn("[obtenerBiblioteca] Formato inesperado:", data);
    return { fotos: [], videos: [] };
  } catch (error) {
    console.warn("[obtenerBiblioteca] Error de fetch:", endpoint, error);
    return { fotos: [], videos: [] };
  }
}

export interface NotaActualidad {
  id: number | string;
  slug: string;
  t: string; // título
  f: string; // fecha formateada
  r: string; // resumen / bajada
  image?: string | null;
}

function normalizarNota(item: unknown, idx: number): NotaActualidad {
  const registro = (item ?? {}) as Record<string, unknown>;
  const titulo = String(registro.t ?? registro.title ?? registro.titulo ?? "");
  const slugRaw = String(registro.slug ?? "").trim();
  const slug =
    slugRaw ||
    titulo
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") ||
    String(registro.id ?? idx + 1);

  return {
    id: (registro.id as number | string) ?? idx + 1,
    slug,
    t: titulo,
    f: String(registro.f ?? registro.fecha ?? registro.date ?? ""),
    r: String(
      registro.r ?? registro.resumen ?? registro.excerpt ?? registro.text ?? "",
    ),
    image:
      typeof registro.image === "string"
        ? registro.image
        : typeof registro.imagen === "string"
          ? registro.imagen
          : null,
  };
}

export async function obtenerActualidad(): Promise<NotaActualidad[]> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, "");

  if (!baseUrl) {
    console.warn("[obtenerActualidad] Falta NEXT_PUBLIC_API_URL");
    return [];
  }

  const endpoint = `${baseUrl}/actualidad`;

  try {
    const res = await fetch(endpoint, {
      cache: "no-store",
    });

    if (!res.ok) {
      console.warn("[obtenerActualidad] HTTP", res.status, endpoint);
      return [];
    }

    const data: unknown = await res.json();

    if (Array.isArray(data)) {
      return data.map(normalizarNota);
    }

    if (data && typeof data === "object") {
      const obj = data as Record<string, unknown>;
      const lista = Array.isArray(obj.notas)
        ? obj.notas
        : Array.isArray(obj.actualidad)
          ? obj.actualidad
          : Array.isArray(obj.data)
            ? obj.data
            : null;
      if (lista) return lista.map(normalizarNota);
    }

    console.warn("[obtenerActualidad] Respuesta inesperada:", data);
    return [];
  } catch (error) {
    console.warn("[obtenerActualidad] Error de fetch:", endpoint, error);
    return [];
  }
}

export interface NotaDetalle extends NotaActualidad {
  b?: string;
  foto: string;
  c: string[];
  fotos: string[];
  video?: number | Record<string, unknown> | null;
}

export async function obtenerNotasDetalle(): Promise<NotaDetalle[]> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, "");
  if (!baseUrl) return [];

  const endpoint = `${baseUrl}/actualidad`;
  try {
    const res = await fetch(endpoint, { cache: "no-store" });
    if (!res.ok) return [];
    const data: unknown = await res.json();

    const lista = Array.isArray(data)
      ? data
      : data && typeof data === "object"
        ? ((data as Record<string, unknown>).notas ??
          (data as Record<string, unknown>).actualidad ??
          (data as Record<string, unknown>).data)
        : null;

    if (!Array.isArray(lista)) return [];
    return lista.map(normalizarNotaDetalle);
  } catch {
    return [];
  }
}

export async function obtenerNotaPorSlug(
  slug: string,
): Promise<NotaDetalle | null> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, "");
  if (!baseUrl) return null;

  // Intenta endpoint directo por slug; si no existe, cae a la lista completa.
  try {
    const res = await fetch(
      `${baseUrl}/actualidad/${encodeURIComponent(slug)}`,
      { cache: "no-store" },
    );
    if (res.ok) {
      const data: unknown = await res.json();
      const raw =
        data && typeof data === "object" && !Array.isArray(data)
          ? ((data as Record<string, unknown>).nota ??
            (data as Record<string, unknown>).data ??
            data)
          : null;
      if (raw && typeof raw === "object") {
        return normalizarNotaDetalle(raw, 0);
      }
    }
  } catch {
    // Fallback a colección
  }

  const notas = await obtenerNotasDetalle();
  return notas.find((n) => n.slug === slug) ?? null;
}

function extraerUrlsImagenes(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];

  return raw
    .map((item) => {
      if (typeof item === "string") return item.trim();
      if (item && typeof item === "object") {
        const obj = item as Record<string, unknown>;
        const url = obj.url ?? obj.image ?? obj.src ?? obj.filename ?? "";
        return typeof url === "string" ? url.trim() : "";
      }
      return "";
    })
    .filter(Boolean);
}

function normalizarNotaDetalle(item: unknown, idx: number): NotaDetalle {
  const base = normalizarNota(item, idx);
  const registro = (item ?? {}) as Record<string, unknown>;

  const cuerpoRaw =
    registro.c ?? registro.text ?? registro.contenido ?? registro.body;
  const c = Array.isArray(cuerpoRaw)
    ? cuerpoRaw.map((p) => String(p))
    : typeof cuerpoRaw === "string" && cuerpoRaw.trim()
      ? cuerpoRaw
          .split(/\n{2,}/)
          .map((p) => p.trim())
          .filter(Boolean)
      : base.r
        ? [base.r]
        : [];

  const fotos = extraerUrlsImagenes(registro.images ?? registro.fotos);

  const foto =
    (typeof registro.image === "string" && registro.image.trim()) ||
    (typeof registro.foto === "string" && registro.foto.trim()) ||
    base.image ||
    fotos[0] ||
    "monte";

  return {
    ...base,
    t: String(registro.title ?? base.t),
    f: String(registro.date ?? base.f),
    r: String(registro.text_short ?? base.r),
    b: typeof registro.text_short === "string" ? registro.text_short : base.r,
    foto,
    c,
    fotos,
    video:
      typeof registro.video === "number" ||
      (registro.video && typeof registro.video === "object")
        ? (registro.video as number | Record<string, unknown>)
        : null,
  };
}
