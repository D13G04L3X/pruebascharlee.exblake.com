import { eventsPage } from '../content'
import Footer from '../components/Footer'
import { CtaPanel, Rise } from '../components/blocks'
import { EventsHero, Faq, Packages, SpaceSwitcher, Timeline } from '../components/sections'

/* /eventos: portada con carrusel de fotos de fondo →
   espacios (lista + foto + capacidades) → una noche en el hotel → paquetes → preguntas → cotizar. */
export default function Events({ ready }) {
  const { hero, spaces, timeline, packages, faq, cta } = eventsPage
  return (
    <main id="top" className="overflow-x-clip bg-bone">
      <EventsHero ready={ready} {...hero} />
      {/* La sección de espacios sube sobre la portada con nubes, como en Habitaciones */}
      <Rise>
        <SpaceSwitcher id="espacios" {...spaces} />
      </Rise>
      <Timeline id="una-noche" {...timeline} />
      <Packages id="paquetes" {...packages} />
      <Faq id="preguntas" {...faq} />
      <CtaPanel id="cotizar" {...cta} />
      <Footer />
    </main>
  )
}
