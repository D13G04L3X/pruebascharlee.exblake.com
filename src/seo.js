// SEO por página: título, descripción, URL canónica y vista previa para redes (Open Graph / X).
// El sitio es una sola app (SPA): sin esto todas las páginas compartían el mismo título y descripción.
// Google ejecuta JavaScript y lee estas etiquetas; WhatsApp/Facebook usan las de index.html.
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { rooms } from './content'
import { plain } from './components/ui'

const SITE = 'The Charlee Hotel'
const DEFAULT = {
  title: 'The Charlee Hotel | Hotel boutique en El Poblado, Medellín',
  description:
    'The Charlee, hotel de diseño frente al Parque Lleras en El Poblado, Medellín: habitaciones con balcón, Real Eatery, Envy Rooftop y experiencias únicas.',
  image: '/_img/hero-1600.webp',
}

const PAGES = {
  '/habitaciones': {
    title: `Habitaciones y suites en El Poblado | ${SITE}`,
    description:
      'Habitaciones King, Doble, Spice Bedrooms y suites de 45 a 100 m² con balcón privado, WiFi y aire acondicionado, a pasos del Parque Lleras en Medellín.',
    image: '/_img/rooms/spice-bedrooms-1-1600.webp',
  },
  '/restaurante': {
    title: `Real Eatery, restaurante en El Poblado | ${SITE}`,
    description:
      'Real Eatery: cocina internacional con esencia local, desayunos, almuerzos y cenas, cocteles de autor y música en vivo en el corazón de El Poblado, Medellín.',
    image: '/_img/pages/resto-1-1600.webp',
  },
  '/rooftop': {
    title: `Envy Rooftop, bar en la terraza | ${SITE}`,
    description: 'Envy Rooftop: piscina, cocteles y la mejor vista de El Poblado en la terraza de The Charlee, Medellín.',
    image: '/_img/pages/envy-1-1600.webp',
  },
  '/experiencias': {
    title: `Experiencias en Medellín | ${SITE}`,
    description: 'Experiencias, planes y eventos para vivir Medellín desde The Charlee Hotel en El Poblado.',
    image: '/_img/pages/exp-1-1600.webp',
  },
  '/eventos': {
    title: `Eventos corporativos y sociales en El Poblado | ${SITE}`,
    description: 'Cuatro espacios para reuniones, lanzamientos, cenas y celebraciones en The Charlee, El Poblado: Mezzanine, Salón Lleras, Real Eatery y Envy Rooftop.',
    image: '/_img/pages/exp-7-1600.webp',
  },
  '/gimnasio': {
    title: `Gimnasio y wellness | ${SITE}`,
    description: 'Gimnasio con clases todos los días, entrenador personal, baño de vapor e hidromasaje al aire libre en The Charlee, El Poblado, Medellín.',
    image: '/_img/pages/exp-6-1600.webp',
  },
  '/contacto': {
    title: `Contacto | ${SITE}`,
    description: 'Escríbenos por WhatsApp, llámanos o visítanos en Calle 9A #37-16, El Poblado, Medellín, frente al Parque Lleras.',
    image: '/_img/hero-1600.webp',
  },
  '/tratamiento-de-datos': {
    title: `Política de tratamiento de datos personales | ${SITE}`,
    description: 'Política de tratamiento de datos e información personal de The Charlee: finalidades, derechos de los titulares y canales de consulta y reclamo.',
  },
  '/aviso-de-privacidad': {
    title: `Aviso de privacidad | ${SITE}`,
    description: 'Aviso de privacidad de The Charlee: para qué se usan tus datos personales y cómo conocerlos, actualizarlos o pedir que se eliminen.',
  },
  '/galeria': {
    title: `Galería de fotos | ${SITE}`,
    description: 'Fotos de las habitaciones, el restaurante, el rooftop y los espacios de The Charlee Hotel en Medellín.',
  },
  '/hotel': {
    title: `El hotel: arte, diseño y hospitalidad | ${SITE}`,
    description:
      'Conoce The Charlee: hotel boutique de arte y diseño frente al Parque Lleras, en El Poblado, Medellín. Historia, servicios y ubicación.',
    image: '/_img/pages/hotel-1-1600.webp',
  },
}

function metaFor(pathname) {
  const room = pathname.match(/^\/habitaciones\/([^/]+)/)
  if (room) {
    const r = rooms.find((x) => x.slug === room[1])
    if (r) {
      return {
        title: `Habitación ${r.name}, ${r.specs[0].value} | ${SITE}`,
        description: plain(r.description || r.tagline.join(' ')).slice(0, 158).replace(/\s+\S*$/, '') + '…',
        image: r.images[0].src.replace(/^\/images\//, '/_img/').replace(/\.[^.]+$/, '-1600.webp'),
      }
    }
  }
  return PAGES[pathname] || DEFAULT
}

// Crea (o reutiliza) una etiqueta <meta>/<link> del <head>
function tag(selector, create) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  return el
}
function setNamed(attr, key, content) {
  const el = tag(`meta[${attr}="${key}"]`, () => {
    const m = document.createElement('meta')
    m.setAttribute(attr, key)
    return m
  })
  el.setAttribute('content', content)
}

export function SeoManager() {
  const { pathname } = useLocation()
  useEffect(() => {
    const m = { ...DEFAULT, ...metaFor(pathname) }
    const url = window.location.origin + pathname
    const image = window.location.origin + (m.image || DEFAULT.image)
    document.title = m.title
    setNamed('name', 'description', m.description)
    setNamed('property', 'og:title', m.title)
    setNamed('property', 'og:description', m.description)
    setNamed('property', 'og:url', url)
    setNamed('property', 'og:image', image)
    setNamed('name', 'twitter:title', m.title)
    setNamed('name', 'twitter:description', m.description)
    setNamed('name', 'twitter:image', image)
    tag('link[rel="canonical"]', () => {
      const l = document.createElement('link')
      l.rel = 'canonical'
      return l
    }).href = url
  }, [pathname])
  return null
}

