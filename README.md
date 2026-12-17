# Tichat · Next.js

Next.js 16 (App Router), React 19 y TypeScript. CSS propio, sin librerías de estilos ni de animación.

## Empezar
Necesitás [Node.js](https://nodejs.org) 20.9 o más nuevo.

```bash
npm install
npm run dev
```

Abrí http://localhost:3000. Los cambios se ven al guardar, sin compilar.

## Páginas
| Dirección | Archivo |
| --- | --- |
| `/` | `app/page.tsx` |
| `/programa` | `app/programa/page.tsx` |
| `/cooperativa` | `app/cooperativa/page.tsx` |
| `/actualidad/[slug]` | `app/actualidad/[slug]/page.tsx` |

## Dónde está cada cosa
- `lib/datos.ts`: equipo, carrusel, notas, fotos, videos y redes.
- `lib/textos.ts`: textos largos de cada sección. El buscador los usa también.
- `components/inicio`, `programa`, `cooperativa`, `nota`: secciones de cada página.
- `components/Marco.tsx`: barra, menú del celular y pie.
- `components/Movimiento.tsx`: animaciones reutilizables (`Aparece`, `Titulo`, `Linea`, `Foto`, `Fondo`, `Trazo`, `Lectura`, `Contador`).
- `components/Navegacion.tsx`: telón entre páginas. Para enlaces internos usá `Enlace` en lugar de `Link`.
- `components/Capas.tsx`: buscador, visor de fotos y avisos, con `useCapas()`.
- `styles/`: un archivo por sección. Colores en `01-base.css`. El orden de importación en `app/layout.tsx` importa.

## Tareas comunes
- **Nota nueva:** sumá un elemento a `NOTAS` en `lib/datos.ts`; la página se crea sola.
- **Foto nueva:** copiala en `public/img` como `.webp` y agregala a `TAM` y `FOTOS`.
- **Video:** copialo en `public/` y completá `archivo: '/video.mp4'` en `VIDEOS`.
- **Redes:** completá `REDES`.

## Publicar
- **Vercel u otro hosting con Node:** funciona como está.
- **Hosting común (sin Node):** descomentá las tres líneas marcadas en `next.config.ts`,
  corré `npm run build` y subí el contenido de la carpeta `out`.

## Pendiente
- Enlaces de YouTube e Instagram, y los videos.
- Textos provisorios: pasos 2 a 5 de "¿Cómo trabajamos?" y las notas "Comunidades y cultura" y "Productos de chaguar".
- Confirmar 08 o 9 comunidades y la fecha de "Las tejedoras del monte".
- El formulario deja el mensaje redactado, no lo envía (`components/inicio/Formulario.tsx`).
