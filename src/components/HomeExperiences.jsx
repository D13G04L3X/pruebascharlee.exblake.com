import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { experiences, homeExperiences } from '../content'
import { Chevron, EASE, Img, SiteLink, ez, lerp, useIsDesktop } from './ui'
import { Carousel } from './Venues'

/* Experiencias en el inicio (Acqua, Romantic, Spice).
   Entrada en escritorio: las tres tarjetas llegan apiladas en el centro, abiertas en abanico
   como una mano de cartas, y al bajar se reparten hasta quedar en fila (ligado al scroll).
   El titular aparece palabra por palabra.
   En celular: carrusel deslizable; cada tarjeta entra girando apenas.
   Todo es transform u opacidad. */

const inView = { once: true, margin: '-10% 0px' }

function Card({ x, className = '', sizes }) {
  const price = x.options?.[0]?.price
  return (
    <SiteLink
      href={`/experiencias#${x.id}`}
      className={`group relative block overflow-hidden rounded-[28px] bg-stone shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] outline-none [transform:translateZ(0)] focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4 focus-visible:ring-offset-bone ${className}`}
    >
      <div className="absolute inset-0">
        <Img
          src={x.image}
          alt={x.alt}
          sizes={sizes}
          className="h-full w-full transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.05]"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/60" />

      <div className="absolute inset-x-0 top-0 p-6 lg:p-8">
        <p className="text-xs font-semibold text-white/75 lg:text-sm">{x.kicker}</p>
        <p className="mt-1.5 text-[2rem] font-semibold leading-[1.02] tracking-[-0.04em] text-white lg:text-[clamp(2rem,2.8vw,2.9rem)]">
          {x.name}
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 lg:p-8">
        {price && (
          <p className="text-white">
            <span className="block text-[11px] font-semibold text-white/70">Desde</span>
            <span className="text-lg font-semibold tracking-[-0.02em] lg:text-xl">${price}</span>
          </p>
        )}
        <span className="ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-ink backdrop-blur-md transition-transform duration-500 ease-out-expo group-hover:scale-110 lg:h-11 lg:w-11">
          <Chevron dir={1} />
        </span>
      </div>
    </SiteLink>
  )
}

/* Escritorio: abanico que se reparte en fila con el scroll */
function Fan({ items }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const k = useTransform(scrollYProgress, (v) => ez.p3io(Math.min(1, v / 0.9)))
  const mid = (items.length - 1) / 2

  return (
    <div ref={ref} className="grid grid-cols-3 gap-5 xl:gap-6">
      {items.map((x, i) => (
        <FanCard key={x.id} x={x} c={i - mid} k={k} />
      ))}
    </div>
  )
}

function FanCard({ x, c, k }) {
  // c: -1 izquierda, 0 centro, 1 derecha
  const style = {
    x: useTransform(k, (t) => `${lerp(-c * 104, 0, t)}%`),
    y: useTransform(k, (t) => lerp(Math.abs(c) * 40 + 60, 0, t)),
    rotate: useTransform(k, (t) => lerp(c * 7, 0, t)),
    scale: useTransform(k, (t) => lerp(0.86, 1, t)),
    zIndex: c === 0 ? 2 : 1,
  }
  return (
    <motion.div className="relative will-change-transform" style={style}>
      <Card x={x} sizes="32vw" className="aspect-[3/4] w-full" />
    </motion.div>
  )
}

export default function HomeExperiences() {
  const desktop = useIsDesktop()
  const items = experiences.items
  const words = homeExperiences.title.split(' ')

  return (
    <section id="experiencias" className="relative z-20 overflow-x-clip bg-bone px-6 pb-24 pt-24 text-ink md:px-10 lg:pb-36 lg:pt-36">
      <header className="mb-12 flex flex-col gap-6 lg:mb-20 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
        <div className="max-w-3xl">
          <motion.p
            className="text-sm font-semibold text-sage-deep lg:text-base"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: 0.9, ease: EASE }}
          >
            {homeExperiences.eyebrow}
          </motion.p>
          <h2 className="mt-3 text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.045em] lg:text-[clamp(3.5rem,5.6vw,5.5rem)]">
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%', rotate: 4 }}
                  whileInView={{ y: '0%', rotate: 0 }}
                  viewport={inView}
                  transition={{ duration: 1, ease: EASE, delay: 0.05 + i * 0.06 }}
                >
                  {w}
                </motion.span>
                {i < words.length - 1 && ' '}
              </span>
            ))}
          </h2>
        </div>
        <motion.div
          className="flex max-w-sm flex-col items-start gap-5"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
        >
          <p className="text-base leading-[1.5] text-ink/65 lg:text-lg">{homeExperiences.text}</p>
          <SiteLink
            href={homeExperiences.link.href}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-ink lg:text-base"
          >
            {homeExperiences.link.label}
            <span className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
              <Chevron dir={1} />
            </span>
          </SiteLink>
        </motion.div>
      </header>

      {desktop ? (
        <Fan items={items} />
      ) : (
        <Carousel label="experiencia">
          {items.map((x, i) => (
            <motion.div
              key={x.id}
              className="w-[80%] shrink-0 snap-start"
              initial={{ opacity: 0, x: 60, rotate: 5 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: EASE, delay: i * 0.08 }}
            >
              <Card x={x} sizes="80vw" className="aspect-[4/5] w-full" />
            </motion.div>
          ))}
        </Carousel>
      )}
    </section>
  )
}
