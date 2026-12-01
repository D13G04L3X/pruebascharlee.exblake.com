import { gymPage } from '../content'
import BookBar from '../components/BookBar'
import Footer from '../components/Footer'
import { Checklist, CtaPanel, Rise, Stats } from '../components/blocks'
import { AccessCards, ClassSchedule, GymHero, GymManifesto, Ritual } from '../components/sections'

/* /gimnasio (página oscura): portada con foto fija, estado en vivo y clases de hoy → cifras → clases por día →
   ritual de recuperación → equipos → formas de acceso → reservar. */
export default function Gym({ ready }) {
  const { hero, stats, manifesto, schedule, ritual, equipment, access, cta } = gymPage
  return (
    <main id="top" className="overflow-x-clip bg-ink">
      <GymHero ready={ready} {...hero} days={schedule.days} />
      {/* Las cifras suben sobre la portada con nubes oscuras */}
      <Rise dark className="pt-16 lg:pt-24">
        <Stats dark items={stats} />
      </Rise>
      <GymManifesto id="filosofia" {...manifesto} />
      <ClassSchedule id="clases" {...schedule} />
      <Ritual id="recuperacion" {...ritual} />
      <div className="bg-ink pt-24 lg:pt-36">
        <Checklist dark id="equipos" {...equipment} />
      </div>
      <AccessCards id="acceso" {...access} />
      <CtaPanel dark {...cta} />
      <Footer />
      <BookBar title="Gimnasio" detail="Abierto de 5:00 a 23:00" />
    </main>
  )
}
