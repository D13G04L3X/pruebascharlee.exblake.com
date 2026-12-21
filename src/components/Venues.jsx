import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { venues } from '../content'
import { Chevron, EASE, Img, SiteLink, pad, useIsDesktop } from './ui'
import { DragRail } from './DragCarousel'

/* Envy Rooftop, Real Eatery y Gimnasio, estilo Apple:
   fondo claro, titular centrado y tarjetas grandes de esquinas redondeadas
   con el texto arriba sobre la foto y un botón redondo abajo.
   - Escritorio: mosaico (bento). Envy grande a la izquierda, Eatery y Gimnasio a la derecha.
     Al pasar el cursor, la foto se acerca un poco y, si hay video, se reproduce.
   - Celular y tablet: el carrusel de "Otras habitaciones" (se arrastra, con barra de progreso y flechas).
   Al llegar, las tarjetas suben y crecen apenas (transform y opacidad: no se traba). */

const inView = { once: true, margin: '-10% 0px' }

/* Horario (gimnasio) sobre la foto, abajo, sobre una sombra para que se lea en cualquier foto.
   Según el ancho de la tarjeta (container query): angosta → lista (días a la izquierda, hora a la derecha);
   ancha → tres columnas separadas por líneas finas. */
function Hours({ hours, className = '' }) {
  return (
    <>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/65 via-black/25 to-transparent" />
      <div className={`pointer-events-none absolute bottom-0 left-0 @container ${className}`}>
        <dl className="grid max-w-[17rem] gap-y-1.5 text-white @[26rem]:max-w-none @[26rem]:grid-cols-3 @[26rem]:gap-x-4">
          {hours.map((h) => (
            <div
              key={h.days}
              className="flex items-baseline justify-between gap-4 @[26rem]:flex-col @[26rem]:items-start @[26rem]:justify-end @[26rem]:gap-0 @[26rem]:border-l @[26rem]:border-white/30 @[26rem]:pl-3 @[26rem]:first:border-l-0 @[26rem]:first:pl-0"
            >
              <dt className="text-[10px] uppercase leading-[1.3] tracking-[0.12em] text-white/70">{h.days}</dt>
              <dd className="whitespace-nowrap text-sm font-semibold tabular-nums @[26rem]:mt-1 lg:text-[15px]">{h.time}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  )
}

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
            sizes={desktop ? (big ? '50vw' : '45vw') : '(min-width: 768px) 52vw, 78vw'}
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

        {v.hours && <Hours hours={v.hours} className="right-20 p-6 lg:right-24 lg:p-9" />}

        <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-ink shadow-sm backdrop-blur-md transition-transform duration-500 ease-out-expo group-hover:scale-110 lg:bottom-7 lg:right-7 lg:h-11 lg:w-11">
          <Chevron dir={1} />
        </span>
      </SiteLink>
    </motion.div>
  )
}

/* Celular y tablet: el mismo carrusel de "Otras habitaciones" (se arrastra, con flechas y barra de progreso).
   Cada tarjeta: foto con su número y, debajo, nombre y detalle. */
function VenueSlide({ v, i, total, slide, cap, wasDragged }) {
  return (
    <SiteLink
      href={v.href}
      draggable={false}
      onClick={(e) => wasDragged.current && e.preventDefault()}
      className={`group flex h-full shrink-0 select-none flex-col ${slide}`}
    >
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-[24px] bg-ink md:rounded-[32px]">
        <Img src={v.image} alt={v.alt} sizes="(min-width: 768px) 46vw, 78vw" className="pointer-events-none h-full w-full" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/25" />
        {v.hours && <Hours hours={v.hours} className="right-0 p-5 md:p-7" />}
        <span className="pointer-events-none absolute right-0 top-0 p-5 text-[11px] uppercase tabular-nums tracking-[0.18em] text-white md:p-7">
          {pad(i + 1)} <span className="opacity-50">/ {pad(total)}</span>
        </span>
      </div>
      <div className={`${cap} shrink-0 pt-4`}>
        <div className="flex items-center justify-between gap-4">
          <h3 className="truncate text-[clamp(1.4rem,6vw,2.25rem)] font-medium leading-[1.05] tracking-[-0.05em]">{v.name}</h3>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/25 transition-all duration-500 ease-out-expo group-hover:border-ink group-hover:bg-ink group-hover:text-bone">
            <Chevron dir={1} />
          </span>
        </div>
        <p className="mt-1 line-clamp-2 text-sm leading-[1.3] tracking-[-0.01em] text-ink/60">{v.detail}</p>
      </div>
    </SiteLink>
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
          <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: 1, ease: EASE }}
        >
          <DragRail label="lugar">
            {({ slide, cap, wasDragged }) =>
              venues.items.map((v, i) => (
                <VenueSlide key={v.name} v={v} i={i} total={venues.items.length} slide={slide} cap={cap} wasDragged={wasDragged} />
              ))
            }
          </DragRail>
        </motion.div>
        )}
      </motion.div>
    </section>
  )
}
