import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import Capas from "@/components/Capas";
import Marco from "@/components/Marco";
import Navegacion from "@/components/Navegacion";
import Sprite from "@/components/Sprite";
import "./globals.css";
import "@/styles/01-base.css";
import "@/styles/02-botones.css";
import "@/styles/03-barra-y-menu.css";
import "@/styles/04-hero.css";
import "@/styles/05-quienes-y-equipo.css";
import "@/styles/06-comunidades.css";
import "@/styles/07-innovacion.css";
import "@/styles/08-archivo.css";
import "@/styles/09-actualidad.css";
import "@/styles/10-red.css";
import "@/styles/11-contacto.css";
import "@/styles/12-pie.css";
import "@/styles/13-pagina-programa.css";
import "@/styles/14-pagina-cooperativa.css";
import "@/styles/15-pagina-nota.css";
import "@/styles/16-buscador-visor-telon.css";
import "@/styles/17-apariciones.css";
import "@/styles/18-celular-y-tablet.css"; // siempre al final

const montserrat = localFont({
  src: "./fonts/montserrat.woff2",
  weight: "100 900",
  variable: "--montserrat",
});
const jakarta = localFont({
  src: "./fonts/jakarta.woff2",
  weight: "200 800",
  variable: "--jakarta",
  preload: false,
});
const barlow = localFont({
  src: "./fonts/barlow.woff2",
  weight: "600",
  variable: "--barlow",
  preload: false,
});

export const metadata: Metadata = {
  title: { default: "Tichat", template: "%s · Tichat" },
  description:
    "Tichat es una plataforma de innovación biocultural que articula conocimientos comunitarios, investigación aplicada, diseño y desarrollo productivo.",
};

export const viewport: Viewport = { themeColor: "#2e4d5e" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="es"
      className={`${montserrat.variable} ${jakarta.variable} ${barlow.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        {/* Sin JavaScript, el contenido se ve igual: las apariciones solo se activan con la clase "js" */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <Sprite />
        <Navegacion>
          <Capas>
            <Marco>{children}</Marco>
          </Capas>
        </Navegacion>
      </body>
    </html>
  );
}
