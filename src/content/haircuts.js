import { asset } from '@/utils/asset'

/**
 * Muestrario de trabajos reales del sillón.
 * Las fotos van en `public/images/trabajos/` con el nombre de `image`.
 * Mientras no existan, el fondo de tono + textura hace las veces de placeholder.
 */
export const featuredCuts = {
  title: 'Trabajos que salen del sillón',
  subtitle:
    'Acá no elegís de una lista. Vemos ejemplos, charlamos qué te gusta y lo adaptamos a tu pelo. Estos son algunos trabajos de Franco.',
  items: [
    {
      id: 'fade-clasico',
      name: 'Fade clásico',
      detail: 'Degradé prolijo y terminación a navaja',
      image: asset('images/trabajos/fade-clasico.jpg'),
      alt: 'Perfil de un fade clásico con barba prolija',
      tone: '#3b3024',
    },
    {
      id: 'taper-fade',
      name: 'Taper fade',
      detail: 'Patillas y nuca suaves, más largo arriba',
      image: asset('images/trabajos/taper-fade.jpg'),
      alt: 'Degradado suave en nuca y patillas, visto de perfil',
      tone: '#2f3336',
    },
    {
      id: 'crop-texturizado',
      name: 'Crop texturizado',
      detail: 'Flequillo recto y textura con fibra mate',
      image: asset('images/trabajos/crop-texturizado.jpg'),
      alt: 'Corte texturizado con laterales cortos, en blanco y negro',
      tone: '#36302f',
    },
    {
      id: 'pompadour',
      name: 'Pompadour',
      detail: 'Volumen al frente y laterales ajustados',
      image: asset('images/trabajos/pompadour.jpg'),
      alt: 'Pompadour con volumen al frente y laterales ajustados',
      tone: '#3d3527',
    },
    {
      id: 'corte-barba',
      name: 'Corte + barba',
      detail: 'Corte a medida y barba perfilada',
      image: asset('images/trabajos/corte-barba.jpg'),
      alt: 'Barbero perfilando la barba con tijera',
      tone: '#332a26',
    },
    {
      id: 'afeitado-navaja',
      name: 'Afeitado a navaja',
      detail: 'Toalla caliente, aceite y navaja',
      image: asset('images/trabajos/afeitado-navaja.jpg'),
      alt: 'Barbero trabajando el contorno con navaja y peine',
      tone: '#2b3230',
    },
    {
      id: 'barba-completa',
      name: 'Barba completa',
      detail: 'Perfilado, recorte y aceite',
      image: asset('images/trabajos/barba-completa.jpg'),
      alt: 'Retrato de una barba completa canosa, bien cuidada',
      tone: '#3a2d23',
    },
  ],
}
