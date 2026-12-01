/* Secciones propias de Eventos y Gimnasio. Mismo sistema visual del sitio (colores, tipografías,
   bordes redondeados, animaciones al entrar), pero con composiciones nuevas. */
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { Band, Heading } from './blocks'
import { Chevron, EASE, FadeUp, INOUT, Img, Lines, Mask, Rich, Roll, SiteLink, clamp01, ez, pad, seg } from './ui'

const line = (dark) => (dark ? 'border-bone/20' : 'border-ink/20')
const soft = (dark) => (dark ? 'text-bone/60' : 'text-ink/60')

/* Botón principal (terracota con halo) y secundario (borde) */
function Buttons({ ctas, dark = false, ready = true, delay = 0.5 }) {
  const [primary, ...others] = ctas
  return (
    <motion.div
      className="flex flex-wrap gap-3"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 14 }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {primary && (
        <SiteLink
          href={primary.href}
          className="group inline-flex items-center gap-4 rounded-full bg-terracotta py-2 pl-6 pr-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-bone transition-[background-color,transform] duration-300 motion-safe:animate-halo hover:scale-[1.02] hover:bg-terracotta-dark md:text-[12px]"
        >
          <Roll>{primary.label}</Roll>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-bone text-terracotta transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
            <Chevron dir={1} />
          </span>
        </SiteLink>
      )}
      {others.map((c) => (
        <SiteLink
          key={c.label}
          href={c.href}
          className={`group inline-flex items-center gap-4 rounded-full border py-2 pl-6 pr-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors md:text-[12px] ${
            dark ? 'border-bone/40 hover:bg-bone hover:text-ink' : 'border-ink/30 hover:bg-ink hover:text-bone'
          }`}
        >
          <Roll>{c.label}</Roll>
          <span className="flex h-9 w-9 rotate-90 items-center justify-center rounded-full border border-current/30">
            <Chevron dir={1} />
          </span>
        </SiteLink>
      ))}
    </motion.div>
  )
}

/* Rombo pequeño, el mismo adorno de los separadores del sitio */
const Diamond = ({ className = '' }) => <span aria-hidden className={`inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-current ${className}`} />

/* ── Textos animados (Gimnasio) ── */

/* Etiqueta con una línea que se dibuja y el texto que aparece detrás */
function Eyebrow({ children, dark = true, className = '' }) {
  return (
    <span className={`flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] lg:text-xs ${dark ? 'text-bone/70' : 'text-ink/70'} ${className}`}>
      <motion.span
        aria-hidden
        className={`h-px w-8 origin-left ${dark ? 'bg-sage' : 'bg-sage-deep'}`}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.8, ease: EASE }}
      />
      <motion.span
        initial={{ opacity: 0, x: -8 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.25 }}
      >
        {children}
      </motion.span>
    </span>
  )
}

/* Título que sube línea por línea al entrar en pantalla; la última palabra lleva un subrayado
   salvia que se dibuja después */
function RevealTitle({ lines, className = '', mark = true }) {
  return (
    <h2 className={className}>
      {lines.map((ln, i) => {
        const last = mark && i === lines.length - 1
        const words = ln.split(' ')
        const tail = last ? words.pop() : null
        return (
          <Mask key={i}>
            <motion.span
              className="block will-change-transform"
              initial={{ y: '110%', rotate: 2 }}
              whileInView={{ y: '0%', rotate: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 1.1, ease: EASE, delay: i * 0.12 }}
            >
              {last ? (
                <>
                  {words.join(' ')}{' '}
                  <span className="relative inline-block">
                    {tail}
                    <motion.span
                      aria-hidden
                      className="absolute inset-x-0 bottom-[0.08em] -z-10 h-[0.28em] origin-left bg-terracotta/45"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, margin: '-10% 0px' }}
                      transition={{ duration: 0.9, ease: EASE, delay: 0.6 + i * 0.12 }}
                    />
                  </span>
                </>
              ) : (
                ln
              )}
            </motion.span>
          </Mask>
        )
      })}
    </h2>
  )
}

/* Encabezado oscuro animado: etiqueta + título a la izquierda, nota a la derecha */
function GymHeading({ eyebrow, title, note, className = '' }) {
  return (
    <div className={`flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between ${className}`}>
      <div className="isolate">
        <Eyebrow>{eyebrow}</Eyebrow>
        <RevealTitle lines={title} className="mt-5 text-[clamp(2.1rem,9.5vw,4rem)] leading-[0.98] lg:text-[5.4vw]" />
      </div>
      {note && (
        <FadeUp as="p" delay={0.3} className="max-w-xs text-sm leading-[1.5] text-bone/70 lg:text-base">
          {note}
        </FadeUp>
      )}
    </div>
  )
}

/* Frase grande cuyas palabras se encienden una a una con el scroll (como en Real Eatery) */
export function GymManifesto({ id, eyebrow, text }) {
  const words = text.split(' ')
  return (
    <section id={id} className="relative z-20 bg-ink px-6 py-24 text-bone md:px-10 lg:py-36">
      <Eyebrow>{eyebrow}</Eyebrow>
      <p className="mt-8 max-w-[22ch] font-display text-[clamp(2.2rem,9vw,3.5rem)] leading-[1.06] lg:max-w-[24ch] lg:text-[5vw] lg:leading-[1.02]">
        {words.map((w, i) => (
          <motion.span
            key={i}
            className="inline-block pr-[0.25em]"
            initial={{ opacity: 0.15, y: 12, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-25% 0px' }}
            transition={{ duration: 0.7, ease: EASE, delay: i * 0.06 }}
          >
            {w.startsWith('*') ? <em className="not-italic text-sage">{w.replace(/\*/g, '')}</em> : w}
          </motion.span>
        ))}
      </p>
    </section>
  )
}

/* ═══════════════════════════ EVENTOS ═══════════════════════════ */

/* Portada editorial: título, texto, botones y cifras a la izquierda.
   De fondo, un carrusel de fotos que cambia solo: en PC ocupa la mitad derecha y se desvanece
   hacia el texto; en celular va arriba y se desvanece hacia abajo. Abajo a la derecha,
   el nombre de la foto y una barra por foto que avanza con el tiempo (se puede tocar). */
const SLIDE_MS = 5500
/* Al bajar: la portada queda fija al fondo (como en Habitaciones), las fotos se acercan, el texto
   sube y se desvanece, y la sección siguiente entra por encima con nubes. */
function useHeroScroll() {
  const { scrollY } = useScroll()
  const p = useTransform(scrollY, (y) => clamp01(y / (window.innerHeight * 0.9)))
  return {
    bgScale: useTransform(p, [0, 1], [1, 1.12]),
    contentY: useTransform(p, (v) => -80 * seg(v, 0, 0.3, ez.p2i)),
    contentOpacity: useTransform(p, (v) => 1 - seg(v, 0, 0.3, ez.p2i)),
  }
}

export function EventsHero({ ready, eyebrow, title, text, ctas, images, stats }) {
  const { bgScale, contentY, contentOpacity } = useHeroScroll()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!ready) return
    const id = setTimeout(() => setI((n) => (n + 1) % images.length), SLIDE_MS)
    return () => clearTimeout(id)
  }, [i, ready, images.length])
  return (
    <section className="sticky top-0 z-0 h-svh w-full overflow-hidden bg-bone text-ink lg:flex lg:items-center">
      {/* Carrusel de fondo */}
      <motion.div
        aria-hidden
        style={{ scale: bgScale }}
        className="absolute inset-x-0 top-0 h-[50svh] origin-top overflow-hidden lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[64%] lg:origin-right"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={images[i].src}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
          >
            <motion.div
              className="h-full w-full"
              initial={{ scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: SLIDE_MS / 1000 + 1.4, ease: 'linear' }}
            >
              <Img src={images[i].src} alt="" eager={i === 0} sizes="(min-width: 1024px) 64vw, 100vw" className="h-full w-full" />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        {/* Desvanecido hacia el crema: hacia abajo en celular, hacia la izquierda en PC */}
        <div className="absolute inset-0 bg-gradient-to-b from-bone/10 via-bone/25 to-bone lg:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-bone via-bone/40 to-transparent lg:block" />
        <div className="absolute inset-0 hidden bg-gradient-to-t from-bone/60 via-transparent to-transparent lg:block" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative w-full px-6 pb-10 pt-[calc(50svh-5.5rem)] md:px-10 lg:pb-16 lg:pt-[calc(var(--nav-h)+2.5rem)]"
      >
        <div className="max-w-xl lg:max-w-[46rem] [&_h1_span]:whitespace-nowrap">
          <motion.p
            className="flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-ink/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: ready ? 1 : 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span aria-hidden className="h-px w-8 bg-sage-deep" />
            {eyebrow}
          </motion.p>
          <Lines
            as="h1"
            lines={title}
            show={ready}
            delay={0.1}
            className="mt-5 font-display text-[clamp(2.8rem,12vw,5rem)] leading-[0.95] text-sage-deep lg:mt-6 lg:text-[min(7.2vw,15svh)]"
          />
          <motion.p
            className="mt-5 max-w-md text-[15px] leading-[1.6] text-ink/85 lg:mt-6 lg:text-lg"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 14 }}
            transition={{ duration: 1, ease: EASE, delay: 0.4 }}
          >
            <Rich text={text} />
          </motion.p>
          <div className="mt-8">
            <Buttons ctas={ctas} ready={ready} />
          </div>
          <motion.dl
            className="mt-12 hidden max-w-lg grid-cols-3 border-t border-ink/20 pt-5 md:grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: ready ? 1 : 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="text-[clamp(1.8rem,7vw,2.6rem)] font-medium leading-none tracking-[-0.05em]">{s.value}</dd>
                <dt className="mt-2 text-[10px] uppercase tracking-[0.18em] text-ink/60">{s.label}</dt>
              </div>
            ))}
          </motion.dl>
        </div>
      </motion.div>

      {/* Nombre de la foto + barras de avance */}
      <motion.div
        className="absolute right-6 top-[calc(var(--nav-h)+1rem)] z-10 flex flex-col items-end gap-3 md:right-10 lg:bottom-10 lg:top-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ duration: 1, delay: 0.9 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={images[i].alt}
            className="rounded-full bg-bone/80 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-ink backdrop-blur-sm"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4 }}
          >
            {images[i].alt}
          </motion.span>
        </AnimatePresence>
        <div className="flex gap-1.5">
          {images.map((im, k) => (
            <button
              key={im.src}
              type="button"
              onClick={() => setI(k)}
              aria-label={`Ver foto ${k + 1}: ${im.alt}`}
              className="h-6 w-10 cursor-pointer py-2.5 md:w-14"
            >
              <span className="block h-full w-full overflow-hidden rounded-full bg-ink/20">
                <motion.span
                  key={k === i ? `on-${i}` : `off-${k}`}
                  className="block h-full origin-left bg-ink"
                  initial={{ scaleX: k < i ? 1 : 0 }}
                  animate={{ scaleX: k === i && ready ? 1 : k < i ? 1 : 0 }}
                  transition={{ duration: k === i ? SLIDE_MS / 1000 : 0.3, ease: 'linear' }}
                />
              </span>
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

/* Espacios: lista a la izquierda (o pestañas en celular) y, al lado, la foto del espacio
   elegido con su descripción y capacidades por tipo de montaje. */
export function SpaceSwitcher({ id, eyebrow, title, layouts, items }) {
  const [active, setActive] = useState(0)
  const s = items[active]
  return (
    <Band id={id} className="px-6 py-24 md:px-10 lg:py-36">
      <Heading eyebrow={`${eyebrow} (${pad(items.length)})`} title={title} className="mb-10 lg:mb-16" />
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
        {/* Lista de espacios */}
        <ul className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-ink/20 lg:px-0">
          {items.map((it, i) => (
            <li key={it.name} className="shrink-0 lg:border-b lg:border-ink/20">
              <button
                type="button"
                onClick={() => setActive(i)}
                onMouseEnter={() => window.matchMedia('(hover: hover)').matches && setActive(i)}
                aria-pressed={active === i}
                className={`group flex w-full cursor-pointer items-center gap-4 rounded-full border px-5 py-2.5 text-left transition-colors lg:rounded-none lg:border-0 lg:px-0 lg:py-6 ${
                  active === i ? 'border-ink bg-ink text-bone lg:bg-transparent lg:text-ink' : 'border-ink/25 lg:text-ink/45 lg:hover:text-ink'
                }`}
              >
                <span className="hidden text-[10px] tabular-nums tracking-[0.16em] lg:block">{pad(i + 1)}</span>
                <span className="text-sm font-medium tracking-[-0.02em] lg:font-display lg:text-[clamp(1.8rem,2.8vw,3rem)] lg:font-normal lg:leading-none">{it.name}</span>
                <span className="ml-auto hidden text-[10px] uppercase tracking-[0.18em] lg:block">{it.floor}</span>
                <motion.span
                  aria-hidden
                  className="hidden h-2 w-2 rotate-45 bg-terracotta lg:block"
                  initial={false}
                  animate={{ scale: active === i ? 1 : 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                />
              </button>
            </li>
          ))}
        </ul>

        {/* Espacio elegido */}
        <div className="lg:col-span-7 lg:col-start-6">
          <div className="relative h-[46svh] overflow-hidden rounded-[28px] bg-ink md:rounded-[36px] lg:h-[58svh]">
            <AnimatePresence initial={false}>
              <motion.div
                key={s.name}
                className="absolute inset-0"
                initial={{ clipPath: 'inset(0% 0% 0% 100%)' }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                exit={{ opacity: 0.6 }}
                transition={{ duration: 0.9, ease: INOUT }}
              >
                <motion.div className="h-full w-full" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.4, ease: EASE }}>
                  <Img src={s.image} alt={s.name} sizes="(min-width: 1024px) 58vw, 100vw" className="h-full w-full" />
                </motion.div>
              </motion.div>
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 flex gap-2 md:bottom-7 md:left-7">
              {[s.floor, s.size].map((t) => (
                <span key={t} className="rounded-full border border-bone/40 bg-black/20 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-bone backdrop-blur-sm">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="mt-6 grid gap-6 md:grid-cols-[1fr_auto] md:items-end md:gap-10"
            >
              <p className="max-w-md text-[15px] leading-[1.6] text-ink/85 lg:text-lg">
                <Rich text={s.text} />
              </p>
              {/* Capacidad por montaje (solo los montajes que aplican) */}
              <dl className="flex gap-6 md:gap-8">
                {layouts.map((l, k) =>
                  s.capacity[k] ? (
                    <div key={l}>
                      <dt className="text-[10px] uppercase tracking-[0.18em] text-ink/55">{l}</dt>
                      <dd className="mt-1.5 text-[clamp(1.6rem,5vw,2.4rem)] font-medium leading-none tracking-[-0.05em] tabular-nums">{s.capacity[k]}</dd>
                    </div>
                  ) : null,
                )}
              </dl>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Band>
  )
}

/* Línea de tiempo de una noche de evento, sobre una tarjeta oliva */
export function Timeline({ id, eyebrow, title, items }) {
  return (
    <section id={id} className="relative z-20 bg-bone px-3 md:px-5 lg:px-8">
      <div className="rounded-[28px] bg-olive px-6 py-20 text-bone md:rounded-[36px] md:px-10 lg:py-28">
        <span className="label tracking-[0.24em] text-bone/80 lg:text-xs">{eyebrow}</span>
        <FadeUp as="h2" className="mt-5 text-[clamp(2.1rem,9.5vw,4rem)] leading-[0.98] lg:text-[5vw]">
          {title[0]}
          <br />
          {title[1]}
        </FadeUp>
        <ol className="relative mt-14 grid gap-10 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {/* Línea que une los puntos */}
          <motion.span
            aria-hidden
            className="absolute left-[5px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-bone/30 lg:left-0 lg:top-[5px] lg:h-px lg:w-full lg:origin-left"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 1.6, ease: INOUT }}
          />
          {items.map((it, i) => (
            <FadeUp as="li" key={it.time} delay={0.2 + i * 0.15} className="relative pl-8 lg:pl-0 lg:pt-10">
              <span aria-hidden className="absolute left-0 top-1 h-[11px] w-[11px] rotate-45 bg-bone lg:top-0" />
              <span className="font-display text-[clamp(2.4rem,10vw,3.6rem)] leading-none text-bone lg:text-[3.6vw]">{it.time}</span>
              <h3 className="mt-4 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-bone">{it.title}</h3>
              <p className="mt-3 max-w-xs text-[15px] leading-[1.55] text-bone/85">
                <Rich text={it.text} />
              </p>
            </FadeUp>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* Tres paquetes como punto de partida; el del medio, destacado en oscuro */
export function Packages({ id, eyebrow, title, note, items, href = '#cotizar' }) {
  return (
    <Band id={id} className="px-6 py-24 md:px-10 lg:py-36">
      <Heading eyebrow={eyebrow} title={title} className="mb-10 lg:mb-16">
        <FadeUp as="p" className="max-w-xs text-sm leading-[1.5] text-ink/70 lg:text-base">
          {note}
        </FadeUp>
      </Heading>
      <div className="grid gap-3 md:gap-5 lg:grid-cols-3">
        {items.map((p, i) => (
          <FadeUp
            key={p.name}
            delay={i * 0.08}
            className={`flex flex-col justify-between rounded-[28px] p-6 md:rounded-[36px] md:p-8 lg:min-h-[34rem] lg:p-10 ${
              p.featured ? 'bg-ink text-bone' : 'border border-ink/20 bg-bone text-ink'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.18em]">
                <span className={p.featured ? 'text-bone/70' : 'text-ink/60'}>{pad(i + 1)}</span>
                {p.featured && <span className="rounded-full bg-terracotta px-3 py-1.5 text-bone">El más pedido</span>}
              </div>
              <h3 className="mt-10 font-display text-[clamp(2rem,8vw,3rem)] leading-[1] lg:text-[2.8vw]">{p.name}</h3>
              <p className={`mt-3 text-[11px] uppercase tracking-[0.18em] ${p.featured ? 'text-sage' : 'text-sage-deep'}`}>{p.for}</p>
              <ul className="mt-8">
                {p.items.map((t) => (
                  <li key={t} className={`flex items-center gap-3 border-t py-3 text-[15px] ${p.featured ? 'border-bone/15' : 'border-ink/15'}`}>
                    <Diamond className={p.featured ? 'text-terracotta' : 'text-sage-deep'} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <SiteLink
              href={href}
              className={`group mt-10 inline-flex items-center justify-between rounded-full py-2 pl-6 pr-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                p.featured ? 'bg-terracotta text-bone hover:bg-terracotta-dark' : 'border border-ink/30 hover:bg-ink hover:text-bone'
              }`}
            >
              <Roll>Cotizar este paquete</Roll>
              <span className={`flex h-9 w-9 items-center justify-center rounded-full ${p.featured ? 'bg-bone text-terracotta' : 'border border-current/30'}`}>
                <Chevron dir={1} />
              </span>
            </SiteLink>
          </FadeUp>
        ))}
      </div>
    </Band>
  )
}

/* Preguntas frecuentes que se despliegan */
export function Faq({ id, eyebrow, title, items, dark = false }) {
  const [open, setOpen] = useState(0)
  return (
    <Band dark={dark} id={id} className="px-6 pb-24 md:px-10 lg:pb-36">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-4">
          <span className="label tracking-[0.24em] lg:text-xs">{eyebrow}</span>
          <FadeUp as="h2" className={`mt-5 text-[clamp(2rem,8.5vw,3.25rem)] leading-[1] lg:text-[3.6vw] ${dark ? '' : 'text-sage-deep'}`}>
            {title[0]}
            <br />
            {title[1]}
          </FadeUp>
        </div>
        <ul className={`border-t lg:col-span-7 lg:col-start-6 ${line(dark)}`}>
          {items.map((it, i) => (
            <li key={it.q} className={`border-b ${line(dark)}`}>
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left lg:py-6"
              >
                <span className="text-base font-medium tracking-[-0.02em] lg:text-xl">{it.q}</span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-lg transition-all duration-500 ease-out-expo ${
                    dark ? 'border-bone/30' : 'border-ink/30'
                  } ${open === i ? (dark ? 'rotate-45 bg-bone text-ink' : 'rotate-45 bg-ink text-bone') : ''}`}
                >
                  +
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    className="overflow-hidden"
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.6, ease: INOUT }}
                  >
                    <p className={`max-w-xl pb-6 text-[15px] leading-[1.6] lg:text-lg ${dark ? 'text-bone/80' : 'text-ink/80'}`}>
                      <Rich text={it.a} />
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>
      </div>
    </Band>
  )
}

/* ═══════════════════════════ GIMNASIO ═══════════════════════════ */

/* Portada del gimnasio: foto a pantalla completa fija al fondo (como en Habitaciones).
   Arriba, la etiqueta. Abajo, "Gimnasio." grande con la frase y los
   botones; a la derecha, una tarjeta con las clases de hoy (sale del horario de la semana). */
export function GymHero({ ready, eyebrow, title, text, image, ctas, days = [] }) {
  const { bgScale, contentY, contentOpacity } = useHeroScroll()
  const [today, setToday] = useState(null)
  useEffect(() => {
    const wd = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'America/Bogota' }).format(new Date())
    const k = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(wd)
    if (k >= 0 && days[k]) setToday(days[k])
  }, [days])
  const fade = (delay) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: ready ? 1 : 0, y: ready ? 0 : 14 },
    transition: { duration: 1, ease: EASE, delay },
  })
  return (
    <section className="sticky top-0 z-0 h-svh w-full select-none overflow-hidden bg-black text-bone">
      <motion.div className="pointer-events-none absolute inset-0" style={{ scale: bgScale }}>
        <motion.div className="h-full w-full" initial={{ scale: 1.2 }} animate={{ scale: ready ? 1 : 1.2 }} transition={{ duration: 2.2, ease: EASE }}>
          <Img src={image.src} alt={image.alt} dark eager className="h-full w-full" />
        </motion.div>
        <div className="absolute inset-0 bg-ink/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-black/40" />
      </motion.div>

      <motion.div className="absolute inset-0 z-10 flex flex-col justify-between px-6 pb-8 pt-[calc(var(--nav-h)+1.25rem)] md:px-10 lg:pb-12" style={{ y: contentY, opacity: contentOpacity }}>
        {/* Arriba: etiqueta */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <motion.p className="text-[10px] uppercase tracking-[0.24em] text-bone/80 md:text-[11px]" {...fade(0.2)}>
            {eyebrow}
          </motion.p>
        </div>

        {/* Abajo: título, frase y botones · clases de hoy */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="min-w-0">
            {/* Letra por letra */}
            <h1 aria-label={title} className="flex font-display text-[clamp(3.6rem,17vw,6rem)] leading-[0.9] lg:text-[min(11vw,22svh)]">
              {[...`${title}.`].map((ch, k) => (
                <Mask key={k} className="inline-block">
                  <motion.span
                    aria-hidden
                    className="inline-block will-change-transform"
                    initial={{ y: '110%' }}
                    animate={{ y: ready ? '0%' : '110%' }}
                    transition={{ duration: 1, ease: EASE, delay: 0.15 + k * 0.045 }}
                  >
                    {ch}
                  </motion.span>
                </Mask>
              ))}
            </h1>
            <motion.p className="mt-5 max-w-md text-base leading-[1.5] text-bone/85 lg:text-lg" {...fade(0.45)}>
              <Rich text={text} />
            </motion.p>
            <div className="mt-7">
              <Buttons ctas={ctas} dark ready={ready} delay={0.6} />
            </div>
          </div>

          {today && (
            <motion.div
              className="hidden w-full shrink-0 rounded-[24px] border border-bone/20 bg-black/30 p-5 backdrop-blur-md sm:block lg:w-[22rem] lg:p-6"
              {...fade(0.8)}
            >
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-bone/70">
                <span>Clases de hoy</span>
                <span>{today.day}</span>
              </div>
              <ul className="mt-3">
                {today.classes.map(([time, name, dur]) => (
                  <li key={time + name} className="flex items-baseline justify-between gap-4 border-t border-bone/15 py-3">
                    <span className="font-display text-2xl leading-none">{time}</span>
                    <span className="flex-1 text-base font-medium tracking-[-0.02em]">{name}</span>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-bone/60">{dur}</span>
                  </li>
                ))}
              </ul>
              <SiteLink href="#clases" className="group mt-2 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-bone/80 hover:text-bone">
                <Roll>Ver toda la semana</Roll>
                <span className="rotate-90">
                  <Chevron dir={1} />
                </span>
              </SiteLink>
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  )
}

/* Horario de clases: pestañas por día (abre en el día de hoy) y la lista de clases con su intensidad */
const LEVEL = { Suave: 1, Media: 2, Alta: 3 }
export function ClassSchedule({ id, eyebrow, title, note, days }) {
  const [day, setDay] = useState(0)
  useEffect(() => {
    // Lunes = 0 … Domingo = 6, en hora de Medellín
    const wd = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'America/Bogota' }).format(new Date())
    const i = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(wd)
    if (i >= 0) setDay(i)
  }, [])
  const d = days[day]
  return (
    <Band dark id={id} className="px-6 py-24 md:px-10 lg:py-36">
      <GymHeading eyebrow={eyebrow} title={title} note={note} className="mb-10 lg:mb-14" />
      <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 md:mx-0 md:px-0" role="tablist">
        {days.map((x, i) => (
          <button
            key={x.day}
            type="button"
            role="tab"
            aria-selected={day === i}
            onClick={() => setDay(i)}
            className={`shrink-0 cursor-pointer rounded-full border px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] transition-colors ${
              day === i ? 'border-bone bg-bone text-ink' : 'border-bone/25 text-bone/80 hover:border-bone'
            }`}
          >
            {x.day}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.ul
          key={d.day}
          className="mt-8 border-t border-bone/20"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          {d.classes.map(([time, name, dur, level], r) => (
            <motion.li
              key={time + name}
              className="grid grid-cols-12 items-center gap-x-4 border-b border-bone/20 py-6 lg:py-8"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.1 + r * 0.1 }}
            >
              <span className="col-span-3 font-display text-[clamp(1.6rem,6vw,2.6rem)] leading-none lg:col-span-2">{time}</span>
              <span className="col-span-9 text-[clamp(1.4rem,5.5vw,2.2rem)] font-medium leading-[1.05] tracking-[-0.04em] lg:col-span-5">{name}</span>
              <span className="col-span-6 col-start-4 mt-2 text-[11px] uppercase tracking-[0.18em] text-bone/60 lg:col-span-2 lg:col-start-auto lg:mt-0">{dur}</span>
              <span className="col-span-3 mt-2 flex items-center justify-end gap-3 lg:col-span-3 lg:mt-0">
                <span className="hidden text-[11px] uppercase tracking-[0.18em] text-bone/60 sm:inline">{level}</span>
                <span className="flex items-end gap-1" aria-label={`Intensidad ${level}`}>
                  {[1, 2, 3].map((b) => (
                    <motion.span
                      key={b}
                      className={`w-1.5 origin-bottom rounded-full ${b <= LEVEL[level] ? 'bg-terracotta' : 'bg-bone/20'}`}
                      style={{ height: 6 + b * 5 }}
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, ease: EASE, delay: 0.4 + r * 0.1 + b * 0.08 }}
                    />
                  ))}
                </span>
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </Band>
  )
}

/* Ritual de recuperación: pasos unidos por una línea, con la foto al lado */
export function Ritual({ id, eyebrow, title, steps, image }) {
  return (
    <section id={id} className="relative z-20 bg-ink px-3 pb-3 md:px-5 md:pb-5 lg:px-8 lg:pb-8">
      <div className="grid overflow-hidden rounded-[28px] bg-bone text-ink md:rounded-[36px] lg:grid-cols-12">
        <div className="px-6 py-16 md:px-10 lg:col-span-7 lg:py-24">
          <Eyebrow dark={false}>{eyebrow}</Eyebrow>
          <div className="isolate">
            <RevealTitle lines={title} className="mt-5 text-[clamp(2.1rem,9vw,3.75rem)] leading-[1] text-sage-deep lg:text-[4.2vw]" />
          </div>
          <ol className="relative mt-12 lg:mt-16">
            <motion.span
              aria-hidden
              className="absolute left-[21px] top-2 h-[calc(100%-2rem)] w-px origin-top bg-ink/20"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 1.4, ease: INOUT }}
            />
            {steps.map((s, i) => (
              <FadeUp as="li" key={s.title} delay={0.15 + i * 0.12} className="relative flex gap-6 pb-8 last:pb-0">
                <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/25 bg-bone text-[11px] tabular-nums">
                  {pad(i + 1)}
                </span>
                <div className="flex flex-1 items-baseline justify-between gap-6 border-b border-ink/15 pb-6">
                  <div>
                    <h3 className="font-display text-[clamp(1.6rem,6vw,2.2rem)] leading-none">{s.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.5] text-ink/75">{s.text}</p>
                  </div>
                  <span className="shrink-0 text-[11px] uppercase tracking-[0.18em] text-ink/55">{s.time}</span>
                </div>
              </FadeUp>
            ))}
          </ol>
        </div>
        <div className="relative h-[46svh] lg:col-span-5 lg:h-auto">
          <Img src={image.src} alt={image.alt} sizes="(min-width: 1024px) 42vw, 100vw" className="h-full w-full" />
        </div>
      </div>
    </section>
  )
}

/* Formas de acceso: tres tarjetas; la destacada en color salvia */
export function AccessCards({ id, eyebrow, title, items, href = '#reservar' }) {
  return (
    <Band dark id={id} className="px-6 py-24 md:px-10 lg:py-36">
      <GymHeading eyebrow={eyebrow} title={title} className="mb-10 lg:mb-16" />
      <div className="grid gap-3 md:gap-5 lg:grid-cols-3">
        {items.map((c, i) => (
          <FadeUp
            key={c.name}
            delay={i * 0.08}
            className={`flex flex-col justify-between rounded-[28px] p-6 md:rounded-[36px] md:p-8 lg:min-h-[28rem] lg:p-10 ${
              c.featured ? 'bg-sage text-ink' : 'border border-bone/20 text-bone'
            }`}
          >
            <div>
              <span className={`text-[11px] uppercase tracking-[0.18em] ${c.featured ? 'text-ink/70' : 'text-bone/60'}`}>{c.value}</span>
              <h3 className="mt-6 font-display text-[clamp(2rem,8vw,2.8rem)] leading-[1]">{c.name}</h3>
              <p className={`mt-4 max-w-xs text-[15px] leading-[1.55] ${c.featured ? 'text-ink/80' : 'text-bone/80'}`}>{c.text}</p>
              <ul className="mt-8">
                {c.items.map((t) => (
                  <li key={t} className={`flex items-center gap-3 border-t py-3 text-[15px] ${c.featured ? 'border-ink/15' : 'border-bone/15'}`}>
                    <Diamond className={c.featured ? 'text-ink' : 'text-terracotta'} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <SiteLink
              href={href}
              className={`group mt-10 inline-flex items-center justify-between rounded-full border py-2 pl-6 pr-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                c.featured ? 'border-ink/30 hover:bg-ink hover:text-bone' : 'border-bone/30 hover:bg-bone hover:text-ink'
              }`}
            >
              <Roll>Reservar</Roll>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-current/30">
                <Chevron dir={1} />
              </span>
            </SiteLink>
          </FadeUp>
        ))}
      </div>
    </Band>
  )
}
