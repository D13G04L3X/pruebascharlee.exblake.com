import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { booking, brand, footer, nav as allNav } from '../content'
import { onlyEnabled } from '../site'
import { EASE, INOUT, Img, Roll, SiteLink, pad } from './ui'

// Enlaces del menú: solo páginas activas (src/site.js)
const nav = onlyEnabled(allNav)

const layer = (openDelay, closeDelay) => ({
  closed: { x: '-100%', transition: { duration: 0.75, ease: INOUT, delay: closeDelay } },
  open: { x: '0%', transition: { duration: 0.85, ease: INOUT, delay: openDelay } },
})
const rise = {
  closed: { y: '115%', transition: { duration: 0.35, ease: [0.55, 0, 1, 0.45] } },
  open: (i) => ({ y: '0%', transition: { duration: 0.9, ease: EASE, delay: 0.5 + i * 0.07 } }),
}
const fade = {
  closed: { opacity: 0, y: 16, transition: { duration: 0.25 } },
  open: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay: 0.9 + i * 0.08 } }),
}

/* Menú a pantalla completa: entra desde la izquierda en dos capas (beige y
   tinta), con los enlaces subiendo uno a uno y una foto por cada enlace. */
function Menu({ onClose }) {
  const [hover, setHover] = useState(null)
  // Capas de foto: cada vez que se señala un enlace se agrega una capa nueva (con su propia clave)
  // que se descubre de abajo hacia arriba sobre la anterior. Así también se anima al volver a un
  // enlace anterior (antes la clave se repetía y la foto cambiaba de golpe).
  const [layers, setLayers] = useState([{ id: 0, idx: 0 }])
  const nextId = useRef(1)
  const point = (i) => {
    setHover(i)
    setLayers((ls) => (ls[ls.length - 1].idx === i ? ls : [...ls.slice(-2), { id: nextId.current++, idx: i }]))
  }
  // Cuando una capa termina de descubrirse, las de abajo ya no se ven: se quitan
  const settle = (id) => setLayers((ls) => (ls[ls.length - 1].id === id ? ls.slice(-1) : ls))
  const shown = layers[layers.length - 1].idx
  const rows = Math.ceil(nav.length / 2)

  return (
    <motion.div id="site-menu" className="fixed inset-0 z-[45]" initial="closed" animate="open" exit="closed">
      <motion.div className="absolute inset-0 bg-bone" variants={layer(0, 0.12)} />
      <motion.div className="absolute inset-0 overflow-hidden bg-ink text-bone" variants={layer(0.12, 0)}>
        <div className="grid h-full lg:grid-cols-[1.25fr_1fr]">
          <div className="flex h-full min-h-0 flex-col px-6 pb-6 pt-[calc(var(--nav-h)+1rem)] md:px-10 lg:pb-8 lg:pt-28">
            {/* Celular y tablet: una columna. PC: dos columnas (se leen de arriba abajo).
                En ambos casos la lista se reparte en todo el alto disponible: cabe en una pantalla
                sin verse amontonada ni dejar espacio vacío. */}
            <ul
              onMouseLeave={() => setHover(null)}
              className="flex min-h-0 flex-1 flex-col lg:grid lg:grid-flow-col lg:gap-x-10"
              style={{ gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))` }}
            >
              {nav.map((l, i) => (
                <li key={l.label} className="flex min-h-0 flex-1 items-end overflow-hidden border-b border-bone/15">
                  <motion.div variants={rise} custom={i} className="w-full">
                    <SiteLink
                      href={l.href}
                      onClick={onClose}
                      onMouseEnter={() => point(i)}
                      onFocus={() => point(i)}
                      className="group flex items-baseline gap-3 pb-[1.1svh] pt-1 transition-opacity duration-500 md:gap-4 lg:pb-[1.8svh]"
                      style={{ opacity: hover === null || hover === i ? 1 : 0.3 }}
                    >
                      <span className="w-6 shrink-0 text-[10px] tabular-nums tracking-[0.12em] text-bone/50">{pad(i + 1)}</span>
                      <Roll className="-mb-[0.15em] whitespace-nowrap pb-[0.15em] font-display text-[clamp(1.2rem,min(6.4vw,3.3svh),1.8rem)] leading-[1.1] tracking-[-0.04em] md:text-[min(5.4vw,4.2svh)] lg:text-[min(2.35vw,6.6svh)] xl:text-[min(3.2vw,6.6svh)]">
                        {l.label}
                      </Roll>
                      <span className="ml-auto -translate-x-3 self-center text-lg opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-x-0 group-hover:opacity-100 lg:text-2xl">
                        →
                      </span>
                    </SiteLink>
                  </motion.div>
                </li>
              ))}
            </ul>

            {/* Pie del menú: en celular, dirección, redes y botón de reservar centrados */}
            <div className="mt-6 flex flex-col items-center gap-5 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
              <motion.div variants={fade} custom={0} className="text-[11px] uppercase leading-[1.7] tracking-[0.16em] text-bone/60">
                <p>{footer.address}</p>
                <p className="mt-2 flex flex-wrap justify-center gap-x-5 sm:justify-start">
                  {footer.follow.map((f) => (
                    <a key={f.label} href={f.href} className="text-bone transition-opacity hover:opacity-60">
                      {f.label}
                    </a>
                  ))}
                </p>
                {/* Políticas: los mismos enlaces legales del footer */}
                <p className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[10px] tracking-[0.14em] sm:justify-start lg:gap-x-3 lg:tracking-[0.1em]">
                  {footer.legal.map((l) => (
                    <SiteLink key={l.label} href={l.href} onClick={onClose} className="text-bone/60 transition-colors hover:text-bone">
                      {l.label}
                    </SiteLink>
                  ))}
                </p>
              </motion.div>
              <motion.div variants={fade} custom={1} className="shrink-0">
                <SiteLink
                  href={booking.href}
                  onClick={onClose}
                  className="group inline-block whitespace-nowrap rounded-full bg-terracotta px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-bone transition-colors hover:bg-terracotta-dark"
                >
                  <Roll>{booking.label} →</Roll>
                </SiteLink>
              </motion.div>
            </div>
          </div>

          {/* Foto del enlace señalado */}
          <motion.div variants={fade} custom={-3} className="relative hidden p-8 pl-0 pt-24 lg:block">
            <div className="relative h-full w-full overflow-hidden rounded-[36px] bg-bone/5">
              {layers.map((ly, k) => (
                <motion.div
                  key={ly.id}
                  className="absolute inset-0"
                  style={{ zIndex: k + 1 }}
                  initial={ly.id === 0 ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                  transition={{ duration: 0.9, ease: INOUT }}
                  onAnimationComplete={() => settle(ly.id)}
                >
                  <motion.div
                    className="h-full w-full"
                    initial={ly.id === 0 ? false : { scale: 1.25 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.4, ease: EASE }}
                  >
                    <Img src={nav[ly.idx].image} alt="" eager sizes="50vw" className="h-full w-full" />
                  </motion.div>
                </motion.div>
              ))}
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-8 text-[11px] uppercase tracking-[0.18em] text-white">
                <span>{nav[shown].label}</span>
                <span className="tabular-nums">
                  {pad(shown + 1)} <span className="opacity-50">/ {pad(nav.length)}</span>
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Nav({ ready }) {
  const [open, setOpen] = useState(false)
  const { pathname, hash, key } = useLocation()

  // Se cierra al navegar
  useEffect(() => setOpen(false), [pathname, hash, key])

  // Transparente sobre la primera sección de la página; sólido en cuanto se deja atrás.
  // Depende solo de la posición (no de la dirección del scroll), así no titila.
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    let frame = 0
    const check = () => {
      frame = 0
      const navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 64
      // La portada suele ser sticky y su offsetTop cambia mientras está pegada, así que
      // se mide dónde empieza la siguiente sección que no es sticky.
      let next = document.querySelector('main')?.firstElementChild?.nextElementSibling
      while (next && getComputedStyle(next).position === 'sticky') next = next.nextElementSibling
      const end = next ? next.offsetTop - navH : window.innerHeight - navH
      setSolid(window.scrollY >= end)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])

  const look = open ? 'open' : solid ? 'solid' : 'clear'

  // Abierto: sin scroll de fondo y Escape para cerrar
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.lenis?.stop?.()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      window.lenis?.start?.()
      document.documentElement.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <AnimatePresence>{open && <Menu key="menu" onClose={() => setOpen(false)} />}</AnimatePresence>

      <motion.nav
        className={`fixed left-0 top-0 z-50 flex h-(--nav-h) w-full items-center px-6 transition-[background-color,color,box-shadow] duration-500 md:px-10 ${
          look === 'solid'
            ? 'bg-bone text-ink shadow-[0_1px_0_rgba(69,70,60,0.12)]'
            : look === 'open'
              ? 'bg-transparent text-bone'
              : 'pointer-events-none bg-transparent text-white mix-blend-difference'
        }`}
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {/* Arriba: transparente con mix-blend-difference (se ve sobre fondos claros y oscuros).
            Pasada la primera sección: barra sólida; las secciones fijas empiezan debajo (--nav-h). */}
        <div className="flex w-full items-center justify-between">
          <SiteLink href="/" className="pointer-events-auto block leading-none" aria-label="The Charlee, inicio">
            <img
              src="/images/logos/charlee-header.svg"
              alt={brand}
              width="363"
              height="55"
              className={`block h-5 w-auto brightness-0 md:h-6 ${look === 'solid' ? '' : 'invert'}`}
            />
          </SiteLink>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
            className="group pointer-events-auto flex cursor-pointer items-center gap-2 text-base font-bold leading-none tracking-tight"
          >
            <span className="relative block overflow-hidden text-right">
              <span className={`block transition-transform duration-500 ease-out-expo ${open ? '-translate-y-full' : ''}`}>MENÚ</span>
              <span
                aria-hidden={!open}
                className={`absolute right-0 top-0 transition-transform duration-500 ease-out-expo ${open ? '' : 'translate-y-full'}`}
              >
                CERRAR
              </span>
              <span aria-hidden className="invisible block h-0">CERRAR</span>
            </span>
            <span
              aria-hidden
              className="grid grid-cols-2 transition-[gap,transform] duration-500 ease-out-expo"
              style={{ gap: open ? 5 : 2, transform: open ? 'rotate(45deg)' : 'none' }}
            >
              {[0, 1, 2, 3].map((i) => (
                <i key={i} className="block h-[3px] w-[3px] rounded-full bg-current" />
              ))}
            </span>
          </button>
        </div>
      </motion.nav>
    </>
  )
}
