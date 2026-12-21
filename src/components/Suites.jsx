import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { cards, rooms, suitesIntro } from '../content'
import { Chevron, Cloud, INOUT, Img, Piece, Roll, SiteLink, WASH_MASK, ez, lerp, pad, seg, useIsDesktop } from './ui'

/* Transición: nubes blancas cubren la sección anterior y aparece el titular centrado. */
function Transition() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.1'] })
  const t = useTransform(scrollYProgress, (v) => v * 1.56)
  const cloudA = {
    y: useTransform(t, (v) => `${lerp(20, -20, seg(v, 0, 0.5))}%`),
    opacity: useTransform(t, (v) => seg(v, 0, 0.5)),
  }
  const cloudB = {
    y: useTransform(t, (v) => `${lerp(10, -30, seg(v, 0, 0.3))}%`),
    opacity: useTransform(t, (v) => seg(v, 0, 0.3)),
  }
  const wash = useTransform(t, (v) => seg(v, 0.5, 0.3))
  const copyOpacity = useTransform(t, (v) => seg(v, 0.85, 0.55, ez.p3o))
  const copyY = useTransform(t, (v) => 36 * (1 - seg(v, 0.85, 0.55, ez.p3o)))

  return (
    <section ref={ref} className="relative z-30 h-[80vh] w-full bg-white text-ink lg:h-[160vh]">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[-40vh] z-[35] bg-white"
        style={{ opacity: wash, WebkitMaskImage: WASH_MASK, maskImage: WASH_MASK }}
      />
      <div aria-hidden className="pointer-events-none absolute left-0 top-[-42vh] z-30 h-[112vh] w-full md:top-[-52vh]">
        <Cloud color="#ffffff" style={cloudA} className="top-[25%] lg:top-0" />
        <Cloud color="#ffffff" style={cloudB} className="top-[20%] lg:top-[8%]" />
      </div>
      <div className="sticky top-(--nav-h) z-40 flex h-[calc(100svh-var(--nav-h))] w-full items-center justify-center px-6">
        <motion.div className="flex flex-col items-center text-center" style={{ opacity: copyOpacity, y: copyY }}>
          <p className="label mb-4 tracking-[0.24em] lg:mb-5 lg:text-xs">{suitesIntro.eyebrow}</p>
          <h2 className="display text-[clamp(1.6rem,6.2vw,6rem)]">
            {suitesIntro.title[0]}
            <br />
            {suitesIntro.title[1]}
          </h2>
        </motion.div>
      </div>
    </section>
  )
}

// Posiciones (en %) de cada foto según su papel
const thumb = { borderRadius: 18 }
const PRESET = {
  desktop: {
    hero: { left: 0, top: 0, width: 100, height: 100, borderRadius: 0, opacity: 1 },
    main: { left: 27, top: 3.4, width: 45, height: 93.2, borderRadius: 28, opacity: 1 },
    prev: { left: 16.6, top: 3.4, width: 8.6, height: 18, ...thumb, opacity: 1 },
    next: { left: 74, top: 78.6, width: 8.6, height: 18, ...thumb, opacity: 1 },
    out: { left: 16.6, top: 3.4, width: 8.6, height: 18, ...thumb, opacity: 0 },
    wait: { left: 74, top: 78.6, width: 8.6, height: 18, ...thumb, opacity: 0 },
  },
  mobile: {
    hero: { left: 0, top: 0, width: 100, height: 100, borderRadius: 0, opacity: 1 },
    // Celular: foto arriba, texto al medio y una fila abajo: [miniatura] ‹ 01 / 05 › [miniatura]
    main: { left: 4, top: 2.5, width: 92, height: 46, borderRadius: 28, opacity: 1 },
    prev: { left: 4, top: 88.5, width: 15, height: 8.5, borderRadius: 14, opacity: 1 },
    next: { left: 81, top: 88.5, width: 15, height: 8.5, borderRadius: 14, opacity: 1 },
    out: { left: 4, top: 88.5, width: 15, height: 8.5, borderRadius: 14, opacity: 0 },
    wait: { left: 81, top: 88.5, width: 15, height: 8.5, borderRadius: 14, opacity: 0 },
  },
}
// Distancia circular: después de la última vuelve la primera (y al revés)
const offset = (i, cur, n) => {
  let d = (((i - cur) % n) + n) % n
  if (d > n / 2) d -= n
  return d
}
const roleOf = (i, cur, n, phase) => {
  if (phase <= 0) return i === 0 ? 'hero' : 'wait'
  const d = offset(i, cur, n)
  return d === 0 ? 'main' : d === -1 ? 'prev' : d === 1 ? 'next' : d < 0 ? 'out' : 'wait'
}
const toStyle = (p) => ({
  left: `${p.left}%`,
  top: `${p.top}%`,
  width: `${p.width}%`,
  height: `${p.height}%`,
  borderRadius: p.borderRadius,
  opacity: p.opacity,
})

// Recorrido fijado (vh): se abre la portada, entra la primera habitación y queda una pausa
// para recorrerlas con clic antes de seguir bajando.
const OPEN = 100 // la portada termina de abrirse
const ROOMS_AT = 190 // entra la primera habitación
const STAY = 130 // pausa para navegar con clic
const SCROLL_LEN = ROOMS_AT + STAY

function Arrow({ dir, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-ink/25 lg:h-12 lg:w-12 transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-bone"
    >
      <Chevron dir={dir} />
    </button>
  )
}

/* La primera foto se abre a pantalla completa con el scroll y entra la primera habitación.
   Desde ahí las habitaciones se cambian con clic (flechas, miniaturas, nombres o teclado),
   con la misma transición: la nueva pasa a tarjeta central y la anterior y la siguiente quedan
   como miniaturas. Clic en la foto grande: entra a la habitación. */
function Rooms() {
  const pin = useRef(null)
  const desktop = useIsDesktop()
  const navigate = useNavigate()
  const n = rooms.length
  const [phase, setPhase] = useState(-1) // -1 oculto · 0 portada · 1 habitaciones
  const phaseRef = useRef(-1)
  const [cur, setCur] = useState(0)
  const [fromCover, setFromCover] = useState(true) // primera entrada desde la portada (la miniatura llega después)

  const { scrollYProgress } = useScroll({ target: pin, offset: ['start start', 'end end'] })
  const vh = useTransform(scrollYProgress, (v) => v * SCROLL_LEN)

  useMotionValueEvent(vh, 'change', (v) => {
    const next = v >= ROOMS_AT - 30 ? 1 : v >= 90 ? 0 : -1
    if (next === phaseRef.current) return
    phaseRef.current = next
    setPhase(next)
    if (next < 1) {
      setCur(0) // al volver a la portada, se empieza otra vez por la primera
      setFromCover(true)
    }
  })

  const go = (d) => {
    setFromCover(false)
    setCur((c) => (c + d + n) % n)
  }
  const pick = (i) => {
    setFromCover(false)
    setCur(i)
  }

  // Flechas del teclado mientras se ven las habitaciones
  useEffect(() => {
    if (phase < 1) return
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea, select')) return
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [phase])

  const clip = useTransform(vh, (v) => {
    const k = 1 - seg(v, 0, OPEN, ez.p2io)
    const [y, x] = desktop ? [24, 32] : [30, 8]
    return `inset(${y * k}% ${x * k}% ${y * k}% ${x * k}% round ${28 * k}px)`
  })
  const openScale = useTransform(vh, (v) => lerp(1.3, 1, seg(v, 0, OPEN, ez.p2io)))
  const bg = useTransform(vh, [60, 100], ['#ffffff', '#f7f6e9'])

  const preset = desktop ? PRESET.desktop : PRESET.mobile
  const heroState = phase < 0 ? -1 : phase === 0 ? 0 : 1
  const room = rooms[cur]

  return (
    <section id="suites" ref={pin} data-hide-bookbar className="relative z-30 w-full bg-bone text-ink" style={{ height: `${SCROLL_LEN + 100}vh` }}>
      <motion.div className="sticky top-(--nav-h) h-[calc(100svh-var(--nav-h))] w-full overflow-hidden" style={{ backgroundColor: bg }}>
        {rooms.map((r, i) => {
          const role = roleOf(i, cur, n, phase)
          const front = role === 'hero' || role === 'main'
          const thumbClick = role === 'prev' ? () => go(-1) : role === 'next' ? () => go(1) : null
          const mainClick = role === 'main' ? () => navigate(`/habitaciones/${r.slug}`) : null
          const onClick = thumbClick || mainClick
          return (
            <motion.div
              key={r.slug}
              className={`group absolute overflow-hidden ${onClick ? 'cursor-pointer' : 'pointer-events-none'}`}
              style={{ zIndex: front ? 3 : role === 'prev' || role === 'next' ? 2 : 1, ...(i === 0 ? { clipPath: clip } : null) }}
              initial={false}
              animate={toStyle(preset[role])}
              transition={{ duration: 0.9, ease: INOUT, delay: fromCover && phase === 1 && role === 'next' ? 0.6 : 0 }}
              onClick={onClick || undefined}
              role={onClick ? 'button' : undefined}
              tabIndex={onClick ? 0 : -1}
              onKeyDown={onClick ? (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onClick()) : undefined}
              aria-label={
                role === 'prev' ? `Anterior: ${r.name}` : role === 'next' ? `Siguiente: ${r.name}` : role === 'main' ? `${cards.cta}: ${r.name}` : undefined
              }
              aria-hidden={onClick ? undefined : true}
            >
              <motion.div className="h-full w-full" style={i === 0 ? { scale: openScale } : undefined}>
                <motion.div
                  className="h-full w-full will-change-transform"
                  initial={false}
                  animate={{ scale: front ? 1 : 1.2 }}
                  transition={{ duration: 0.9, ease: INOUT }}
                >
                  <Img
                    src={r.images[0].src}
                    alt={r.images[0].alt}
                    eager={i === 0}
                    sizes={desktop ? '50vw' : '100vw'}
                    className="h-full w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                  />
                </motion.div>
              </motion.div>
              {/* En las miniaturas: flecha al pasar el cursor, para que se note que se puede hacer clic */}
              {thumbClick && (
                <span className="absolute inset-0 flex items-center justify-center bg-black/0 text-white opacity-0 transition-all duration-300 group-hover:bg-black/30 group-hover:opacity-100">
                  <Chevron dir={role === 'prev' ? -1 : 1} />
                </span>
              )}
            </motion.div>
          )
        })}

        {/* Portada */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col gap-4 p-6 text-white md:p-8 lg:gap-5 lg:p-12">
          <Piece state={heroState} as="p" className="label">
            {cards.eyebrow}
          </Piece>
          <h2 className="text-[clamp(2.4rem,10.5vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.05em] lg:text-[6.4vw]">
            {cards.title.map((line, i) => (
              <Piece key={line} state={heroState} delay={0.09 * (i + 1)}>
                {line}
              </Piece>
            ))}
          </h2>
        </div>

        {/* Texto de cada habitación: número, nombre, frase, ficha en 4 columnas, comodidades y botón */}
        <div className="absolute bottom-[14%] left-[6%] right-[6%] top-[51%] lg:bottom-[20%] lg:left-[74%] lg:right-[3%] lg:top-[10%]">
          {rooms.map((r, i) => {
            const d = offset(i, cur, n)
            const state = phase < 1 ? -1 : d === 0 ? 0 : d < 0 ? 1 : -1
            const base = fromCover ? 0.55 : 0.35
            return (
              <div
                key={r.slug}
                aria-hidden={state !== 0}
                className={`absolute inset-0 flex flex-col justify-center ${state === 0 ? '' : 'pointer-events-none'}`}
              >
                <Piece state={state} delay={base} as="p" className="label tracking-[0.24em] lg:text-xs">
                  {cards.caption} {pad(i + 1)}
                </Piece>
                <h3 className="mt-2 text-[clamp(2.1rem,8.5vw,3.25rem)] font-medium leading-[0.98] tracking-[-0.05em] lg:mt-3 lg:text-[3.6vw]">
                  <Piece state={state} delay={base + 0.06}>
                    {r.name}
                  </Piece>
                </h3>
                <Piece
                  state={state}
                  delay={base + 0.12}
                  as="p"
                  className="mt-2 hidden max-w-[24rem] text-sm leading-[1.45] tracking-[-0.01em] text-ink/80 sm:block lg:mt-4 lg:text-base"
                >
                  {r.statement}
                </Piece>
                <Piece state={state} delay={base + 0.18} as="div" className="mt-3 lg:mt-6">
                  <dl className="grid grid-cols-[repeat(4,auto)] justify-between divide-x divide-ink/15 border-y border-ink/15 py-2.5 lg:py-3.5">
                    {r.specs.map((s, k) => (
                      <div key={s.label} className={`min-w-0 ${k === 0 ? 'pr-3' : k === 3 ? 'pl-3' : 'px-3'}`}>
                        <dt className="whitespace-nowrap text-[9px] uppercase tracking-[0.1em] text-ink/55 lg:text-[10px]">{s.label}</dt>
                        <dd className="mt-1 whitespace-nowrap text-base font-medium leading-none tracking-[-0.03em] lg:mt-1.5 lg:text-xl">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                </Piece>
                {r.meta.length > 4 && (
                  <Piece state={state} delay={base + 0.22} as="div" className="mt-3 hidden lg:block">
                    <ul className="flex flex-wrap gap-1.5">
                      {r.meta.slice(4).map((m) => (
                        <li key={m} className="rounded-full border border-ink/15 px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] text-ink/75">
                          {m}
                        </li>
                      ))}
                    </ul>
                  </Piece>
                )}
                <Piece state={state} delay={base + 0.26} as="div" className="mt-4 lg:mt-7">
                  <SiteLink
                    href={`/habitaciones/${r.slug}`}
                    tabIndex={state === 0 ? undefined : -1}
                    className="group inline-flex items-center gap-3 rounded-full bg-ink py-1.5 pl-5 pr-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-bone transition-colors duration-300 hover:bg-sage-deep lg:py-2 lg:pl-6 lg:pr-2 lg:text-xs"
                  >
                    <Roll>{cards.cta}</Roll>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-bone text-ink transition-transform duration-500 ease-out-expo group-hover:translate-x-1 lg:h-9 lg:w-9">
                      <Chevron dir={1} />
                    </span>
                  </SiteLink>
                </Piece>
              </div>
            )
          })}
        </div>

        {/* Navegación: flechas y contador; en escritorio, además, la lista de todas las habitaciones */}
        <motion.div
          className="absolute inset-x-0 bottom-[3%] z-20 flex h-[8.5%] items-center justify-center lg:h-auto lg:inset-x-auto lg:bottom-[3.4%] lg:left-[2.6%] lg:block lg:w-[clamp(13rem,20vw,17rem)]"
          initial={false}
          animate={{ opacity: phase === 1 ? 1 : 0, y: phase === 1 ? 0 : 12 }}
          transition={{ duration: 0.6, ease: INOUT, delay: phase === 1 && fromCover ? 0.6 : 0 }}
          style={{ pointerEvents: phase === 1 ? 'auto' : 'none' }}
          inert={phase !== 1}
        >
          {/* Lista: número, nombre y tamaño; la activa en tinta con una línea que crece */}
          <ul className="mb-5 hidden border-b border-ink/15 lg:block">
            {rooms.map((r, i) => {
              const on = i === cur
              return (
                <li key={r.slug} className="border-t border-ink/15">
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-current={on ? 'true' : undefined}
                    className={`group flex w-full cursor-pointer items-center gap-3 py-2.5 text-left transition-opacity duration-300 ${on ? 'opacity-100' : 'opacity-50 hover:opacity-90'}`}
                  >
                    <span className="w-5 text-[10px] tabular-nums tracking-[0.12em]">{pad(i + 1)}</span>
                    <span className={`h-px bg-current transition-all duration-500 ease-out-expo ${on ? 'w-5' : 'w-0 group-hover:w-2.5'}`} />
                    <span className="flex-1 truncate text-[15px] font-medium tracking-[-0.02em] xl:text-base">{r.name}</span>
                    <span className="text-[10px] uppercase tracking-[0.12em] text-ink/60">{r.specs[0].value}</span>
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-4 lg:justify-between">
            <Arrow dir={-1} onClick={() => go(-1)} label="Habitación anterior" />
            <span className="flex min-w-[4.5rem] items-center justify-center gap-1.5 text-sm tabular-nums tracking-[0.12em] lg:text-base">
              <span className="block h-[1.4em] overflow-hidden font-medium leading-[1.4em]">
                <motion.span
                  className="flex flex-col"
                  initial={false}
                  animate={{ y: `${-(100 / n) * cur}%` }}
                  transition={{ duration: 0.6, ease: INOUT }}
                >
                  {rooms.map((_, i) => (
                    <span key={i} className="block h-[1.4em] leading-[1.4em]">
                      {pad(i + 1)}
                    </span>
                  ))}
                </motion.span>
              </span>
              <span className="opacity-45">/ {pad(n)}</span>
            </span>
            <Arrow dir={1} onClick={() => go(1)} label="Habitación siguiente" />
          </div>

          <SiteLink href={cards.link.href} className="group mt-5 hidden items-center gap-2 text-[11px] uppercase tracking-[0.16em] opacity-60 transition-opacity hover:opacity-100 lg:inline-flex">
            <Roll className="border-b border-current">{cards.link.label}</Roll>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </SiteLink>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default function Suites() {
  return (
    <>
      <Transition />
      <Rooms />
    </>
  )
}
