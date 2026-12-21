import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { envy } from '../content'
import BookBar from '../components/BookBar'
import Footer from '../components/Footer'
import { Heading, HoverList, Pill } from '../components/blocks'
import { Chevron, EASE, FadeUp, Img, Roll, SiteLink, Veil, clamp01, ez, pad, seg, useHeroVideo } from '../components/ui'

/* Envy Rooftop tiene su propia arquitectura (toda la página en modo noche):
   1. Portada centrada con el logo de Envy Rooftop (manual de marca).
   2. Presentación con los contactos como líneas grandes.
   3. Dos espacios en tarjetas desfasadas.
   4. La barra (lista con foto que sigue al cursor).
   Igual que el resto del sitio: video de portada, header transparente arriba, barra de reserva
   flotante, foto ampliada y footer. */

const BTN_PRIMARY =
  'group inline-flex items-center justify-between gap-3 rounded-full bg-terracotta py-1.5 pl-5 pr-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-bone transition-[background-color,transform] duration-300 motion-safe:animate-halo hover:scale-[1.02] hover:bg-terracotta-dark md:py-2 md:pl-6 md:pr-2 md:text-[12px]'
const BTN_GHOST =
  'group inline-flex items-center justify-between gap-3 rounded-full border border-bone/40 bg-white/5 py-1.5 pl-5 pr-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-bone backdrop-blur-md transition-colors hover:border-bone hover:bg-bone hover:text-ink md:py-2 md:pl-6 md:pr-2 md:text-[12px]'

/* ───────────── 1 · Portada: logo centrado ───────────── */
function EnvyHero({ ready, image, video, eyebrow, title, sub, ctas }) {
  const clip = useHeroVideo(video, ready)
  const player = useRef(null)
  const [paused, setPaused] = useState(false)
  const { scrollY } = useScroll()
  const p = useTransform(scrollY, (y) => clamp01(y / (window.innerHeight * 0.9)))
  const scale = useTransform(p, [0, 1], [1, 1.12])
  const fadeOut = useTransform(p, (v) => 1 - seg(v, 0, 0.35))
  const lift = useTransform(p, (v) => -60 * seg(v, 0, 0.4))
  const [primary, ...others] = ctas

  const toggle = () => {
    const v = player.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }
  const fade = (delay) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: ready ? 1 : 0, y: ready ? 0 : 16 },
    transition: { duration: 1.1, ease: EASE, delay },
  })

  return (
    <section className="sticky top-0 z-0 h-svh w-full select-none overflow-hidden bg-black text-bone">
      <motion.div className="pointer-events-none absolute inset-0" style={{ scale }}>
        <motion.div className="h-full w-full" initial={{ scale: 1.2 }} animate={{ scale: ready ? 1 : 1.2 }} transition={{ duration: 2.2, ease: EASE }}>
          <Img src={image} alt="Envy Rooftop" dark eager className="h-full w-full" />
          {clip.src && (
            <video
              ref={player}
              src={clip.src}
              autoPlay
              muted
              loop
              playsInline
              onError={clip.onError}
              onPlay={() => setPaused(false)}
              onPause={() => setPaused(true)}
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
        </motion.div>
        {/* Noche: oscuro parejo y un poco más en el centro, donde va el texto */}
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.35),transparent_70%)]" />
      </motion.div>

      <motion.div
        className="absolute inset-x-0 bottom-0 top-(--nav-h) z-10 flex flex-col items-center justify-center px-6 pb-10 text-center"
        style={{ opacity: fadeOut, y: lift }}
      >
        <motion.p className="text-[10px] uppercase tracking-[0.3em] text-bone/75 md:text-[11px]" {...fade(0.15)}>
          {eyebrow}
        </motion.p>
        <h1 className="mt-4 overflow-hidden">
          <motion.img
            src="/images/logos/envy-rooftop.svg"
            alt={`${title} ${sub}`}
            width="262"
            height="92"
            className="block h-auto w-[min(76vw,40rem)]"
            initial={{ y: '100%' }}
            animate={{ y: ready ? '0%' : '100%' }}
            transition={{ duration: 1.3, ease: EASE, delay: 0.1 }}
          />
        </h1>
        <motion.div className="mt-9 flex flex-wrap items-center justify-center gap-2.5 md:mt-12" {...fade(0.5)}>
          {primary && (
            <SiteLink href={primary.href} className={BTN_PRIMARY}>
              <Roll>{primary.label}</Roll>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-bone text-terracotta transition-transform duration-500 ease-out-expo group-hover:translate-x-1 md:h-9 md:w-9">
                <Chevron dir={1} />
              </span>
            </SiteLink>
          )}
          {others.map((c) => (
            <SiteLink key={c.label} href={c.href} className={BTN_GHOST}>
              <Roll>{c.label}</Roll>
              <span className="flex h-8 w-8 rotate-90 items-center justify-center rounded-full border border-current/30 md:h-9 md:w-9">
                <Chevron dir={1} />
              </span>
            </SiteLink>
          ))}
        </motion.div>
      </motion.div>

      {!clip.failed && (
        <motion.button
          type="button"
          onClick={toggle}
          aria-label={paused ? 'Reproducir video' : 'Pausar video'}
          className="absolute right-6 top-[calc(var(--nav-h)+1rem)] z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-bone/40 bg-black/20 backdrop-blur-md transition-colors hover:bg-bone hover:text-ink md:right-10"
          {...fade(0.4)}
        >
          {paused ? (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden>
              <path d="M2 1l9 5-9 5z" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden>
              <path d="M2 1h3v10H2zM7 1h3v10H7z" />
            </svg>
          )}
        </motion.button>
      )}
    </section>
  )
}

/* ───────────── 2 · Presentación: título, texto y contactos como líneas grandes ───────────── */
function Intro({ eyebrow, title, text, contacts, action }) {
  // Nubes y velo que suben sobre el video (igual que en las habitaciones)
  const { scrollY } = useScroll()
  const t = useTransform(scrollY, (y) => 1.56 * clamp01(y / (window.innerHeight * 0.9)))
  const opacity = useTransform(t, (v) => seg(v, 0.8, 0.5))
  const y = useTransform(t, (v) => 48 * (1 - seg(v, 0.8, 0.6, ez.p3o)))
  return (
    <section id="concepto" className="relative z-20 bg-ink text-bone">
      <Veil t={t} color="var(--color-ink)" />
      <motion.div style={{ opacity, y }} className="relative z-40 px-6 py-24 md:px-10 lg:py-36">
      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-5">
          <FadeUp as="p" className="label tracking-[0.24em] text-sage lg:text-xs">
            {eyebrow}
          </FadeUp>
          <FadeUp as="h2" delay={0.05} className="mt-5 text-[clamp(2.6rem,11vw,5.5rem)] leading-[0.95] lg:text-[6vw]">
            {title}
          </FadeUp>
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7 lg:pt-14">
          <FadeUp as="p" delay={0.1} className="text-base leading-[1.65] text-bone/85 lg:text-xl lg:leading-[1.55]">
            {text}
          </FadeUp>
        </div>
      </div>

      <div className="mt-16 border-t border-bone/15 lg:mt-24">
        {contacts.map((c, i) => (
          <FadeUp key={c.label} delay={i * 0.06}>
            <a
              href={c.href}
              className="group flex items-center justify-between gap-6 border-b border-bone/15 py-5 transition-colors hover:text-sage md:py-7"
            >
              <span className="text-[10px] uppercase tracking-[0.2em] text-bone/55 md:text-[11px]">{c.label}</span>
              <span className="flex items-center gap-4">
                <span className="text-[clamp(1.3rem,5.5vw,2.75rem)] tracking-[-0.02em] lg:text-[3vw]">
                  <Roll>{c.value}</Roll>
                </span>
                <span className="hidden h-11 w-11 items-center justify-center rounded-full border border-bone/25 transition-all duration-500 ease-out-expo group-hover:border-sage group-hover:bg-sage group-hover:text-ink md:flex">
                  <Chevron dir={1} />
                </span>
              </span>
            </a>
          </FadeUp>
        ))}
      </div>

      <FadeUp delay={0.1} className="mt-10 flex justify-end">
        <SiteLink href={action.href} className={BTN_GHOST}>
          <Roll>{action.label}</Roll>
          <span className="flex h-8 w-8 rotate-90 items-center justify-center rounded-full border border-current/30 md:h-9 md:w-9">
            <Chevron dir={1} />
          </span>
        </SiteLink>
      </FadeUp>
      </motion.div>
    </section>
  )
}

/* ───────────── 3 · Dos espacios: tarjetas desfasadas con marco salvia ───────────── */
function Space({ s, i, n }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  return (
    <FadeUp delay={i * 0.1} className={i % 2 ? 'lg:mt-40' : ''}>
      <article ref={ref} className="group">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-black md:rounded-[36px]">
          <motion.div className="absolute inset-0 h-[112%] -translate-y-[6%]" style={{ y }}>
            <Img
              src={s.image.src}
              alt={s.image.alt}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="h-full w-full transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.05]"
            />
          </motion.div>
          <span aria-hidden className="pointer-events-none absolute inset-3 rounded-[22px] border border-sage/60 md:inset-4 md:rounded-[28px]" />
          <span className="absolute left-7 top-7 text-[11px] tabular-nums tracking-[0.2em] text-bone md:left-9 md:top-9">
            {pad(i + 1)} / {pad(n)}
          </span>
        </div>
        <div className="mt-7 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md">
            <h3 className="text-[clamp(1.8rem,7vw,2.75rem)] leading-[1.05] lg:text-[2.8vw]">{s.title}</h3>
            <p className="mt-3 text-[15px] leading-[1.6] text-bone/80">{s.text}</p>
          </div>
          <SiteLink href={s.cta.href} className={`${BTN_PRIMARY} shrink-0 self-start md:self-auto`}>
            <Roll>{s.cta.label}</Roll>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-bone text-terracotta md:h-9 md:w-9">
              <Chevron dir={1} />
            </span>
          </SiteLink>
        </div>
      </article>
    </FadeUp>
  )
}

function Spaces({ eyebrow, title, items }) {
  return (
    <section id="espacios" className="relative z-20 bg-ink px-6 pb-24 text-bone md:px-10 lg:pb-36">
      <Heading eyebrow={eyebrow} title={title} className="mb-12 lg:mb-20" />
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-10">
        {items.map((s, i) => (
          <Space key={s.title} s={s} i={i} n={items.length} />
        ))}
      </div>
    </section>
  )
}

export default function Envy({ ready }) {
  const { hero, intro, spaces, menu, bookBar } = envy
  return (
    <main id="top" className="overflow-x-clip bg-ink">
      <EnvyHero ready={ready} {...hero} />
      <Intro {...intro} />
      <Spaces {...spaces} />

      {/* z-[35]: por encima del footer (z-30), para que la foto que sigue al mouse no quede cortada en las últimas filas */}
      <section id="barra" className="relative z-[35] bg-ink px-6 pb-12 text-bone md:px-10 lg:pb-16">
        <Heading eyebrow={menu.eyebrow} title={menu.title} className="mb-12 lg:mb-20">
          <Pill href={menu.button.href} dark>
            {menu.button.label}
          </Pill>
        </Heading>
        <HoverList dark items={menu.items} />
      </section>

      <Footer dark />
      <BookBar {...bookBar} />
    </main>
  )
}
