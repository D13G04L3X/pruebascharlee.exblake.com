import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { experiences } from '../content'
import BookBar from '../components/BookBar'
import Footer from '../components/Footer'
import { Chevron, EASE, FadeUp, Img, Rich, Roll, SiteLink, Veil, clamp01, ez, pad, seg } from '../components/ui'

/* Experiencias tiene su propia arquitectura:
   1. Portada índice: las tres experiencias en fila abajo; la foto de fondo cambia sola
      (o al pasar el cursor por cada una) y cada fila lleva a su capítulo.
   2. Un capítulo por experiencia, cada uno con su color (crema, noche y salvia):
      foto grande con una segunda foto encima, textos, lo que incluye en etiquetas
      y una "boleta" de tarifa con selector de duración.
   Igual que el resto del sitio: header transparente sobre la portada, barra de reserva
   flotante y footer. */

const ROTATE_MS = 5500

const BTN =
  'group inline-flex items-center justify-between gap-3 rounded-full bg-terracotta py-1.5 pl-5 pr-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-bone transition-[background-color,transform] duration-300 motion-safe:animate-halo hover:scale-[1.02] hover:bg-terracotta-dark md:py-2 md:pl-6 md:pr-2 md:text-[12px]'

const lowest = (options) => options.reduce((a, o) => (parseInt(o.price.replace(/\./g, ''), 10) < parseInt(a.price.replace(/\./g, ''), 10) ? o : a)).price

/* ───────────── 1 · Portada índice ───────────── */
function ExpHero({ ready, eyebrow, title, text, items }) {
  const [active, setActive] = useState(0)
  const [hold, setHold] = useState(false)
  const { scrollY } = useScroll()
  const p = useTransform(scrollY, (y) => clamp01(y / (window.innerHeight * 0.9)))
  // Mismo desvanecido que las otras portadas: el contenido sube y se apaga, la foto se acerca
  const scale = useTransform(p, [0, 1], [1, 1.12])
  const contentY = useTransform(p, (v) => -80 * seg(v, 0, 0.3, ez.p2i))
  const fadeOut = useTransform(p, (v) => 1 - seg(v, 0, 0.3, ez.p2i))

  // Pasa sola a la siguiente; se detiene mientras el cursor está sobre el índice
  useEffect(() => {
    if (hold || !ready) return
    const t = setTimeout(() => setActive((a) => (a + 1) % items.length), ROTATE_MS)
    return () => clearTimeout(t)
  }, [active, hold, ready, items.length])

  const fade = (delay) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: ready ? 1 : 0, y: ready ? 0 : 16 },
    transition: { duration: 1.1, ease: EASE, delay },
  })

  return (
    <section className="sticky top-0 z-0 h-svh w-full select-none overflow-hidden bg-black text-bone">
      <motion.div className="pointer-events-none absolute inset-0" style={{ scale }}>
        <motion.div className="absolute inset-0" initial={{ scale: 1.2 }} animate={{ scale: ready ? 1 : 1.2 }} transition={{ duration: 2.2, ease: EASE }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={active}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.1, ease: 'easeInOut' }, scale: { duration: 6, ease: EASE } }}
          >
            <Img src={items[active].image} alt={items[active].alt} dark eager className="h-full w-full" />
          </motion.div>
        </AnimatePresence>
        </motion.div>
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
      </motion.div>

      <motion.div
        className="absolute inset-x-0 bottom-0 top-(--nav-h) z-10 flex flex-col justify-end gap-10 px-6 pb-6 md:px-10 md:pb-10 lg:gap-14"
        style={{ y: contentY, opacity: fadeOut }}
      >
        <div>
          <motion.p className="text-[10px] uppercase tracking-[0.3em] text-bone/75 md:text-[11px]" {...fade(0.15)}>
            {eyebrow}
          </motion.p>
          <h1 className="mt-4 overflow-hidden pb-2">
            <motion.span
              className="block text-[clamp(3.2rem,15vw,10rem)] leading-[0.9]"
              initial={{ y: '105%' }}
              animate={{ y: ready ? '0%' : '105%' }}
              transition={{ duration: 1.3, ease: EASE, delay: 0.1 }}
            >
              {title}
            </motion.span>
          </h1>
          <motion.p className="mt-4 max-w-md text-sm leading-[1.6] text-bone/85 md:text-base" {...fade(0.4)}>
            {text}
          </motion.p>
        </div>

        {/* Índice: cada fila cambia la foto y lleva a su capítulo */}
        <motion.ol
          className="grid gap-x-8 lg:grid-cols-3"
          onMouseEnter={() => setHold(true)}
          onMouseLeave={() => setHold(false)}
          {...fade(0.55)}
        >
          {items.map((it, i) => {
            const on = i === active
            return (
              <li key={it.id}>
                <SiteLink
                  href={`#${it.id}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group block py-3 outline-offset-4 lg:py-0"
                >
                  {/* Línea de progreso: se llena mientras esa foto está de fondo */}
                  <span className="relative block h-px w-full overflow-hidden bg-bone/25">
                    {on && (
                      <motion.span
                        key={`${active}-${hold}`}
                        className="absolute inset-y-0 left-0 bg-bone"
                        initial={{ width: hold ? '100%' : '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: hold ? 0 : ROTATE_MS / 1000, ease: 'linear' }}
                      />
                    )}
                  </span>
                  <span className="mt-3 flex items-baseline justify-between gap-4 lg:mt-5">
                    <span className="flex items-baseline gap-3 lg:gap-4">
                      <span className={`text-[10px] tabular-nums tracking-[0.16em] transition-colors ${on ? 'text-bone' : 'text-bone/50'}`}>{pad(i + 1)}</span>
                      <span
                        className={`font-display text-[clamp(1.5rem,6.5vw,2rem)] leading-none transition-[color,transform] duration-500 ease-out-expo lg:text-[2.4vw] ${
                          on ? 'translate-x-1 text-bone' : 'text-bone/55 group-hover:text-bone'
                        }`}
                      >
                        {it.name}
                      </span>
                    </span>
                    <span className={`text-right text-[10px] uppercase tracking-[0.16em] transition-colors ${on ? 'text-bone' : 'text-bone/50'}`}>
                      Desde $ {lowest(it.options)}
                    </span>
                  </span>
                  <span className={`mt-2 hidden pl-[1.9rem] text-[11px] uppercase tracking-[0.18em] transition-colors lg:block lg:pl-[2.3rem] ${on ? 'text-bone/80' : 'text-bone/40'}`}>
                    {it.kicker}
                  </span>
                </SiteLink>
              </li>
            )
          })}
        </motion.ol>
      </motion.div>
    </section>
  )
}

/* ───────────── 2 · Capítulos ───────────── */
// Cada capítulo con su color; `ring` es el marco de la foto pequeña (del color del fondo)
const THEMES = [
  {
    section: 'bg-bone text-ink',
    muted: 'text-ink/70',
    soft: 'text-ink/55',
    rule: 'bg-ink/30',
    chip: 'border-ink/20 bg-white/50',
    ring: 'ring-bone',
    ticket: 'bg-white/70 ring-1 ring-ink/10 shadow-[0_24px_60px_-30px_rgba(69,70,60,0.45)]',
    dash: 'border-ink/20',
    track: 'bg-ink/8',
    knob: 'bg-ink',
    on: 'text-bone',
    off: 'text-ink/60 hover:text-ink',
    badge: 'bg-sage-deep text-bone',
  },
  {
    section: 'bg-ink text-bone',
    muted: 'text-bone/75',
    soft: 'text-bone/55',
    rule: 'bg-bone/35',
    chip: 'border-bone/20 bg-bone/5',
    ring: 'ring-ink',
    ticket: 'bg-bone/[0.06] ring-1 ring-bone/15 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)]',
    dash: 'border-bone/20',
    track: 'bg-bone/10',
    knob: 'bg-bone',
    on: 'text-ink',
    off: 'text-bone/60 hover:text-bone',
    badge: 'bg-sage text-ink',
  },
  {
    section: 'bg-sage-deep text-bone',
    muted: 'text-bone/85',
    soft: 'text-bone/65',
    rule: 'bg-bone/40',
    chip: 'border-bone/25 bg-bone/10',
    ring: 'ring-sage-deep',
    ticket: 'bg-ink/25 ring-1 ring-bone/20 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.5)]',
    dash: 'border-bone/25',
    track: 'bg-bone/12',
    knob: 'bg-bone',
    on: 'text-ink',
    off: 'text-bone/70 hover:text-bone',
    badge: 'bg-bone text-ink',
  },
]

/* Fotos: una grande con leve parallax y otra más pequeña encima, en la esquina */
function Photos({ item, i, total, flip, t }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bigY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const smallY = useTransform(scrollYProgress, [0, 1], [40, -40])

  return (
    <div ref={ref} className={`relative pb-12 md:pb-16 ${flip ? 'pl-10 md:pl-16' : 'pr-10 md:pr-16'}`}>
      <FadeUp className="relative h-[calc(var(--ah)*62)] overflow-hidden rounded-[26px] md:h-[calc(var(--ah)*70)] lg:h-[calc(var(--ah)*80)] lg:rounded-[34px]">
        <motion.div className="absolute -inset-y-[8%] inset-x-0" style={{ y: bigY }}>
          <Img src={item.image} alt={item.alt} sizes="(min-width: 1024px) 46vw, 90vw" className="h-full w-full" />
        </motion.div>
        <span className="absolute left-4 top-4 rounded-full bg-black/30 px-3 py-1.5 text-[10px] tabular-nums tracking-[0.2em] text-bone backdrop-blur-md md:left-5 md:top-5">
          {pad(i + 1)} / {pad(total)}
        </span>
      </FadeUp>
      <motion.div
        className={`absolute bottom-0 aspect-[3/4] w-[38%] overflow-hidden rounded-[18px] ring-[6px] md:w-[34%] md:rounded-[24px] md:ring-8 ${t.ring} ${flip ? 'left-0' : 'right-0'}`}
        style={{ y: smallY }}
      >
        <Img src={item.inset} alt="" sizes="(min-width: 1024px) 16vw, 36vw" className="h-full w-full" />
      </motion.div>
    </div>
  )
}

/* Boleta de tarifa: selector de duración (si hay varias) y precio que cambia con animación */
function Ticket({ options, cta, t, name }) {
  const [sel, setSel] = useState(0)
  const opt = options[sel]
  const many = options.length > 1

  return (
    <FadeUp delay={0.15} className={`mt-10 rounded-[24px] p-5 md:p-6 ${t.ticket}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className={`text-[10px] uppercase tracking-[0.22em] ${t.soft}`}>Tarifa</span>
        {many && (
          <div role="radiogroup" aria-label={`Duración de ${name}`} className={`relative flex rounded-full p-1 ${t.track}`}>
            {options.map((o, k) => (
              <button
                key={o.label}
                type="button"
                role="radio"
                aria-checked={k === sel}
                onClick={() => setSel(k)}
                className={`relative cursor-pointer rounded-full px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-300 ${
                  k === sel ? t.on : t.off
                }`}
              >
                {k === sel && <motion.span layoutId={`knob-${name}`} className={`absolute inset-0 rounded-full ${t.knob}`} transition={{ duration: 0.45, ease: EASE }} />}
                <span className="relative">{o.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 flex items-end gap-3" aria-live="polite">
        <span className="pb-1 font-display text-2xl leading-none md:text-3xl">$</span>
        <span className="relative block h-[1em] overflow-hidden font-display text-[clamp(2.6rem,11vw,3.6rem)] leading-none tabular-nums lg:text-[3.4vw]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={opt.price}
              className="block"
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              {opt.price}
            </motion.span>
          </AnimatePresence>
        </span>
        {opt.label && <span className={`pb-1.5 text-[11px] uppercase tracking-[0.16em] ${t.soft}`}>· {opt.label}</span>}
      </div>

      <div className={`mt-5 border-t border-dashed pt-5 ${t.dash}`}>
        <SiteLink href={cta.href} className={BTN}>
          <Roll>{cta.label}</Roll>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-bone text-terracotta transition-transform duration-500 ease-out-expo group-hover:translate-x-1 md:h-9 md:w-9">
            <Chevron dir={1} />
          </span>
        </SiteLink>
      </div>
    </FadeUp>
  )
}

/* El primer capítulo sube sobre la portada con nubes y velo crema (igual que las otras páginas) */
function RiseVeil({ children }) {
  const { scrollY } = useScroll()
  const t = useTransform(scrollY, (y) => 1.56 * clamp01(y / (window.innerHeight * 0.9)))
  const opacity = useTransform(t, (v) => seg(v, 0.8, 0.5))
  const y = useTransform(t, (v) => 48 * (1 - seg(v, 0.8, 0.6, ez.p3o)))
  return (
    <>
      <Veil t={t} color="var(--color-bone)" />
      <motion.div style={{ opacity, y }} className="relative z-40">
        {children}
      </motion.div>
    </>
  )
}

function Chapter({ item, i, total, cta, last }) {
  const t = THEMES[i % THEMES.length]
  const flip = i % 2 === 1 // las fotos van a la derecha en los capítulos pares
  const Wrap = i === 0 ? RiseVeil : 'div'

  return (
    <section id={item.id} className={`relative z-20 px-6 pt-20 md:px-10 lg:pt-28 ${last ? 'pb-12 lg:pb-16' : 'pb-20 lg:pb-28'} ${t.section}`}>
      <Wrap>
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className={`lg:col-span-6 ${flip ? 'lg:col-start-7 lg:row-start-1' : ''}`}>
          <Photos item={item} i={i} total={total} flip={flip} t={t} />
        </div>

        <div className={`lg:col-span-5 ${flip ? 'lg:col-start-1 lg:row-start-1' : 'lg:col-start-8'}`}>
          <FadeUp as="p" className={`text-[10px] uppercase tracking-[0.26em] ${t.soft}`}>
            Experiencia {pad(i + 1)} · {item.kicker}
          </FadeUp>
          <FadeUp as="h2" delay={0.05} className="mt-4">
            {/* pb en em: deja sitio a las letras que bajan (p, q) sin importar el tamaño */}
            <span className="block pb-[0.22em] text-[clamp(3.2rem,14vw,5.5rem)] leading-[0.9] lg:text-[6vw]">{item.name}</span>
            <span className="mt-1 block font-sans text-[11px] font-medium uppercase tracking-[0.55em] md:text-xs">Experience</span>
          </FadeUp>
          <FadeUp as="p" delay={0.1} className="mt-7 max-w-md text-[13px] font-medium uppercase leading-[1.6] tracking-[0.08em] md:text-sm">
            {item.sub}
          </FadeUp>
          <span className={`mt-6 block h-px w-16 ${t.rule}`} />

          {item.text.map((p) => (
            <FadeUp as="p" key={p.slice(0, 20)} delay={0.1} className={`mt-6 max-w-lg text-sm leading-[1.75] md:text-base ${t.muted}`}>
              <Rich text={p} />
            </FadeUp>
          ))}

          {item.includes && (
            <FadeUp delay={0.12} className="mt-7">
              <p className={`text-[10px] uppercase tracking-[0.22em] ${t.soft}`}>{item.includesLabel}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {item.includes.map((x) => (
                  <li key={x} className={`rounded-full border px-3.5 py-1.5 text-xs leading-none ${t.chip}`}>
                    {x}
                  </li>
                ))}
              </ul>
            </FadeUp>
          )}

          {item.note && (
            <FadeUp delay={0.12} className="mt-5">
              <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] ${t.badge}`}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M12 2l2.9 6.9L22 9.6l-5.4 4.8L18.2 22 12 18.3 5.8 22l1.6-7.6L2 9.6l7.1-.7z" />
                </svg>
                {item.note}
              </span>
            </FadeUp>
          )}

          <Ticket options={item.options} cta={cta} t={t} name={item.name} />
        </div>
      </div>
      </Wrap>
    </section>
  )
}

export default function Experiences({ ready }) {
  const { hero, items, cta, bookBar } = experiences

  return (
    <main id="top" className="overflow-x-clip">
      <ExpHero ready={ready} {...hero} items={items} />
      {items.map((item, i) => (
        <Chapter key={item.id} item={item} i={i} total={items.length} cta={cta} last={i === items.length - 1} />
      ))}
      <Footer dark bg="bg-sage-deep" />
      <BookBar {...bookBar} />
    </main>
  )
}
