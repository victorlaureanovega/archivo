'use client';
import { useState } from "react";
import Cargando from "@/app/componentes/Cargando";
import NavegacionPanel from "@/app/componentes/NavegacionPanel";
import NavegacionEnlaces from "@/app/componentes/NavegacionEnlaces";
import Reciente from "../componentes/Reciente";
import { DESTACADO } from "@/data/Constantes";

export default function InicioLayout({ children }: { children: React.ReactNode }) {
    const [cargando, setCargando] = useState(true);

    return (
        <main className="flex flex-col md:grid md:grid-cols-[1fr_0.45fr] md:h-screen bg-neutral-700">
              <div className="min-h-0 min-w-0 md:grid md:grid-rows-[minmax(0,1.7fr)_minmax(0,1.2fr)]">
                {/* Destacado */}
                <section className="relative min-h-0 relative bg-neutral-700 p-8 md:p-6 overflow-hidden flex items-center justify-center md:py-2">
                  {cargando && <Cargando color="white" />}
        
                  <img className={`h-65 rounded-2xl md:h-full w-[100%] md:w-[75%] object-cover object-left ${cargando ? "invisible" : "visible"}`}
                    src={DESTACADO.enlace} title={DESTACADO.titulo}
                    onLoad={() => setCargando(false)}
                  />
                </section>

                <Reciente />
              </div>
        
              {/* Sección lateral */}
              <section className="bg-black p-6 flex flex-col overflow-hidden">
                {/* Barra de navegación entre el archivo y el blog */}
                <NavegacionPanel />
        
                <div className="flex-1 overflow-auto">
                  {children}
                </div>
        
                {/* Enlaces personales */}
                <NavegacionEnlaces />
              </section>
            </main>
    );
}
