import React from "react";
import TopBar from "@/components/TopBar";
import Nav from "@/components/Nav";
import Banner from "@/components/Banner";
import Missas from "@/sections/Missas";
import Eventos from "@/sections/Eventos";
import Noticias from "@/sections/Noticias";
import LeituraDiaria from "@/sections/LeituraDiaria";
import GruposPastorais from "@/sections/GruposPastorais";
import ObrasAcoes from "@/sections/ObrasAcoes";
import Doacoes from "@/sections/Doacoes";
import Contato from "@/sections/Contato";

export default function App() {
  return (
    <div className="font-sans">
      <TopBar />
      <Nav />
      <Banner />
      <section id="sobre" className="max-w-4xl mx-auto p-8 text-center">
        <h2 className="text-3xl font-bold text-blue-900 mb-4">Sobre o Santuário</h2>
        <p className="text-gray-700">
          O Santuário São Judas Tadeu é um lugar de oração, fé e devoção.
          Venha participar das nossas missas, eventos e atividades pastorais.
        </p>
      </section>
      <Missas />
      <Eventos />
      <Noticias />
      <LeituraDiaria />
      <GruposPastorais />
      <ObrasAcoes />
      <Doacoes />
      <Contato />
    </div>
  );
}