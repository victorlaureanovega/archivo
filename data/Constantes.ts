import { PUBLICACIONES } from "./Publicaciones";
import { BLOG } from "./Blog";
import { OTROS } from "./Otros";

export const DESTACADO = {
    enlace: "https://drive.google.com/thumbnail?id=10Ivo3S5gwAuFysBvJDJFBMCFKujCTAJm&sz=w1920",
    titulo: "Dársena"
};

export const SECCIONES = [
    {
        titulo: "Publicaciones",
        contenido: PUBLICACIONES
    },
    {
        titulo: "Otros",
        contenido: OTROS
    }
];

// De acuerdo con la longitud de este arreglo hay que actualizar el número de columnas en la novena línea de Reciente.tsx
export const RECIENTE = [
    {
        encabezado: "Del blog",
        contenido: Object.values(BLOG).flat()[0]
    },
    {
        encabezado: "Otros",
        contenido: Object.values(OTROS).flat()[0]
    },
];
