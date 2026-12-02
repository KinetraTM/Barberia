import imagenHeader from "../components/trabajos/baner-barberia.webp";
import imageBarber from "../components/trabajos/foto3.webp";

export const hero = {
  eyebrow: "Córdoba · desde 2015",
  titleLines: ["Cortes con oficio.", "Estilo sin apuro."],
  lead: "Una barbería de barrio con manos de otro tiempo. Corte, barba y afeitado clásico en un espacio para tomarte tu tiempo.",
  primaryCta: { label: "Reservar turno" },
  secondaryCta: { label: "Ver precios", href: "#servicios" },

  /* Foto principal del salón. Si el archivo no existe, se muestra el placeholder. */
  image: {
    src: imagenHeader,
    alt: "Franco cortando el pelo a un cliente en la barbería",
    eyebrow: "El salón",
  },

  /* Presentación que va debajo del hero. La identidad viene de site.barber. */
  about: {
    eyebrow: "El barbero y el lugar",
    experience: "Una década de oficio",
    bio: "Franco abrió la barbería en 2015 con una idea simple: que cortarse el pelo sea un rato para uno. Hoy atiende él mismo, con turno previo y sin apuro.",
    image: {
      src: imageBarber,
      alt: "Franco fundador de la barbería",
    },
  },
};
