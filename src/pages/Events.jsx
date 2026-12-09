import { eventsPage } from '../content'
import Footer from '../components/Footer'
import { CtaPanel } from '../components/blocks'
import { Building, EventsHero, Faq, Packages, Timeline } from '../components/sections'

/* /eventos: franjas de foto por tipo de evento → el hotel por pisos con sus espacios →
   una noche en el hotel → paquetes → preguntas → cotizar. */
export default function Events({ ready }) {
  const { hero, spaces, timeline, packages, faq, cta } = eventsPage
  return (
    <main id="top" className="overflow-x-clip bg-bone">
      <EventsHero ready={ready} {...hero} />
      <Building id="espacios" {...spaces} />
      <Timeline id="una-noche" {...timeline} />
      <Packages id="paquetes" {...packages} />
      <Faq id="preguntas" {...faq} />
      <CtaPanel id="cotizar" {...cta} />
      <Footer />
    </main>
  )
}
