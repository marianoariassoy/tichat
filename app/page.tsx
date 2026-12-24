import Actualidad from "@/components/inicio/Actualidad";
import Archivo from "@/components/inicio/Archivo";
import Colaboracion from "@/components/inicio/Colaboracion";
import Comunidades from "@/components/inicio/Comunidades";
import Contacto from "@/components/inicio/Contacto";
import Hero from "@/components/inicio/Hero";
import Innovacion from "@/components/inicio/Innovacion";
import Quienes from "@/components/inicio/Quienes";
import BarraLectura from "@/components/Barra";

export default function Inicio() {
  return (
    <main>
      <BarraLectura />
      <Hero />
      <Quienes />
      <Comunidades />
      <Innovacion />
      <Archivo />
      <Actualidad />
      <Colaboracion />
      <Contacto />
    </main>
  );
}
