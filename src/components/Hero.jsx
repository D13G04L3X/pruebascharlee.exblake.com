import { useEffect, useMemo, useRef, useState } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { hero } from '../content'
import { EASE, INOUT, Img, clamp01, ez, seg } from './ui'

/* Hero fijo al fondo: el resto de la página sube por encima.
   Entrada de película: la pantalla negra se abre como un obturador a formato cine (barras negras
   con créditos) y la toma llega oscura y de lejos. Sin texto encima del video: el formato cine se
   queda fijo y al hacer scroll las barras se retiran mientras la página sube por encima.
   Para que nada se trabe, todo lo animado es transform u opacidad (nada de blur ni de cambiar alturas). */

// Alto de cada barra en formato panorámico, como fracción de media pantalla (0.22 = 11% de la pantalla).
// En pantallas bajas (celulares pequeños) crece lo justo para que el crédito de arriba no quede pegado al menú.
const barFor = () => {
  if (typeof window === 'undefined') return 0.22
  const navH = window.innerWidth >= 768 ? 64 : 56
  return Math.min(0.32, Math.max(0.22, (navH + 52) / (window.innerHeight / 2)))
}
const OPEN = 1.4 // el obturador termina de abrirse

const CLIP_MS = 6000 // cuánto dura cada toma del reel
const FADE = 1.4 // fundido entre tomas (s)

const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

/* Reel: dos <video> que se turnan. Mientras uno se ve, el otro ya está cargando la toma siguiente;
   solo se cambia cuando la siguiente puede reproducirse, así nunca queda un cuadro congelado. */
function HeroReel({ clips, start, paused, onLive }) {
  const srcs = useMemo(() => {
    const mobile = window.matchMedia('(max-width: 767px)').matches
    return clips.map((c) => (mobile ? c.replace(/\.mp4(?=\?|$)/, '-movil.mp4') : c))
  }, [clips])
  const n = srcs.length
  const a = useRef(null)
  const b = useRef(null)
  const vids = [a, b]
  const [slot, setSlot] = useState([0, n > 1 ? 1 : null]) // qué toma tiene cada <video>
  const [desktop, setDesktop] = useState({}) // tomas sin versión móvil: usan la normal
  const [active, setActive] = useState(0)
  const [live, setLive] = useState([false, false]) // ya mostró imagen

  const srcOf = (i) => (i == null ? undefined : desktop[i] ? clips[i] : srcs[i])

  // Cambio de toma cada CLIP_MS, solo cuando la siguiente está lista
  useEffect(() => {
    if (!start || paused || n < 2) return
    let off
    const timer = setTimeout(() => {
      const next = vids[1 - active].current
      if (!next) return
      const go = () => {
        next.currentTime = 0
        next.play().catch(() => {})
        setActive((x) => 1 - x)
      }
      if (next.readyState >= 3) go()
      else {
        next.addEventListener('canplay', go, { once: true })
        off = () => next.removeEventListener('canplay', go)
      }
    }, CLIP_MS)
    return () => {
      clearTimeout(timer)
      off?.()
    }
  }, [active, paused, start, n])

  // Terminado el fundido, el video de atrás se pausa y empieza a cargar la toma que sigue
  useEffect(() => {
    if (n < 2) return
    const old = 1 - active
    const timer = setTimeout(() => {
      vids[old].current?.pause()
      setSlot((s) => {
        const next = [...s]
        next[old] = (s[active] + 1) % n
        return next
      })
    }, FADE * 1000 + 150)
    return () => clearTimeout(timer)
  }, [active, n])

  // Pausa / reproducción desde el botón
  useEffect(() => {
    const v = vids[active].current
    if (!v || !start) return
    if (paused) v.pause()
    else v.play().catch(() => {})
  }, [paused, active, start])

  useEffect(() => onLive?.(live[active]), [live, active, onLive])

  const onError = (k) => {
    const i = slot[k]
    if (i == null) return
    if (!desktop[i] && srcs[i] !== clips[i]) setDesktop((d) => ({ ...d, [i]: true }))
    else if (n > 1) setSlot((s) => s.map((x, j) => (j === k ? (i + 1) % n : x))) // toma rota: pasa a la siguiente
  }

  if (!start) return null
  return [0, 1].map((k) =>
    slot[k] == null ? null : (
      <video
        key={k}
        ref={vids[k]}
        src={srcOf(slot[k])}
        autoPlay={k === 0}
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        onPlaying={() => setLive((l) => (l[k] ? l : k ? [l[0], true] : [true, l[1]]))}
        onError={() => onError(k)}
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          zIndex: k === active ? 2 : 1,
          opacity: k === active ? (live[k] ? 1 : 0) : 0,
          // La que entra aparece encima; la que sale se oculta recién cuando quedó tapada
          transition: k === active ? `opacity ${FADE}s ease-in-out` : `opacity 0s linear ${FADE}s`,
        }}
      />
    ),
  )
}
export default function Hero({ ready }) {
  // La entrada arranca cuando la página está lista y la foto de portada cargó (máx. 1.5 s de espera):
  // así el obturador abre sobre una imagen y no sobre negro, aunque no haya pantalla de carga.
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1500)
    return () => clearTimeout(t)
  }, [])
  const play = ready && loaded
  const reduced = useReducedMotion()
  const clips = useMemo(() => [hero.video].flat().filter(Boolean), [])
  const [paused, setPaused] = useState(false)
  const [playing, setPlaying] = useState(false)

  const { scrollY } = useScroll()
  const p = useTransform(scrollY, (y) => clamp01(y / (window.innerHeight * 0.9)))
  const scale = useTransform(p, [0, 1], [1, 1.12])

  // Barras de cine: la entrada las lleva de pantalla negra (1) a formato panorámico (BAR) y ahí se quedan;
  // al hacer scroll se retiran y la página sigue. Todo con scaleY (sin cambiar alturas).
  const [BAR] = useState(barFor)
  const shutter = useMotionValue(reduced ? BAR : 1)
  useEffect(() => {
    if (!play) return
    const c = animate(shutter, BAR, { duration: reduced ? 0 : OPEN, ease: INOUT })
    return () => c.stop()
  }, [play, reduced, shutter, BAR])
  const leave = useTransform(p, (v) => seg(v, 0, 0.35, ez.p2io)) // 0 → 1 al hacer scroll
  const barScale = useTransform([shutter, leave], ([s, l]) => s * (1 - l))
  const creditsOpacity = useTransform(p, (v) => 1 - seg(v, 0, 0.15))

  const credit = (delay) => ({
    initial: { opacity: 0, y: 6 },
    animate: { opacity: play ? 1 : 0, y: play ? 0 : 6 },
    transition: { duration: 1, ease: EASE, delay: reduced ? 0 : delay },
  })

  return (
    <section className="sticky top-0 z-0 h-svh w-full select-none overflow-hidden bg-black text-white">
      {/* Sin texto sobre el video: el título queda solo para buscadores y lectores de pantalla */}
      <h1 className="sr-only">{hero.headline.join(' ')}</h1>

      <motion.div className="pointer-events-none absolute inset-0" style={{ scale }}>
        {/* Toma de apertura: llega de lejos y se acerca */}
        <motion.div
          className="h-full w-full will-change-transform"
          initial={{ scale: 1.2 }}
          animate={{ scale: play ? 1 : 1.2 }}
          transition={{ duration: reduced ? 2.2 : 3.6, ease: EASE }}
        >
          <Img src={hero.image} mobileSrc={hero.imageMobile} alt="The Charlee, Medellín" dark eager fetchPriority="high" className="h-full w-full" onLoad={() => setLoaded(true)} />
          <HeroReel clips={clips} start={play} paused={paused} onLive={setPlaying} />
        </motion.div>
        {/* Sale de la oscuridad (opacidad de una capa negra: no cuesta nada al navegador) */}
        <motion.div
          className="absolute inset-0 bg-black"
          initial={{ opacity: 0.6 }}
          animate={{ opacity: play ? 0 : 0.6 }}
          transition={{ duration: reduced ? 1.6 : 2.8, ease: INOUT, delay: reduced ? 0 : 0.3 }}
        />
        <div className="absolute inset-0 bg-black/20" />
        {/* Viñeta y grano de película (sin modos de fusión, para no recalcular cada cuadro del video) */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.45))]" />
        <div
          aria-hidden
          className="absolute -inset-[10%] opacity-[0.07] will-change-transform motion-safe:animate-film"
          style={{ backgroundImage: NOISE }}
        />
      </motion.div>

      {/* Barras de cine con créditos */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-30">
        <motion.div
          className="absolute inset-x-0 top-0 h-1/2 bg-black will-change-transform"
          style={{ scaleY: barScale, transformOrigin: 'top' }}
        />
        <motion.div
          className="absolute inset-x-0 bottom-0 h-1/2 bg-black will-change-transform"
          style={{ scaleY: barScale, transformOrigin: 'bottom' }}
        />
        <motion.div style={{ opacity: creditsOpacity }}>
          {/* Centrado en el espacio libre entre el menú y el borde de la barra */}
          <div
            className="absolute inset-x-0 flex items-center justify-center"
            style={{ top: 'var(--nav-h)', height: `calc(${BAR * 50}% - var(--nav-h))` }}
          >
            <motion.p className="text-[10px] uppercase tracking-[0.4em] text-white/70 md:text-[11px]" {...credit(OPEN - 0.5)}>
              {hero.credits[0]}
            </motion.p>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex items-start justify-center" style={{ height: `${BAR * 50}%` }}>
            <motion.p className="pt-[clamp(0.75rem,2.5vh,1.75rem)] text-[10px] uppercase tracking-[0.4em] text-white/70 md:text-[11px]" {...credit(OPEN - 0.3)}>
              {hero.credits[1]}
            </motion.p>
          </div>
        </motion.div>
      </div>

      {/* Pausa del video: centrado en la barra de abajo, a la derecha */}
      {(playing || paused) && (
        <motion.div style={{ opacity: creditsOpacity, bottom: `calc(${BAR * 25}% - 1rem)` }} className="absolute right-6 z-40 md:right-10">
        <motion.button
          type="button"
          onClick={() => setPaused((x) => !x)}
          aria-label={paused ? 'Reproducir video' : 'Pausar video'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE, delay: reduced ? 0 : OPEN }}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/30 text-white/80 transition-colors hover:bg-white hover:text-ink"
        >
          {paused ? (
            <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden>
              <path d="M2 1l9 5-9 5z" />
            </svg>
          ) : (
            <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden>
              <path d="M2 1h3v10H2zM7 1h3v10H7z" />
            </svg>
          )}
        </motion.button>
        </motion.div>
      )}
    </section>
  )
}
