import imagenFadeClasico from "../components/trabajos/fade-clasico.webp";
import imagenTaperFade from "../components/trabajos/taper-fade.webp";
import imagenCropTexturizado from "../components/trabajos/crop-texturizado.webp";
import imagenPompadour from "../components/trabajos/pompadour.webp";
import imagenCorteBarba from "../components/trabajos/corte-barba.webp";
import imagenAfeitadoNavaja from "../components/trabajos/afeitado-navaja.webp";
import imagenBarbaCompleta from "../components/trabajos/barba-completa.webp";

/**
 * Muestrario de trabajos reales del sillón.
 * Las fotos viven en `src/components/trabajos/` y se importan: Vite las
 * hashea y el build falla si falta alguna, en vez de dejar un 404 silencioso.
 */
export const featuredCuts = {
  title: "Trabajos que salen del sillón",
  subtitle:
    "Acá no elegís de una lista. Vemos ejemplos, charlamos qué te gusta y lo adaptamos a tu pelo. Estos son algunos trabajos de Franco.",
  items: [
    {
      id: "fade-clasico",
      name: "Fade clásico",
      detail: "Degradé prolijo y terminación a navaja",
      image: imagenFadeClasico,
      alt: "Perfil de un fade clásico con barba prolija",
      tone: "#3b3024",
    },
    {
      id: "taper-fade",
      name: "Taper fade",
      detail: "Patillas y nuca suaves, más largo arriba",
      image: imagenTaperFade,
      alt: "Degradado suave en nuca y patillas, visto de perfil",
      tone: "#2f3336",
    },
    {
      id: "crop-texturizado",
      name: "Crop texturizado",
      detail: "Flequillo recto y textura con fibra mate",
      image: imagenCropTexturizado,
      alt: "Corte texturizado con laterales cortos, en blanco y negro",
      tone: "#36302f",
    },
    {
      id: "pompadour",
      name: "Pompadour",
      detail: "Volumen al frente y laterales ajustados",
      image: imagenPompadour,
      alt: "Pompadour con volumen al frente y laterales ajustados",
      tone: "#3d3527",
    },
    {
      id: "corte-barba",
      name: "Corte + barba",
      detail: "Corte a medida y barba perfilada",
      image: imagenCorteBarba,
      alt: "Barbero perfilando la barba con tijera",
      tone: "#332a26",
    },
    {
      id: "afeitado-navaja",
      name: "Afeitado a navaja",
      detail: "Toalla caliente, aceite y navaja",
      image: imagenAfeitadoNavaja,
      alt: "Barbero trabajando el contorno con navaja y peine",
      tone: "#2b3230",
    },
    {
      id: "barba-completa",
      name: "Barba completa",
      detail: "Perfilado, recorte y aceite",
      image: imagenBarbaCompleta,
      alt: "Retrato de una barba completa canosa, bien cuidada",
      tone: "#3a2d23",
    },
  ],
};
