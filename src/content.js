// Todo el texto y las rutas de imágenes viven aquí.
import { vid } from './medios'
// Las fotos van en /public/images con estos nombres (jpg o webp, cambia la extensión aquí).
const img = (name) => `/images/${name}.jpg`

export const brand = 'The Charlee'

export const nav = [
  // image: foto que acompaña al enlace en el menú a pantalla completa
  { label: 'Inicio', href: '/', image: img('hero') },
  { label: 'Habitaciones', href: '/habitaciones', image: img('rooms/spice-bedrooms-1') },
  { label: 'Real Eatery', href: '/restaurante', image: img('pages/resto-1') },
  { label: 'Envy Rooftop', href: '/rooftop', image: img('pages/envy-1') },
  { label: 'Eventos', href: '/eventos', image: img('pages/exp-7') },
  { label: 'Gimnasio', href: 'https://ultragym.co/', image: img('pages/exp-6') },
  { label: 'Experiencias', href: '/experiencias', image: img('pages/exp-2') },
  { label: 'Galería', href: '/galeria', image: img('pages/hotel-2') },
  { label: 'El hotel', href: '/hotel', image: img('pages/hotel-1') },
  { label: 'Contacto', href: '/contacto', image: img('pages/hotel-4') },
]

export const hero = {
  image: img('hero'),
  // Celular: primer cuadro del video vertical (index.html la pide antes de que cargue el JavaScript)
  imageMobile: img('hero-movil'),
  // Reel del hotel: los clips pasan uno tras otro con fundido (en celular se usa la versión -movil.mp4).
  // Video institucional del hotel (scripts/preparar-medios.mjs). Con un solo clip se repite en bucle.
  video: [vid('/videos/institucional.mp4')],
  // Créditos que aparecen en las barras de cine durante la entrada
  credits: ['The Charlee Hotel presenta', 'Medellín, Colombia'],
  labels: ['Hotel de diseño', 'Parque Lleras', 'Medellín', 'Explorar'],
  // Propósito de marca (manual, 1.8 “We exist to”)
  headline: ['Despierta el Charlee', 'que hay en ti.'],
  tagline: ['Un hotel es más que su edificio.', 'Es cómo la ciudad entra en él.'],
  ctas: [
    { label: 'Explorar el hotel', href: '#hotel' },
    { label: 'Vivir el rooftop', href: '/rooftop' },
  ],
}

// Collage de seis fotos alrededor del título
export const gallery = {
  title: 'Una forma más viva de quedarse',
  items: [
    { src: img('galeria-1'), alt: 'Fachada del hotel' },
    { src: img('galeria-2'), alt: 'Lobby' },
    { src: img('galeria-3'), alt: 'Suite' },
    { src: img('galeria-4'), alt: 'Piscina' },
    { src: img('galeria-5'), alt: 'Medellín desde Envy Rooftop' },
    { src: img('galeria-6'), alt: 'La barra del hotel de noche' },
  ],
}

export const about = {
  title: 'Sobre',
  statement: 'Un hotel pensado para vivir Medellín desde adentro.',
  body: 'Frente al Parque Lleras, en el corazón de El Poblado, The Charlee reúne arte, diseño y hospitalidad en un mismo edificio. Espacios abiertos a la luz, materiales honestos y la ciudad siempre a la vista.',
  // Carrusel central (el que se expande y luego se encoge dentro del texto)
  slides: Array.from({ length: 7 }, (_, i) => ({
    src: img(`interior-${i + 1}`),
    alt: `The Charlee interior ${i + 1}`,
  })),
}

export const spaces = {
  eyebrow: 'Espacios',
  hint: 'Desliza para entrar',
  items: [
    { src: img('espacio-1'), title: 'Vista completa', text: 'El edificio frente al parque' },
    { src: img('espacio-2'), title: 'Lobby', text: 'Arte y llegada sin prisa' },
    { src: img('espacio-3'), title: 'Suites', text: 'Balcones abiertos a la ciudad' },
    { src: img('espacio-4'), title: 'Piscina', text: 'Agua, sol y horizonte' },
    { src: img('espacio-5'), title: 'Rooftop', text: 'La noche empieza arriba' },
  ],
}

// Paneles a pantalla completa: texto a un lado, foto al otro
export const features = [
  {
    title: 'Proporción antes que exceso.',
    text: 'Cada piso se abre hacia afuera. Balcones amplios, techos altos y una fachada que deja entrar el barrio sin perder la calma.',
    src: img('detalle-dia'),
    alt: 'Envy Rooftop de día',
  },
  {
    title: 'Cuando cae la tarde, cambia todo.',
    text: 'La luz baja por las montañas, el parque se enciende y el edificio se vuelve un mirador sobre la ciudad.',
    src: img('detalle-noche'),
    alt: 'Real Eatery de noche',
  },
]

export const suitesIntro = {
  eyebrow: 'Suites',
  title: ['No todo lujo necesita', 'hacer ruido.'],
}

// Recorrido del inicio (después de "No todo lujo necesita hacer ruido."): muestra todas las habitaciones
// de `rooms` y se cambia con clic. `items` solo se usa en la pantalla de carga.
export const cards = {
  eyebrow: 'Habitaciones',
  title: ['Otra manera', 'de quedarse.'],
  caption: 'Habitación',
  cta: 'Ver habitación',
  hint: 'Toca las flechas o las fotos para ver las demás',
  link: { label: 'Ver todas', href: '/habitaciones' },
  items: [
    {
      kicker: 'La sala',
      title: 'Todo al alcance.',
      text: 'Un espacio para llegar, soltar la maleta y quedarse un rato más.',
      tags: ['Sala', 'Balcón', 'Minibar', 'Wi-Fi'],
      src: img('card-1'),
    },
    {
      kicker: 'La habitación',
      title: 'Mañanas lentas, luz suave.',
      text: 'Cama king, lencería de pluma y cortinas que deciden cuándo empieza el día.',
      tags: ['Vista al parque', 'Cama king'],
      src: img('card-2'),
    },
    {
      kicker: 'El baño',
      title: 'Un respiro propio.',
      text: 'Tina, piedra y vapor: el final perfecto para un día en la ciudad.',
      tags: ['Tina', 'Luz natural'],
      src: img('card-3'),
    },
  ],
}

// Envy Rooftop, Real Eatery y Gimnasio en el inicio (después de las habitaciones).
// `word`: la palabra grande sobre cada arco · `video`: se reproduce al pasar el cursor (opcional).
export const venues = {
  eyebrow: 'Más allá de la habitación',
  title: 'Todo, sin salir del hotel.',
  text: 'Tres lugares dentro del hotel para que el día no tenga que salir del edificio.',
  items: [
    {
      word: 'Sube.',
      name: 'Envy Rooftop',
      detail: 'Coctelería, piscina y atardecer',
      href: '/rooftop',
      image: img('pages/envy-1'),
      alt: 'Piscina y terraza de Envy Rooftop',
      video: vid('/videos/rooftop.mp4'),
    },
    {
      word: 'Come.',
      name: 'Real Eatery',
      detail: 'Cocina global, ingredientes locales',
      href: '/restaurante',
      image: img('pages/resto-1'),
      alt: 'Real Eatery',
      video: vid('/videos/restaurante.mp4'),
    },
    {
      word: 'Entrena.',
      // Ultra Wellness Center (ultragym.co): el gimnasio en el piso G del hotel. Horario según su sitio.
      name: 'Ultra Gym',
      detail: 'Abierto todos los días',
      hours: [
        { days: 'Lun – Jue', time: '5am – 9pm' },
        { days: 'Viernes', time: '5am – 8pm' },
        { days: 'Sáb, dom y fest.', time: '7am – 2pm' },
      ],
      href: 'https://ultragym.co/',
      image: img('pages/exp-6'),
      alt: 'Ultra Wellness Center, el gimnasio dentro de The Charlee',
      video: vid('/videos/gym.mp4'),
    },
  ],
}

// Inicio: sección de experiencias. Las tarjetas salen de experiences.items (content-pages.js)
export const homeExperiences = {
  eyebrow: 'Experiencias',
  title: 'Planes que pasan dentro de tu habitación.',
  text: 'Masajes con jacuzzi, cenas privadas y un chef con parrilla en tu balcón.',
  link: { label: 'Ver experiencias', href: '/experiencias' },
}

// Inicio: sección de eventos (la tarjeta que crece hasta llenar la pantalla)
export const homeEvents = {
  image: img('pages/exp-7'),
  alt: 'Sala de reuniones de The Charlee',
  eyebrow: 'Eventos en The Charlee',
  chips: ['Bodas', 'Reuniones', 'Cenas', 'Fiestas'],
  title: 'Celébralo aquí.',
  text: 'Bodas, reuniones, cenas y fiestas frente al Parque Lleras. Tú eliges la fecha; nosotros nos encargamos del resto.',
  button: { label: 'Cotizar mi evento', href: '/contacto?motivo=Evento' },
}

export const footer = {
  // Frase de marca (manual, 2.4 Elementos complementarios)
  tagline: 'Todo lo que imaginas, pero mejor.',
  sub: 'Arte, diseño y hospitalidad frente al Parque Lleras.',
  explore: [
    { label: 'Habitaciones', href: '/habitaciones' },
    { label: 'Real Eatery', href: '/restaurante' },
    { label: 'Envy Rooftop', href: '/rooftop' },
    { label: 'Experiencias', href: '/experiencias' },
    { label: 'Galería', href: '/galeria' },
    { label: 'El hotel', href: '/hotel' },
  ],
  // Reemplaza los "#" por los enlaces reales
  follow: [
    { label: 'Instagram', href: '#' },
    { label: 'Facebook', href: '#' },
    { label: 'TikTok', href: '#' },
  ],
  address: 'Calle 9A #37-16, El Poblado, Medellín',
  status: 'Reservas abiertas',
  image: img('rooftop'), // foto de fondo del bloque superior del footer
  // Reemplaza los "#" por las páginas legales reales
  legal: [
    { label: 'Términos y condiciones', href: '#' },
    { label: 'Aviso de privacidad', href: '/aviso-de-privacidad' },
    { label: 'Tratamiento de datos', href: '/tratamiento-de-datos' },
    { label: 'Política de cookies', href: '#' },
  ],
  rights: 'Todos los derechos reservados.',
  credit: { prefix: 'Diseño y desarrollo por', label: 'ExBlake', href: 'https://exblake.com' },
}

// ───────────────────────── Habitaciones ─────────────────────────
// Botón de reserva de todas las habitaciones: cambia el href por el enlace del motor de reservas.
export const booking = { label: 'Reservar ahora', href: '#contacto' }

// Barra de reserva del inicio (con fechas). Cuando tengas el motor de reservas, pon su enlace en `url`:
// se le agregan las fechas como ?checkin=AAAA-MM-DD&checkout=AAAA-MM-DD (cambia los nombres si el motor usa otros).
export const homeBooking = {
  checkIn: 'Check In',
  checkOut: 'Check Out',
  button: 'Buscar disponibilidad',
  buttonShort: 'Buscar',
  url: null,
  params: ['checkin', 'checkout'],
}

export const roomsPage = {
  eyebrow: 'Hotel The Charlee, El Poblado, Medellín',
  title: ['Habitaciones'],
  cta: 'Ver habitación',
  // Carrusel al final de cada habitación
  more: { eyebrow: 'También te puede interesar', title: ['Otras', 'habitaciones.'], all: 'Todas las habitaciones' },
}

// Generales (para todas las habitaciones)
export const roomGeneral = {
  eyebrow: 'Generales',
  title: 'Todas nuestras habitaciones cuentan con',
}
const roomGeneralItems = [
  'Vista al Parque Lleras',
  'Aire acondicionado',
  'Cama con pillow tops de plumas',
  'Sábanas 100% algodón importadas',
  'Duvets premium',
  'Toallas de algodón',
  'Amenities de lujo',
  'Conexión WiFi',
  'Telefonía IP',
  'Direct TV',
  'Caja de seguridad',
  'Exclusivo Maxibar',
  'Mobiliario importado de Malasia y Bali',
  'Baños con enchapes y pisos en piedra natural',
  'Exposición de arte única en el piso de tu habitación',
]

// Notas de importancia (todas las habitaciones)
export const roomNotes = {
  eyebrow: 'Para todas las habitaciones',
  title: 'Notas de importancia',
  items: [
    '**No se permiten camas adicionales** o extras.',
    'Por políticas establecidas en nuestro hotel y de acuerdo a la **ley 3535**, ==está prohibido fumar en espacios cerrados==.',
    '==Se admiten mascotas==, con un **máximo de 2 por habitación** y sin límite de tamaño. Tiene un cargo de **COP 150.000 por mascota, por noche**, que se paga en el hotel. Por favor **infórmenos al reservar**. Las mascotas **no pueden quedarse solas** en la habitación y deben ir **con correa** en las áreas comunes. **No se permite su ingreso a la piscina ni al restaurante.** Los daños ocasionados se cobrarán al huésped.',
  ],
}

// Una página por habitación en /habitaciones/<slug>.
// Fotos: /public/images/rooms/<slug>-1.jpg … <slug>-<count>.jpg (la -1 es la portada).
// video: nombre del archivo en /public/videos/<video>.mp4 (cada habitación tiene el suyo con su slug).
const room = (slug, video, count, data) => ({
  slug,
  video: vid(`/videos/${video}.mp4`),
  images: Array.from({ length: count }, (_, i) => ({
    src: `/images/rooms/${slug}-${i + 1}.jpg`,
    alt: `${data.name}, foto ${i + 1}`,
  })),
  ...data,
  amenities: roomGeneralItems,
})

// Características extra de cada habitación (lo que antes solo estaba escrito en el párrafo).
// Se muestran en la ficha, debajo de Tamaño / Huéspedes / Camas / Baño.
const BALCON = { label: 'Balcón', value: 'Privado' }
const UBICACION = { label: 'Ubicación', value: 'El Poblado, Provenza' }

// En las descripciones: **texto** = negrita · ==texto== = frase destacada (subrayado salvia)
const specs = (size, beds) => [
  { label: 'Tamaño', value: size },
  { label: 'Huéspedes', value: '2' },
  { label: 'Camas', value: beds },
  { label: 'Baño', value: '1' },
]

export const rooms = [
  room('king', 'king', 4, {
    name: 'King',
    tagline: ['Una habitación para', 'una estancia prestigiosa.'],
    meta: ['45 m²', '2 huéspedes', '1 cama', '1 baño', 'WiFi gratis', 'Aire acondicionado', 'Maxi bar'],
    statement: 'Una habitación para una estancia prestigiosa.',
    description:
      'Descubre la **comodidad suprema** en nuestras Habitaciones King, en el exclusivo barrio **El Poblado**, cerca de Provenza. Con **45 m²**, están ==entre las más amplias de Medellín==. Cada detalle ha sido cuidadosamente seleccionado, desde la **decoración contemporánea** hasta cada comodidad, para garantizarte una **estancia inigualable** con impresionantes vistas urbanas desde tu balcón.',
    specs: specs('45 m²', '1'),
    features: [{ label: 'Internet', value: 'Alta velocidad' }, { label: 'Televisión', value: 'Pantalla plana' }, BALCON, UBICACION],
  }),
  room('doble', 'doble', 4, {
    name: 'Doble',
    tagline: ['Una estancia diseñada', 'para compartir momentos.'],
    meta: ['45 m²', '2 huéspedes', '2 camas', '1 baño', 'WiFi gratis', 'Aire acondicionado', 'Maxi bar'],
    statement: 'Una estancia diseñada para compartir momentos.',
    description:
      'Con **dos camas** en un espacio de **45 m²**, nuestras Habitaciones Dobles ofrecen una ==experiencia inigualable para compartir== en el exclusivo barrio **El Poblado**, cerca de Provenza. Cada detalle, desde la **decoración moderna** hasta cada comodidad, ha sido cuidadosamente diseñado para garantizar **tu confort** mientras disfrutas de las **vistas de Medellín** desde tu balcón.',
    specs: specs('45 m²', '2'),
    features: [{ label: 'Internet', value: 'Alta velocidad' }, { label: 'Televisión', value: 'Pantalla plana' }, BALCON, UBICACION],
  }),
  room('spice-bedrooms', 'spice-bedrooms', 4, {
    name: 'Spice Bedrooms',
    tagline: ['Un espacio que fusiona', 'sabor y buen gusto.'],
    meta: ['54 m²', '2 huéspedes', '1 cama', '1 baño', 'WiFi gratis', 'Aire acondicionado', 'Maxi bar'],
    statement: 'Un espacio que fusiona sabor y buen gusto.',
    description:
      'Sumérgete en una ==experiencia culinaria única== en nuestras Habitaciones Spice: **54 m²** con un exclusivo **teppanyaki grill privado**, en un ambiente de **sofisticación y entretenimiento**. Disfruta de la **cocina japonesa** preparada por un chef experto en tu propio espacio, con un diseño que **invita al relax**. Una experiencia que no te puedes perder.',
    specs: specs('54 m²', '1'),
    features: [{ label: 'Teppanyaki grill', value: 'Privado' }, { label: 'Chef', value: 'Cocina japonesa' }, BALCON, UBICACION],
  }),
  room('acqua', 'acqua', 4, {
    name: 'Acqua',
    tagline: ['Una estancia llena de armonía,', 'calma y relajación.'],
    meta: ['60 m²', '2 huéspedes', '1 cama', '1 baño', 'WiFi gratis', 'Aire acondicionado', 'Maxi bar'],
    statement: 'Una estancia llena de armonía, calma y relajación.',
    description:
      'Relájate y **revitaliza tus sentidos** en nuestras Habitaciones Acqua. Con **60 m²**, entre las más amplias de Medellín, te ofrecen un ==jacuzzi de hidromasaje con cromoterapia== para una experiencia de **bienestar total**. Cada una ha sido diseñada para que disfrutes de una estancia en **total armonía** con tu entorno.',
    specs: specs('60 m²', '1'),
    features: [{ label: 'Jacuzzi', value: 'Hidromasaje' }, { label: 'Cromoterapia', value: 'Incluida' }, BALCON, UBICACION],
  }),
  room('envy', 'envy', 4, {
    name: 'Envy',
    tagline: ['Una estancia creada para', 'despertar tus sentidos.'],
    meta: ['100 m²', '2 huéspedes', '1 cama', '1 baño', 'WiFi gratis', 'Aire acondicionado', 'Maxi bar'],
    statement: 'Una estancia creada para despertar tus sentidos.',
    description:
      'Vive el ==lujo en su máxima expresión== en nuestras Habitaciones Envy: **las suites más grandes de Medellín**, con **100 m²**. Disfruta de platos preparados en tu propio **teppanyaki grill** y relájate en un **jacuzzi privado**. Con un **diseño elegante** y comodidades exclusivas, cada detalle ha sido pensado para ofrecerte una **estancia inolvidable**.',
    specs: specs('100 m²', '1'),
    features: [{ label: 'Suite', value: 'La más grande' }, { label: 'Teppanyaki grill', value: 'Privado' }, { label: 'Jacuzzi', value: 'Privado' }, BALCON],
  }),
]

// Restaurante, rooftop, experiencias, el hotel y galería
export * from './content-pages'
