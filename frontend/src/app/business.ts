export const business = {
  name: 'Bravío Ventanas',
  area: 'Cebolla y alrededores',
  headline: 'Ventanas y cerramientos a medida',
  description:
    'Cuéntanos qué quieres renovar y te ayudamos a elegir una solución para tu vivienda.',

  heroImage: 'images/cerramiento.jpg',
  heroAlt: 'Terraza con cerramiento acristalado',

  services: [
    { name: 'Ventanas', description: 'Ventanas de aluminio y PVC a medida.' },
    { name: 'Puertas', description: 'Puertas exteriores adaptadas a tu entrada.' },
    { name: 'Cerramientos', description: 'Soluciones para terrazas y porches.' },
  ],

  projects: [
    {
      id: 'ventanas-salon',
      title: 'Renovación de ventanas',
      description: 'Un ejemplo de cómo quedaría una renovación de ventanas en el salón.',
      image: 'images/ventanas-exterior.jpg',
      alt: 'Salón con ventanas amplias de marco oscuro',
      service: 'Ventanas',
    },
    {
      id: 'cerramiento-terraza',
      title: 'Cerramiento de terraza',
      description: 'Una terraza acristalada para disfrutar del espacio durante más meses.',
      image: 'images/cerramiento-terraza.jpg',
      alt: 'Terraza con cerramiento acristalado',
      service: 'Cerramientos',
    },
    {
      id: 'puerta-exterior',
      title: 'Puerta exterior a medida',
      description: 'Una entrada renovada con una puerta de líneas sencillas.',
      image: 'images/puerta-exterior.jpg',
      alt: 'Entrada de vivienda con una puerta exterior de líneas rectas',
      service: 'Puertas',
    },
  ],
  process: [
  {
    id: 'consulta',
    title: 'Cuéntanos qué necesitas',
    description:
      'Indica qué quieres renovar, en qué localidad estás y, si las tienes, las medidas aproximadas.',
  },
  {
    id: 'valoracion',
    title: 'Revisamos tu proyecto',
    description:
      'Valoramos las opciones y te indicamos si necesitamos fotos, más medidas o una visita.',
  },
  {
    id: 'presupuesto',
    title: 'Recibe una propuesta',
    description:
      'Te explicamos qué incluye el presupuesto para que puedas decidir antes de empezar.',
  },
  ],
};