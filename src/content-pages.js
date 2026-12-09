// Textos e imágenes de las páginas interiores: restaurante, rooftop,
// experiencias, el hotel y galería. Se reexporta desde content.js.
// Fotos en /public/images/pages (temporales). Platos, horarios, cifras y
// distancias son DE EJEMPLO: reemplázalos por los reales.
const img = (name) => `/images/${name}.jpg`
const pg = (name, alt) => ({ src: img(`pages/${name}`), alt })

// /restaurante
export const restaurant = {
  name: 'Real Eatery',
  hero: {
    layout: 'cabecera', // portada con el nombre centrado sobre el video (ver MastheadHero)
    image: img('pages/resto-1'),
    video: '/videos/restaurante.mp4',
    eyebrow: 'Restaurante en The Charlee',
    title: ['Real', 'Eatery.'],
    ctas: [
      { label: 'Reservar una mesa', href: '#contacto' },
      { label: 'Ver el menú', href: '#carta' },
    ],
    meta: ['Cocina de origen', 'Desayuno, almuerzo y cena', 'Piso 1', 'Abierto al público'],
    tagline: ['Producto local, fuego lento', 'y una mesa sin afán.'],
  },
  // Textos oficiales de Real Eatery (tomados del sitio actual)
  statement: {
    eyebrow: 'Real Eatery, una gran experiencia',
    text: 'REAL es un verdadero destino culinario en el corazón de El Poblado.',
    body: [
      'Nuestra ==cocina internacional con esencia local== es el principal pilar de las recetas, donde los sabores del mundo se fusionan con **ingredientes frescos y autóctonos de Colombia**.',
      'Aquí, el ambiente es **contemporáneo y acogedor**, ideal para disfrutar desde un **desayuno saludable** hasta una **cena especial**.',
      'Además de la oferta gastronómica, en Real Eatery nos destacamos por la carta de **cocteles de autor**, ==SAMSARA==, una experiencia gastronómica **innovadora, consciente y REAL**.',
    ],
    rows: [
      { label: 'Correo', value: 'info@thecharlee.com', href: 'mailto:info@thecharlee.com' },
      { label: 'Teléfono', value: '+57 316 2445492', href: 'tel:+573162445492' },
      { label: 'Instagram', value: '@real.eatery', href: 'https://www.instagram.com/real.eatery/' },
    ],
    actions: [
      { label: 'Reservar una mesa', href: '#contacto' },
      { label: 'Ver el menú', href: '#carta' },
    ],
  },
  panels: [
    {
      title: 'Cocina global, ingredientes locales',
      text: 'Nuestra **cocina internacional con esencia local** es el principal pilar de las recetas, donde los sabores del mundo se fusionan con ==ingredientes frescos y autóctonos de Colombia==.',
      src: img('pages/resto-8'),
      alt: 'Cocina de Real Eatery',
      cta: { label: 'Reservar una mesa', href: '#contacto' },
    },
    {
      title: 'Menú Ultra',
      text: 'Una propuesta creada para **acompañar tu entrenamiento**: ==ingredientes conscientes, balance real y bienestar== en cada plato.',
      src: img('pages/resto-6'),
      alt: 'Plato del Menú Ultra',
      cta: { label: 'Reservar una mesa', href: '#contacto' },
    },
  ],
  music: {
    image: pg('resto-3', 'Real Eatery de noche'),
    title: 'Noches de música en vivo',
    text: 'En Real, la gastronomía se une con la **música en vivo** para crear una **experiencia única**.',
  },
  events: {
    eyebrow: 'Espacio disponible para eventos',
    title: 'Eventos Real',
    text: 'En The Charlee somos más que un hotel: tenemos espacios adicionales para brindarte **experiencias inolvidables**, como el **salón de eventos** o el **Mezzanine**.',
    // Cambia el enlace por el formulario de cotización real
    button: { label: 'Cotiza aquí tu evento', href: '#contacto' },
  },
  menu: {
    eyebrow: 'La carta',
    title: ['Platos que', 'vuelven siempre.'],
    items: [
      { name: 'Salmón a la brasa', text: 'Pico de mango, ají dulce y fondo de cítricos.', tag: 'Del mar', image: img('pages/resto-4') },
      { name: 'Costilla de cocción lenta', text: 'Doce horas al horno, papa criolla y chimichurri.', tag: 'De la brasa', image: img('pages/resto-5') },
      { name: 'Ensalada de la huerta', text: 'Hojas frescas, queso costeño, semillas y vinagreta de panela.', tag: 'Vegetariano', image: img('pages/resto-6') },
      { name: 'Huevos de la casa', text: 'Pan de masa madre, aguacate y hogao suave.', tag: 'Desayuno', image: img('pages/resto-7') },
      { name: 'Tabla para compartir', text: 'Quesos locales, embutidos, encurtidos y pan caliente.', tag: 'Para la mesa', image: img('pages/resto-11') },
      { name: 'Café de origen', text: 'Granos de Antioquia en filtrado, espresso o cold brew.', tag: 'Barra de café', image: img('pages/resto-10') },
    ],
  },
  strip: {
    layout: 'bento', // cuadrícula fija en lugar del carrusel horizontal
    eyebrow: 'Ambiente',
    title: ['Un día en', 'Real Eatery.'],
    images: [
      pg('resto-1', 'El salón'),
      pg('resto-2', 'El pase'),
      pg('resto-9', 'La terraza'),
      pg('resto-3', 'La barra de noche'),
      pg('resto-8', 'La cocina'),
      pg('resto-10', 'Café de la mañana'),
    ],
  },
  // Sin bloque final de reserva: la barra flotante (bookBar) lleva a reservar
  bookBar: { title: 'Real Eatery', detail: 'El Poblado, Medellín' },
  cta: {
    panel: false,
    eyebrow: 'Tu mesa',
    aside: 'Piso 1, abierto al público',
    title: 'Tu mesa te espera.',
    marquee: 'Reservar mesa en Real Eatery',
    button: { label: 'Reservar mesa', href: '#contacto' },
    foot: 'Parque Lleras, Medellín',
  },
}

// /rooftop
export const envy = {
  name: 'Envy Rooftop',
  // Portada: nombre centrado sobre el video
  hero: {
    image: img('pages/envy-1'),
    video: '/videos/rooftop.mp4',
    eyebrow: 'The Charlee · Rooftop',
    title: 'Envy',
    sub: 'Rooftop',
    ctas: [
      { label: 'Reservar una mesa', href: '#contacto' },
      { label: 'Ver el menú', href: '#barra' },
    ],
  },
  // Textos oficiales (tomados del sitio actual)
  intro: {
    eyebrow: 'Una gran experiencia',
    title: 'Envy Rooftop',
    text: 'Envy es la icónica terraza del hotel The Charlee, ubicada en el corazón de El Poblado, Medellín. Este lugar es el destino perfecto para disfrutar de la vida nocturna, ofreciendo una vista panorámica de 180° de la ciudad. Envy Rooftop crea experiencias únicas para todos nuestros visitantes, combinando vistas impresionantes con un ambiente vibrante y exclusivo.',
    contacts: [
      { label: 'Correo', value: 'info@thecharlee.com', href: 'mailto:info@thecharlee.com' },
      { label: 'Teléfono', value: '+57 313 6088034', href: 'tel:+573136088034' },
    ],
    action: { label: 'Ver el menú', href: '#barra' },
  },
  // Los títulos de las tarjetas no se ven en las capturas del sitio actual: confírmalos
  spaces: {
    eyebrow: 'Dos espacios',
    title: ['Lounge, bar', 'y piscina.'],
    items: [
      {
        title: 'Coctelería',
        text: 'Coctelería elaborada con ingredientes seleccionados y un enfoque preciso en sabor y balance.',
        image: pg('envy-3', 'Coctel de autor en Envy'),
        cta: { label: 'Reservar una mesa', href: '#contacto' },
      },
      {
        title: 'La terraza',
        text: 'Un espacio abierto que combina diseño, bar y una vista privilegiada de la ciudad.',
        image: pg('envy-1', 'Piscina y terraza de Envy'),
        cta: { label: 'Reservar una mesa', href: '#contacto' },
      },
    ],
  },
  menu: {
    button: { label: 'Reservar una mesa', href: '#contacto' },
    eyebrow: 'La barra',
    title: ['Lo que se pide', 'aquí arriba.'],
    items: [
      { name: 'Envy Spritz', text: 'Aperitivo cítrico, espumoso y naranja deshidratada.', tag: 'Atardecer', image: img('pages/envy-4') },
      { name: 'Old Fashioned de la casa', text: 'Ron colombiano añejo, panela y amargo de cacao.', tag: 'Clásico', image: img('pages/envy-3') },
      { name: 'Trío tropical', text: 'Lulo, maracuyá y mora: tres cocteles para la mesa.', tag: 'Para compartir', image: img('pages/envy-8') },
      { name: 'Brindis en grupo', text: 'Botellas, vinos y burbujas con servicio en tu mesa.', tag: 'Mesas', image: img('pages/envy-10') },
    ],
  },

  bookBar: { title: 'Envy Rooftop', detail: 'El Poblado · Medellín' },
}

// /experiencias
// Textos y tarifas oficiales. Cada experiencia es un capítulo de la página.
// `options`: tarifas (con `label` se muestra un selector, p. ej. 60 / 90 min).
// `includes`: lo que incluye, se muestra como etiquetas. `note`: aviso destacado.
export const experiences = {
  hero: {
    eyebrow: 'The Charlee · Experiencias',
    title: 'Experiencias',
    text: 'Vive una experiencia de auténtico placer y bienestar para los sentidos.',
  },
  items: [
    {
      id: 'acqua',
      name: 'Acqua',
      kicker: 'Masaje y jacuzzi',
      sub: 'Vive una experiencia de auténtico placer y bienestar para los sentidos.',
      text: [
        'Combina **sensaciones y agua** para una ==relajación total==. Disfruta de un masaje que restaura la energía de tu cuerpo, exfoliando con sales minerales e hidratando, en la comodidad del **jacuzzi** (exclusivo para habitaciones Acqua y Envy).',
      ],
      includesLabel: 'Incluye',
      includes: ['Hidratación facial', 'Decoración con pétalos de rosa', 'Velas ambientales', 'Mini botella curada de vino o champaña'],
      note: 'Exclusivo para habitaciones Acqua y Envy',
      options: [
        { label: '60 min', price: '900.000' },
        { label: '90 min', price: '1.350.000' },
      ],
      image: img('rooms/acqua-4'),
      inset: img('pages/exp-2'),
      alt: 'Jacuzzi de una habitación Acqua',
    },
    {
      id: 'romantic',
      name: 'Romantic',
      kicker: 'Para dos',
      sub: 'Disfruta de una cena privada en la comodidad de tu habitación.',
      text: ['Un plan **para ti y tu pareja**, con aromas que evocan emociones, diseñado para ==mantener el amor y la complicidad vivos==.'],
      includesLabel: 'Incluye',
      includes: ['Hidratación facial', 'Decoración con rosas', 'Velas', 'Mini botella curada de vino o champaña'],
      options: [
        { label: '60 min', price: '800.000' },
        { label: '90 min', price: '1.150.000' },
      ],
      image: img('pages/exp-5'),
      inset: img('pages/exp-8'),
      alt: 'Mesa para una cena privada',
    },
    {
      id: 'spice',
      name: 'Spice',
      kicker: 'Chef privado · Teppanyaki',
      sub: 'Vive una experiencia de auténtico placer y bienestar para los sentidos.',
      text: [
        'Vive una ==experiencia culinaria sensorial== diseñada para despertar tus sentidos. Un momento exclusivo para **compartir con amigos** entre bebidas y platos preparados en vivo, creados especialmente para ti.',
        'Disfruta una **cena privada** en la comodidad de tu habitación, con tu propio chef curando una selección de platos en tu balcón con **parrilla Teppanyaki**.',
      ],
      options: [{ price: '340.000' }],
      image: img('rooms/spice-bedrooms-4'),
      inset: img('rooms/spice-bedrooms-3'),
      alt: 'Parrilla Teppanyaki en una habitación Spice',
    },
  ],
  cta: { label: 'Reservar experiencia', href: '#contacto' },
  bookBar: { title: 'Experiencias' },
}

// /hotel
export const aboutPage = {
  hero: {
    image: img('pages/hotel-1'),
    eyebrow: 'Acerca de',
    title: ['El hotel.'],
    ctas: [
      { label: 'Nuestra historia', href: '#historia' },
      { label: 'Ver habitaciones', href: '/habitaciones' },
    ],
    meta: ['Hotel de diseño', 'Parque Lleras', 'El Poblado', 'Medellín'],
    tagline: ['Arte, diseño y hospitalidad', 'en un mismo edificio.'],
  },
  // Textos oficiales del hotel (tomados del sitio actual)
  statement: {
    eyebrow: 'The Charlee Hotel en Medellín',
    text: 'Durante 12 años, hemos sido un referente de prestigio y estilo en Medellín.',
    body: [
      'Ubicados en **El Poblado**, una de las zonas más reconocidas de la ciudad, ==a solo 2 calles de Provenza==, ofrecemos más que una estadía.',
      'Cada detalle está diseñado para brindar una **experiencia única y memorable**, a través de nuestro **servicio personalizado**.',
      'Descubre el encanto de The Charlee y ==vive Medellín de una manera inigualable==.',
    ],
  },
  // Solo cifras que aparecen en los textos oficiales
  stats: [
    { value: 12, label: 'Años en Medellín' },
    { value: 42, label: 'Habitaciones' },
    { value: 2, label: 'Calles de Provenza' },
  ],
  // Banner (en el sitio actual es un video): cuando subas el video a public/videos, escribe su ruta en "video" y aparece el botón de play
  banner: {
    image: pg('hotel-4', 'Entrada de The Charlee Hotel'),
    video: null,
    title: 'The Charlee Hotel en Medellín',
    sub: 'A joyful stay',
  },
  history: {
    title: 'La historia de nuestro hotel.',
    eyebrow: 'El hotel Charlee',
    paragraphs: [
      'Inaugurado **hace 12 años** en el barrio El Poblado de Medellín, The Charlee nació con la visión de convertirse en un ==referente de hospitalidad en la ciudad==. Desde sus inicios se distinguió por su **diseño arquitectónico** y su enfoque en ofrecer una experiencia memorable a sus huéspedes. Con **42 habitaciones**, combina la amplitud y la iluminación natural con un estilo contemporáneo, creando un ambiente de **confort y distinción**.',
      'Ubicado ==en el corazón del Parque Lleras==, The Charlee está cerca de los **mejores restaurantes, bares y tiendas** de la ciudad, para que los huéspedes exploren y disfruten de todo lo que Medellín tiene para ofrecer.',
      'Además, tiene una **oferta gastronómica de alcance internacional**, donde su atención personalizada y ambiente exclusivo lo han llevado a ser ==pionero en la promoción de la cultura local==, integrando elementos artísticos y culturales en su diseño.',
    ],
  },
  offer: {
    title: 'The Charlee Hotel Medellín',
    intro: 'Haz de tu viaje la mejor experiencia de estilo de vida disfrutando de una amplia oferta en:',
    items: [
      { title: 'Cultura', text: 'Conéctate con la **esencia de Medellín** a través de **exposiciones de arte, música en vivo** y elementos culturales que enriquecen cada momento de tu estancia.' },
      { title: 'Arte, diseño y arquitectura', text: 'Espacios contemporáneos que fusionan **elegancia y confort**, creando ambientes **sofisticados y acogedores** en cada rincón del hotel.' },
      { title: 'Wellness', text: 'Experimenta un **bienestar integral** con nuestras instalaciones de **fitness**, **tratamientos relajantes** y espacios diseñados para tu total confort y rejuvenecimiento.' },
      { title: 'Gastronomía', text: 'Disfruta de experiencias culinarias excepcionales que destacan lo mejor de la **cocina local e internacional**, con **sabores innovadores** y un toque único.' },
    ],
  },
  location: {
    eyebrow: 'Ubicación',
    title: ['En el centro', 'de todo.'],
    text: '**Restaurantes, galerías, cafés y vida nocturna** ==a pasos de la puerta==. Y el resto de la ciudad, muy cerca.',
    image: pg('envy-7', 'Medellín desde el hotel'),
    address: 'Calle 9A #37-16, El Poblado, Medellín',
    items: [
      { name: 'Parque Lleras', value: 'En la puerta' },
      { name: 'Provenza', value: '5 min a pie' },
      { name: 'Milla de Oro', value: '10 min en carro' },
      { name: 'Centro de Medellín', value: '20 min en carro' },
      { name: 'Aeropuerto José María Córdova', value: '40 min en carro' },
    ],
  },
  strip: {
    eyebrow: 'El edificio',
    title: ['Rincones de', 'The Charlee.'],
    images: [
      pg('hotel-1', 'Fachada y piscina'),
      pg('hotel-5', 'Pasillo'),
      pg('hotel-3', 'Obra en el lobby'),
      pg('hotel-8', 'Lounge'),
      pg('hotel-6', 'El letrero'),
      pg('hotel-2', 'Galería'),
    ],
  },
  links: {
    eyebrow: 'Sigue explorando',
    title: ['Todo pasa', 'bajo un mismo techo.'],
    items: [
      { label: 'Habitaciones', kicker: 'Dormir', href: '/habitaciones', image: img('rooms/spice-bedrooms-1') },
      { label: 'Real Eatery', kicker: 'Comer', href: '/restaurante', image: img('pages/resto-1') },
      { label: 'Envy Rooftop', kicker: 'Brindar', href: '/rooftop', image: img('pages/envy-1') },
    ],
  },
}

// /galeria
const g = (path, alt, cat) => ({ src: img(path), alt, cat })
export const galleryPage = {
  eyebrow: 'Galería',
  title: ['El hotel,', 'en imágenes.'],
  intro: 'Espacios, habitaciones, mesa y rooftop. Filtra por lo que quieras ver y toca cualquier foto para ampliarla.',
  filters: ['Todo', 'Hotel', 'Habitaciones', 'Rooftop', 'Restaurante', 'Experiencias'],
  items: [
    g('hero', 'Balcones del hotel', 'Hotel'),
    g('rooms/spice-bedrooms-1', 'Spice Bedrooms', 'Habitaciones'),
    g('pages/envy-1', 'Piscina del rooftop', 'Rooftop'),
    g('pages/resto-2', 'El pase de Real Eatery', 'Restaurante'),
    g('pages/hotel-2', 'Galería de arte', 'Hotel'),
    g('rooms/envy-3', 'Habitación Envy', 'Habitaciones'),
    g('pages/envy-4', 'Coctel de autor', 'Rooftop'),
    g('pages/exp-2', 'Spa & masajes', 'Experiencias'),
    g('pages/resto-1', 'El salón del restaurante', 'Restaurante'),
    g('rooms/doble-1', 'Habitación Doble', 'Habitaciones'),
    g('pages/hotel-4', 'Patio interior', 'Hotel'),
    g('pages/envy-9', 'Terraza al atardecer', 'Rooftop'),
    g('pages/resto-4', 'Salmón a la brasa', 'Restaurante'),
    g('rooms/king-1', 'Habitación King', 'Habitaciones'),
    g('pages/exp-5', 'Cena privada', 'Experiencias'),
    g('pages/envy-2', 'La barra de Envy', 'Rooftop'),
    g('pages/hotel-5', 'Pasillo', 'Hotel'),
    g('rooms/spice-bedrooms-4', 'Detalle de la Spice Bedrooms', 'Habitaciones'),
    g('pages/resto-9', 'La terraza', 'Restaurante'),
    g('pages/envy-5', 'Noche de DJ', 'Rooftop'),
    g('pages/exp-4', 'Medellín desde arriba', 'Experiencias'),
    g('rooms/envy-1', 'Suite Envy', 'Habitaciones'),
    g('pages/hotel-8', 'Lounge', 'Hotel'),
    g('pages/resto-7', 'Desayuno', 'Restaurante'),
    g('pages/envy-6', 'Hora azul en la piscina', 'Rooftop'),
    g('pages/exp-7', 'Salón de eventos', 'Experiencias'),
    g('rooms/doble-4', 'Baño de la Habitación Doble', 'Habitaciones'),
    g('pages/hotel-7', 'Salón del hotel', 'Hotel'),
  ],
}

// /eventos
// Contenido DE EJEMPLO (inventado para el diseño): capacidades, horarios y paquetes deben
// confirmarse con el hotel antes de publicar. Fotos temporales.
export const eventsPage = {
  // Portada: una franja por tipo de evento. `position`: parte de la foto que se ve con la franja cerrada
  hero: {
    title: 'Eventos',
    text: 'Reuniones, bodas, cenas y fiestas frente al Parque Lleras, con un equipo que se encarga de todo.',
    button: { label: 'Cotizar mi evento', href: '/contacto?motivo=Evento' },
    items: [
      { name: 'Bodas', image: img('pages/exp-5'), position: '50% 50%' },
      { name: 'Reuniones', image: img('pages/resto-10'), position: '50% 50%' },
      { name: 'Cenas', image: img('pages/resto-3'), position: '50% 50%' },
      { name: 'Cócteles', image: img('pages/envy-2'), position: '0% 50%' },
      { name: 'Fiestas', image: img('pages/envy-5'), position: '50% 50%' },
    ],
  },
  spaces: {
    title: ['Cuatro ambientes,', 'un mismo hotel.'],
    text: 'Elige un espacio para ver cuántas personas caben y cotizarlo.',
    street: 'Calle 9A, Parque Lleras',
    layouts: ['Auditorio', 'Escuela', 'Banquete', 'Cóctel'],
    // El edificio, de arriba hacia abajo. `detail`: ancho de la ficha en ese piso (en m², como los espacios)
    floors: [
      { name: 'Último piso', spaces: ['envy-rooftop'] },
      { name: 'Piso 2', spaces: ['mezzanine'], detail: 120 },
      { name: 'Piso 1', spaces: ['real-eatery', 'salon-lleras'] },
    ],
    items: [
      {
        id: 'mezzanine',
        name: 'Mezzanine',
        floor: 'Piso 2',
        m2: 120,
        text: 'Luz natural, techos altos y montaje flexible: el espacio favorito para **conferencias, talleres y cenas de empresa**.',
        capacity: [80, 50, 60, 100],
        image: img('pages/exp-7'),
        alt: 'Salón con mesas redondas y lámparas de cristal',
      },
      {
        id: 'salon-lleras',
        name: 'Salón Lleras',
        floor: 'Piso 1',
        m2: 70,
        text: 'Privado y silencioso, con pantalla, sonido y **videoconferencia**. Ideal para **juntas directivas** y capacitaciones.',
        capacity: [40, 24, 30, 50],
        image: img('pages/hotel-7'),
        alt: 'Salón privado en madera con luz cálida',
      },
      {
        id: 'real-eatery',
        name: 'Real Eatery',
        floor: 'Piso 1',
        m2: 160,
        text: 'El restaurante completo para ti: **cenas privadas**, desayunos de trabajo y celebraciones con ==menú de autor==.',
        capacity: [null, null, 90, 140],
        image: img('pages/resto-1'),
        alt: 'Salón del restaurante con techos altos',
      },
      {
        id: 'envy-rooftop',
        name: 'Envy Rooftop',
        floor: 'Último piso',
        m2: 240,
        text: 'Piscina, DJ y la ciudad de fondo. El lugar para **lanzamientos, fiestas y cócteles** al atardecer.',
        capacity: [null, null, 80, 180],
        image: img('pages/envy-9'),
        alt: 'Terraza con mesas al atardecer',
      },
    ],
  },
  timeline: {
    eyebrow: 'Una noche en The Charlee',
    title: ['Así se vive', 'un evento aquí.'],
    items: [
      { time: '18:00', title: 'Llegada', text: 'Recibimos a tus invitados con **coctel de bienvenida** en el lobby.', image: img('pages/envy-8') },
      { time: '19:00', title: 'Lo importante', text: 'Presentación, brindis o discurso con **sonido y pantallas** listos.', image: img('pages/envy-10') },
      { time: '20:00', title: 'La cena', text: 'Menú de **Real Eatery** en tres tiempos, servido a la mesa.', image: img('pages/resto-2') },
      { time: '22:00', title: 'Arriba', text: 'La fiesta sube a **Envy Rooftop**: DJ, barra abierta y la ciudad encendida.', image: img('pages/envy-5') },
    ],
  },
  packages: {
    eyebrow: 'Paquetes',
    title: ['Elige un punto', 'de partida.'],
    note: 'Todos los paquetes se ajustan a tu evento. Precios según fecha y número de invitados.',
    items: [
      {
        name: 'Reunión ejecutiva',
        for: 'De 10 a 40 personas',
        items: ['Salón por 4 u 8 horas', 'Café de la mañana y de la tarde', 'Almuerzo de Real Eatery', 'Pantalla, sonido y videoconferencia'],
      },
      {
        name: 'Celebración',
        for: 'De 20 a 90 personas',
        featured: true,
        items: ['Espacio privado por 5 horas', 'Coctel de bienvenida', 'Cena de tres tiempos', 'Torta y decoración base', 'Coordinador del evento'],
      },
      {
        name: 'Gran evento',
        for: 'Hasta 180 personas',
        items: ['Mezzanine + Envy Rooftop', 'Barra abierta y estaciones de comida', 'DJ y luces', 'Tarifas especiales de habitaciones'],
      },
    ],
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: ['Lo que', 'nos preguntan.'],
    items: [
      { q: '¿Con cuánta anticipación debo reservar?', a: 'Recomendamos **de 4 a 8 semanas** para eventos grandes. Para reuniones pequeñas, muchas veces podemos con **una semana**.' },
      { q: '¿Puedo traer mi propia decoración o proveedores?', a: 'Sí. Coordinamos con tus proveedores los **horarios de montaje y desmontaje** para que todo fluya.' },
      { q: '¿Tienen menús para dietas especiales?', a: 'Nuestra cocina prepara opciones **vegetarianas, veganas y sin gluten**. Cuéntanos al cotizar.' },
      { q: '¿Hay tarifas de habitación para los invitados?', a: 'Sí. Los eventos tienen **tarifas preferenciales** para las habitaciones del hotel según disponibilidad.' },
      { q: '¿Cómo es el pago?', a: 'Se confirma con un **anticipo del 50 %** y el saldo se paga antes del evento.' },
    ],
  },
  cta: {
    eyebrow: 'Eventos',
    aside: 'Te respondemos en 24 horas',
    title: 'Cuéntanos tu idea.',
    marquee: 'Eventos en The Charlee',
    button: { label: 'Cotizar ahora', href: '/contacto?motivo=Evento' },
    foot: 'Parque Lleras, Medellín',
  },
}

// /gimnasio
// Contenido DE EJEMPLO (inventado para el diseño): horarios, clases y cifras deben
// confirmarse con el hotel antes de publicar. Fotos temporales.
export const gymPage = {
  hero: {
    eyebrow: 'Wellness en The Charlee',
    title: 'Gimnasio',
    text: 'Tu rutina **no se toma vacaciones**. Entrena con luz natural y termina el día en el ==hidromasaje al aire libre==.',
    image: pg('exp-6', 'Gimnasio de The Charlee'),
    hours: { open: 5, close: 23, label: '5:00 a 23:00, todos los días' },
    ctas: [
      { label: 'Ver clases', href: '#clases' },
      { label: 'Reservar entrenador', href: '#reservar' },
    ],
  },
  stats: [
    { value: 140, label: 'm² de gimnasio' },
    { value: 24, label: 'Equipos' },
    { value: 12, label: 'Clases por semana' },
    { value: 18, label: 'Horas abierto al día' },
  ],
  // Frase grande: las palabras entre *asteriscos* se pintan en salvia
  manifesto: {
    eyebrow: 'Nuestra filosofía',
    text: 'Entrena con *luz* natural, recupérate con la *ciudad* de fondo y sal a vivir *Medellín* con toda la energía.',
  },
  schedule: {
    eyebrow: 'Clases de la semana',
    title: ['Entrena con', 'alguien al lado.'],
    note: 'Clases sin costo para huéspedes. Cupos limitados: resérvalas en recepción.',
    days: [
      { day: 'Lun', classes: [['6:30', 'Funcional', '45 min', 'Media'], ['18:30', 'Movilidad', '40 min', 'Suave']] },
      { day: 'Mar', classes: [['6:30', 'HIIT', '30 min', 'Alta'], ['19:00', 'Yoga', '60 min', 'Suave']] },
      { day: 'Mié', classes: [['6:30', 'Fuerza', '50 min', 'Media'], ['18:30', 'Core', '30 min', 'Media']] },
      { day: 'Jue', classes: [['6:30', 'HIIT', '30 min', 'Alta'], ['19:00', 'Yoga', '60 min', 'Suave']] },
      { day: 'Vie', classes: [['6:30', 'Funcional', '45 min', 'Media'], ['17:30', 'Estiramiento', '30 min', 'Suave']] },
      { day: 'Sáb', classes: [['8:00', 'Yoga en el rooftop', '60 min', 'Suave']] },
      { day: 'Dom', classes: [['8:00', 'Movilidad', '40 min', 'Suave']] },
    ],
  },
  ritual: {
    eyebrow: 'Ritual de recuperación',
    title: ['Después de entrenar,', 'lo mejor.'],
    steps: [
      { title: 'Entrena', text: 'Cardio, fuerza o clase guiada.', time: '45 min' },
      { title: 'Vapor', text: 'Abre los poros y suelta el cuerpo.', time: '10 min' },
      { title: 'Hidromasaje', text: 'Al aire libre, con vista a la ciudad.', time: '15 min' },
      { title: 'Masaje', text: 'Relajante o de tejido profundo en el spa.', time: '60 min' },
    ],
    image: pg('exp-2', 'Spa y masajes'),
  },
  equipment: {
    eyebrow: 'En el gimnasio',
    title: 'Lo que encuentras',
    items: [
      '**Caminadoras** y elípticas con pantalla',
      '**Bicicletas** de spinning',
      'Remo de **aire**',
      'Rack de **sentadillas** y barras olímpicas',
      'Mancuernas de **2 a 40 kg**',
      'Zona de **estiramiento** y tapetes',
      'Baño de **vapor**',
      '**Hidromasaje** al aire libre',
    ],
  },
  access: {
    eyebrow: 'Acceso',
    title: ['Para huéspedes', 'y visitantes.'],
    items: [
      { name: 'Huéspedes', value: 'Incluido', text: 'Gimnasio, clases, vapor e hidromasaje durante toda tu estadía.', items: ['Toallas y agua', 'Clases con reserva', 'Lockers'] },
      { name: 'Pase día', value: 'Visitantes', text: 'Ven a entrenar aunque no te hospedes: un día completo de acceso.', items: ['Gimnasio y vapor', 'Hidromasaje', 'Café en Real Eatery'], featured: true },
      { name: 'Entrenador personal', value: 'Por sesión', text: 'Un plan a tu medida con nuestro entrenador, en el gimnasio o en el rooftop.', items: ['Evaluación inicial', 'Sesiones de 60 min', 'Plan para llevar'] },
    ],
  },
  cta: {
    eyebrow: 'Wellness',
    aside: 'Abierto de 5:00 a 23:00',
    title: 'Reserva tu entrenamiento.',
    marquee: 'Gimnasio The Charlee',
    button: { label: 'Reservar entrenador', href: '#contacto' },
    foot: 'Parque Lleras, Medellín',
  },
}

// /contacto
// Teléfono, correo y dirección son los que ya usa el sitio.
// El formulario arma un mensaje de WhatsApp con los datos (no necesita servidor).
export const contactPage = {
  eyebrow: 'Contacto',
  title: ['Hablemos.'],
  text: 'Reservas, eventos, una mesa en Real Eatery o cualquier pregunta: **te respondemos el mismo día**.',
  whatsapp: '573162445492', // solo dígitos, con indicativo
  channels: [
    { label: 'WhatsApp', value: '+57 316 2445492', href: 'https://wa.me/573162445492' },
    { label: 'Teléfono', value: '+57 316 2445492', href: 'tel:+573162445492' },
    { label: 'Correo', value: 'info@thecharlee.com', href: 'mailto:info@thecharlee.com' },
  ],
  address: 'Calle 9A #37-16, El Poblado',
  maps: 'https://www.google.com/maps/search/?api=1&query=The+Charlee+Hotel+Calle+9A+37-16+Medellin',
  form: {
    eyebrow: 'Escríbenos',
    title: 'Cuéntanos qué necesitas.',
    topics: ['Habitación', 'Restaurante', 'Evento', 'Otro'],
    note: 'Se abre WhatsApp con tu mensaje listo.',
  },
}
