/**
 * Sistema de movimiento — Franco Barbería.
 *
 * Espejo en JS de los tokens de `src/styles/tokens.css`. Es la única fuente de
 * duraciones, curvas y variantes: los componentes no llevan números mágicos.
 *
 * Reglas del proyecto (docs/style.md §7) y de la skill `ui-ux-pro-max`:
 * - solo se animan `opacity` y `transform` (nunca `width`, `height` ni `filter`);
 * - cada rol tiene su duración, no hay una sola duración para todo;
 * - amplitudes cortas: el movimiento acompaña, no protagoniza.
 */

/** Duraciones en segundos (motion usa s; los tokens CSS usan ms). */
export const DUR = {
  fast: 0.14, // --dur-fast   → micro-interacciones
  base: 0.24, // --dur-base   → estados (hover, foco, apertura)
  slow: 0.52, // --dur-slow   → contenido que se asienta
  hero: 0.65, // --dur-hero   → líneas del título
  reveal: 0.6, // --dur-reveal → entradas por scroll
  exit: 0.18, // salidas: siempre más rápidas que las entradas
}

/** Curvas equivalentes a los tokens CSS. */
export const EASE = {
  out: [0.22, 1, 0.36, 1], // --ease-out
  stamp: [0.34, 1.45, 0.64, 1], // --ease-stamp: cae y se asienta sobre el papel
  exit: [0.4, 0, 1, 1],
}

/** El scroll reveal se dispara una sola vez y con el 20 % visible. */
export const viewportOnce = { once: true, amount: 0.2 }

/** Aparece sin desplazarse. Para medios grandes, donde mover se nota de más. */
export const fade = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: DUR.reveal, ease: EASE.out },
  },
}

/** Entrada por defecto: la tinta se asienta 14px más arriba. */
export const reveal = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DUR.reveal, ease: EASE.out },
  },
}

/** Hijo de un grupo escalonado: más corto, porque el grupo ya marca el ritmo. */
export const revealItem = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DUR.slow, ease: EASE.out },
  },
}

/** Contenedor de grupo: reparte el retardo entre sus hijos. */
export const stagger = {
  hidden: {},
  visible: { transition: { delayChildren: 0.04, staggerChildren: 0.06 } },
}

/** Secuencia del hero: el único momento fuerte de la página. */
export const heroSequence = {
  hidden: {},
  visible: { transition: { delayChildren: 0.06, staggerChildren: 0.085 } },
}

/** La foto del salón entra con un zoom apenas perceptible. */
export const heroMedia = {
  hidden: { opacity: 0, scale: 1.02 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, ease: EASE.out },
  },
}

/** Cada línea del hero cae y se asienta, como un sello sobre el papel. */
export const stampLine = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DUR.hero, ease: EASE.stamp },
  },
}

/** Fila de datos del banner: cierra la secuencia después de los CTAs. */
export const heroMeta = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DUR.slow, ease: EASE.out, delay: 0.5 },
  },
}

/** Feedback táctil de lo que se puede pulsar. */
export const press = {
  whileHover: { y: -2 },
  whileTap: { scale: 0.985 },
}

/**
 * Drawer móvil. La salida es más corta que la entrada: el usuario ya decidió
 * cerrar y no hay que hacerlo esperar.
 */
export const drawer = {
  backdrop: {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: { duration: DUR.base, ease: EASE.out },
    },
    exit: {
      opacity: 0,
      transition: { duration: DUR.exit, ease: EASE.exit },
    },
  },
  panel: {
    initial: { x: '100%' },
    animate: {
      x: 0,
      transition: { duration: DUR.base, ease: EASE.out },
    },
    exit: {
      x: '100%',
      transition: { duration: DUR.exit, ease: EASE.exit },
    },
  },
  rootExit: {
    opacity: 0,
    transition: { duration: DUR.exit, ease: EASE.exit },
  },
}
