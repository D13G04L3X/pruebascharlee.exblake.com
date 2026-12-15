import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { venues } from '../content'
import { Chevron, EASE, Img, SiteLink, useIsDesktop } from './ui'

/* Envy Rooftop, Real Eatery y Gimnasio, estilo Apple:
   fondo claro, titular centrado y tarjetas grandes de esquinas redondeadas
   con el texto arriba sobre la foto y un botón redondo abajo.
   - Escritorio: mosaico (bento). Envy grande a la izquierda, Eatery y Gimnasio a la derecha.
     Al pasar el cursor, la foto se acerca un poco y, si hay video, se reproduce.
   - Celular: carrusel horizontal que se desliza con el dedo, con puntos y flechas abajo.
   Al llegar, las tarjetas suben y crecen apenas (transform y opacidad: no se traba). */

const inView = { once: true, margin: '-10% 0px' }

function Card({ v, i, desktop, big, className = '' }) {
  const video = useRef(null)
  const play = () => video.current?.play().catch(() => {})
  const stop = () => video.current?.pause()

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={inView}
      transition={{ duration: 1, ease: EASE, delay: desktop ? i * 0.1 : 0 }}
    >
      <SiteLink
        href={v.href}
        onMouseEnter={desktop ? play : undefined}
        onMouseLeave={desktop ? stop : undefined}
        onFocus={desktop ? play : undefined}
        onBlur={desktop ? stop : undefined}
        className="group relative block h-full w-full overflow-hidden rounded-[28px] bg-stone outline-none [transform:translateZ(0)] focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4 focus-visible:ring-offset-bone"
      >
        <div className="absolute inset-0">
          <Img
            src={v.image}
            alt={v.alt}
            sizes={desktop ? (big ? '50vw' : '45vw') : '84vw'}
            className="h-full w-full transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
          />
        </div>
        {desktop && v.video && (
          <video
            ref={video}
            src={v.video}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100"
          />
        )}
        {/* Sombra arriba para que el texto se lea sobre cualquier foto */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-black/55 via-black/20 to-transparent" />

        <div className="absolute inset-x-0 top-0 p-6 lg:p-9">
          <p className="text-xs font-semibold text-white/75 lg:text-sm">{v.detail}</p>
          <p
            className={`mt-1.5 font-semibold leading-[1.05] tracking-[-0.035em] text-white ${
              big ? 'text-[1.9rem] lg:text-[clamp(2.4rem,3.4vw,3.4rem)]' : 'text-[1.9rem] lg:text-[clamp(1.9rem,2.4vw,2.5rem)]'
            }`}
          >
            {v.name}
          </p>
        </div>

        <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-ink shadow-sm backdrop-blur-md transition-transform duration-500 ease-out-expo group-hover:scale-110 lg:bottom-7 lg:right-7 lg:h-11 lg:w-11">
          <Chevron dir={1} />
        </span>
      </SiteLink>
    </motion.div>
  )
}

/* Celular: carrusel con desplazamiento nativo y tope en cada tarjeta */
export function Carousel({ children, label = '' }) {
  const items = [].concat(children)
  const track = useRef(null)
  const [at, setAt] = useState(0)

  useEffect(() => {
    const el = track.current
    if (!el) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const card = el.firstElementChild
        if (!card) return
        const step = card.getBoundingClientRect().width + 16
        setAt(Math.max(0, Math.min(items.length - 1, Math.round(el.scrollLeft / step))))
      })
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      el.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [items.length])

  const go = (n) => {
    const el = track.current
    const card = el?.children[n]
    if (card)
      el.scrollTo({
        left: card.offsetLeft - el.firstElementChild.offsetLeft,
        behavior: 'smooth',
      })
  }

  return (
    <>
      <div
        ref={track}
        className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ overscrollBehaviorX: 'contain' }}
      >
        {items}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="flex gap-2" aria-hidden>
          {items.map((_, i) => (
            <span
              key={i}
              className={`h-2 rounded-full transition-all duration-500 ease-out-expo ${i === at ? 'w-6 bg-ink' : 'w-2 bg-ink/25'}`}
            />
          ))}
        </div>
        <div className="flex gap-3">
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => go(at + d)}
              disabled={d < 0 ? at === 0 : at === items.length - 1}
              aria-label={`${d < 0 ? 'Anterior' : 'Siguiente'} ${label}`.trim()}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-ink/10 text-ink transition-opacity disabled:opacity-35"
            >
              <Chevron dir={d} />
            </button>
          ))}
        </div>
      </div>
    </>
  )
}

export default function Venues() {
  const desktop = useIsDesktop()
  const [envy, ...rest] = venues.items
  const section = useRef(null)
  // Salida: al irse por arriba, la sección se desenfoca, se aleja y se desvanece; la siguiente llega enfocándose
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ['end end', 'end start'],
  })
  const blurMax = desktop ? 14 : 8
  const leave = {
    filter: useTransform(scrollYProgress, (v) => `blur(${(Math.max(0, (v - 0.1) / 0.9) * blurMax).toFixed(2)}px)`),
    opacity: useTransform(scrollYProgress, [0.2, 1], [1, 0]),
    scale: useTransform(scrollYProgress, [0, 1], [1, 0.94]),
  }

  return (
    <section id="lugares" ref={section} className="relative z-20 bg-bone px-6 pb-24 pt-24 text-ink md:px-10 lg:pb-36 lg:pt-36">
      <motion.div className="origin-top will-change-[filter,transform,opacity]" style={leave}>
        <motion.header
          className="mx-auto mb-12 max-w-3xl text-center lg:mb-20"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: 1, ease: EASE }}
        >
          <p className="text-sm font-semibold text-sage-deep lg:text-base">{venues.eyebrow}</p>
          <h2 className="mt-3 text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.045em] lg:text-[clamp(3.5rem,6vw,5.5rem)]">
            {venues.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-[1.5] text-ink/65 lg:text-xl">{venues.text}</p>
        </motion.header>

        {desktop ? (
          <div className="grid h-[min(88vh,52rem)] grid-cols-[1.15fr_1fr] grid-rows-2 gap-5 xl:gap-6">
            <Card v={envy} i={0} desktop big className="row-span-2" />
            {rest.map((v, i) => (
              <Card key={v.name} v={v} i={i + 1} desktop />
            ))}
          </div>
        ) : (
          <Carousel label="lugar">
            {venues.items.map((v, i) => (
              <Card key={v.name} v={v} i={i} desktop={false} className="aspect-[4/5] w-[84%] shrink-0 snap-start" />
            ))}
          </Carousel>
        )}
      </motion.div>
    </section>
  )
}
