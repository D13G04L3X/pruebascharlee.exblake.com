import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Chevron, EASE, Img, Lines, Roll, SiteLink, clamp01, ez, seg, useHeroVideo } from './ui'

function useHeroParts({ ready, video }) {
  const player = useRef(null)
  const clip = useHeroVideo(video, ready)
  const [paused, setPaused] = useState(false)
  const { scrollY } = useScroll()
  const p = useTransform(scrollY, (y) => clamp01(y / (window.innerHeight * 0.9)))
  const toggle = () => {
    const v = player.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }
  const fade = (delay) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: ready ? 1 : 0, y: ready ? 0 : 14 },
    transition: { duration: 1, ease: EASE, delay },
  })
  const videoEl = (className) =>
    clip.src && (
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
        className={className}
      />
    )
  const pauseBtn = (className = '') =>
    clip.src && (
      <motion.button
        type="button"
        onClick={toggle}
        aria-label={paused ? 'Reproducir video' : 'Pausar video'}
        className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-bone/50 bg-black/15 backdrop-blur-sm transition-colors hover:bg-bone hover:text-ink ${className}`}
        {...fade(0.9)}
      >
        <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor" aria-hidden>
          <path d={paused ? 'M2 1l9 5-9 5z' : 'M2 1h3v10H2zM7 1h3v10H7z'} />
        </svg>
      </motion.button>
    )
  return { p, fade, videoEl, pauseBtn }
}

function Buttons({ ctas, fade, center = false }) {
  const [primary, ...others] = ctas
  return (
    <motion.div className={`flex flex-wrap gap-3 ${center ? 'justify-center' : ''}`} {...fade(0.55)}>
      {primary && (
        <SiteLink
          href={primary.href}
          className="group inline-flex items-center justify-between gap-4 rounded-full bg-terracotta py-2 pl-6 pr-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-bone transition-[background-color,transform] duration-300 motion-safe:animate-halo hover:scale-[1.02] hover:bg-terracotta-dark"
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
          className="group inline-flex items-center justify-between gap-4 rounded-full border border-current/40 py-2 pl-6 pr-2 text-[12px] font-medium uppercase tracking-[0.16em] transition-colors hover:bg-bone hover:text-ink"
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

/* "Centrado": video a pantalla completa y todo centrado, con un adorno
   (línea · rombo · línea) como el de "Noches de música en vivo". Se adapta a celular, tablet y PC. */
function Centrado({ ready, image, video, alt, eyebrow, title, ctas, meta, tagline }) {
  const { p, fade, videoEl, pauseBtn } = useHeroParts({ ready, video })
  const scale = useTransform(p, [0, 1], [1, 1.12])
  const contentY = useTransform(p, (v) => -70 * seg(v, 0, 0.35, ez.p2i))
  const fadeOut = useTransform(p, (v) => 1 - seg(v, 0, 0.35))
  return (
    <section className="sticky top-0 z-0 h-svh w-full select-none overflow-hidden bg-black text-bone">
      <motion.div className="pointer-events-none absolute inset-0" style={{ scale }}>
        <motion.div className="h-full w-full" initial={{ scale: 1.2 }} animate={{ scale: ready ? 1 : 1.2 }} transition={{ duration: 2.2, ease: EASE }}>
          <Img src={image} alt={alt} dark eager className="h-full w-full" />
          {videoEl('absolute inset-0 h-full w-full object-cover')}
        </motion.div>
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.25),transparent_65%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent lg:hidden" />
      </motion.div>

      <motion.div
        className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 pb-28 pt-(--nav-h) text-center md:px-10 lg:pb-0"
        style={{ y: contentY, opacity: fadeOut }}
      >
        {eyebrow && (
          <motion.p className="text-[10px] uppercase tracking-[0.3em] text-bone/80 md:text-[11px]" {...fade(0.2)}>
            {eyebrow}
          </motion.p>
        )}
        {/* Celular: el nombre en dos líneas (más grande); tablet y PC: una sola línea */}
        <Lines
          as="h1"
          lines={title}
          show={ready}
          delay={0.1}
          className="mt-4 font-display text-[clamp(3.6rem,19vw,6rem)] leading-[0.95] md:hidden"
        />
        <Lines
          as="h1"
          lines={[title.join(' ')]}
          show={ready}
          delay={0.1}
          className="mt-5 hidden font-display leading-[0.95] md:block md:text-[clamp(4.5rem,12vw,8rem)] lg:text-[clamp(4.5rem,min(9.5vw,19svh),11rem)]"
        />
        <motion.div className="my-6 flex w-40 items-center gap-3 text-bone/70 md:my-7 md:w-56" aria-hidden {...fade(0.35)}>
          <span className="h-px flex-1 bg-current" />
          <span className="h-2 w-2 rotate-45 bg-current" />
          <span className="h-px flex-1 bg-current" />
        </motion.div>
        {tagline && (
          <motion.p className="max-w-[20rem] text-base leading-[1.45] text-bone/90 md:max-w-xl md:text-lg xl:text-xl" {...fade(0.45)}>
            {tagline.join(' ')}
          </motion.p>
        )}
        <div className="mt-8 md:mt-9">
          <Buttons ctas={ctas} fade={fade} center />
        </div>
      </motion.div>

      {/* Datos abajo: centrados en celular/tablet, repartidos a lo ancho en PC */}
      <motion.div
        className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-4 border-t border-bone/20 px-6 py-4 md:px-10 lg:gap-6 lg:py-5"
        style={{ opacity: fadeOut }}
      >
        <motion.ul
          className="flex flex-1 flex-wrap items-center justify-center gap-x-4 gap-y-1.5 md:gap-x-3 text-[9px] uppercase tracking-[0.18em] text-bone/80 md:text-[11px] lg:flex-nowrap lg:justify-between lg:gap-6 lg:pr-6 lg:tracking-[0.2em]"
          {...fade(0.7)}
        >
          {meta.map((m, i) => (
            <li key={m} className="flex items-center gap-3">
              {i > 0 && <span aria-hidden className="hidden h-1 w-1 rounded-full bg-sage md:block lg:hidden" />}
              {m}
            </li>
          ))}
        </motion.ul>
        {pauseBtn()}
      </motion.div>
    </section>
  )
}

/* Portada "cabecera" de Real Eatery / Envy: diseño centrado en celular, tablet y PC. */
export default function MastheadHero(props) {
  return <Centrado {...props} />
}
