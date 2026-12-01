/**
 * Resuelve un archivo de `public/` contra la base del sitio.
 * Vite no reescribe las rutas que viven en JS, así que sin esto
 * `/images/...` rompe cuando el sitio se publica bajo `/Barberia/`.
 */
export function asset(path) {
  const clean = path.replace(/^\/+/, '')
  return `${import.meta.env.BASE_URL}${clean}`
}
