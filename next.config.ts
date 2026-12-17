import type { NextConfig } from 'next';

const config: NextConfig = {
  images: {
    qualities: [85],
    // Para un hosting común (sin Node), descomentá las tres líneas marcadas.
    // unoptimized: true, // ← 1
  },
  // output: 'export', // ← 2: `npm run build` deja el sitio listo en la carpeta /out
  // trailingSlash: true, // ← 3: para que /programa abra en cualquier servidor
};

export default config;
