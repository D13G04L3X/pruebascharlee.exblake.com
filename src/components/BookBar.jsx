import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { booking, homeBooking } from '../content'
import { EASE, Roll } from './ui'

// Lo que la barra nunca debe tapar
const AVOID = 'a[href], button, input, select, textarea, [role="button"], [data-bookbar-avoid]'
const scope = (el) => el.closest('section, footer, header') || document.body

// ¿Se ve de verdad? (no transparente, ni oculto, ni bajo otra sección que pasa por encima)
function visible(el, x, y, barEl) {
  for (let e = el; e && e !== document.body; e = e.parentElement) {
    const cs = getComputedStyle(e)
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.15) return false
  }
  const top = document.elementsFromPoint(x, y).find((n) => !barEl.contains(n))
  return !!top && scope(top) === scope(el)
}

/* Franja que ocupa la píldora en su posición visible (aunque ahora esté escondida),
   con un margen; si algo visible cae ahí, la barra se aparta. */
function collides(pillEl, barEl, vh) {
  const p = pillEl.getBoundingClientRect()
  const zone = { left: p.left - 12, right: p.right + 12, top: vh - 16 - p.height - 12, bottom: vh - 4 }
  const main = barEl.closest('main') || document
  for (const el of main.querySelectorAll(AVOID)) {
    if (barEl.contains(el)) continue
    const r = el.getBoundingClientRect()
    if (!r.width || !r.height) continue
    if (r.bottom <= zone.top || r.top >= zone.bottom || r.right <= zone.left || r.left >= zone.right) continue
    // Un enlace muy grande (p. ej. una tarjeta con foto) sigue funcionando si solo se le tapa un borde
    if (!el.hasAttribute('data-bookbar-avoid')) {
      const ow = Math.min(r.right, zone.right) - Math.max(r.left, zone.left)
      const oh = Math.min(r.bottom, zone.bottom) - Math.max(r.top, zone.top)
      if (r.height > (zone.bottom - zone.top) * 3 && (ow * oh) / (r.width * r.height) < 0.25) continue
    }
    // Punto de prueba: el centro de la parte que se cruza con la franja
    const x = (Math.max(r.left, zone.left) + Math.min(r.right, zone.right)) / 2
    const y = (Math.max(r.top, zone.top) + Math.min(r.bottom, zone.bottom)) / 2
    if (visible(el, x, y, barEl)) return true
  }
  return false
}

/* Barra flotante de reserva (habitaciones, El hotel, inicio…).
   Aparece al dejar atrás la portada (mide la segunda sección de <main>) y se esconde al
   llegar al footer, que ya tiene su propio botón de reserva.
   `title`: texto principal (p. ej. el nombre de la habitación) · `detail`: texto pequeño
   que solo se ve desde tablet. · `dates`: versión del inicio, con Check In, Check Out y
   Buscar disponibilidad. */
export default function BookBar({ title, detail, dates = false }) {
  const [show, setShow] = useState(false)
  const bar = useRef(null)
  const pill = useRef(null)
  const frame = useRef(0)
  const touched = useRef(0) // última vez que se tocó la barra

  // Decide si la barra se ve. Además de portada y footer, se aparta sola cuando taparía algo:
  // cualquier botón, enlace o campo visible (o contenido marcado con data-bookbar-avoid) que
  // quede en su franja. Así nunca bloquea una función de la página, en ninguna sección.
  const check = useCallback(() => {
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const vh = window.innerHeight
      const y = window.scrollY
      const next = document.querySelector('main#top > :nth-child(2)')
      const start = next ? next.getBoundingClientRect().top + y - vh * 0.3 : vh * 0.7
      const footer = document.querySelector('footer')
      const atFooter = footer ? footer.getBoundingClientRect().top < vh - 80 : false
      // Secciones que ocupan la pantalla con controles abajo (recorrido de habitaciones del inicio)
      const covered = [...document.querySelectorAll('[data-hide-bookbar]')].some((el) => {
        const r = el.getBoundingClientRect()
        return r.top < vh * 0.5 && r.bottom > vh * 0.9
      })
      let ok = y > start && !atFooter && !covered
      // Si la persona está usando la barra (eligiendo fechas hace poco), no se le quita de las manos
      const busy = bar.current?.contains(document.activeElement) && Date.now() - touched.current < 6000
      if (ok && !busy && pill.current) ok = !collides(pill.current, bar.current, vh)
      setShow(ok)
    })
  }, [])

  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', check)
  useEffect(() => {
    // También sin scroll: hay botones que aparecen con una animación después de que la página se detiene
    const id = setInterval(check, 400)
    window.addEventListener('resize', check)
    return () => {
      clearInterval(id)
      window.removeEventListener('resize', check)
      cancelAnimationFrame(frame.current)
    }
  }, [check])

  return (
    <motion.div
      ref={bar}
      onPointerDownCapture={() => (touched.current = Date.now())}
      onFocusCapture={() => (touched.current = Date.now())}
      onChangeCapture={() => (touched.current = Date.now())}
      className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4"
      initial={false}
      animate={{ y: show ? 0 : 90, opacity: show ? 1 : 0 }}
      transition={{ duration: 0.6, ease: EASE }}
      // La franja ocupa todo el ancho: no debe tapar los clics de lo que hay debajo (p. ej. "Ver todas").
      // Solo la píldora recibe clics, y solo cuando se ve.
      style={{ pointerEvents: 'none' }}
      inert={!show}
    >
      {/* Se nota por el borde claro, la sombra, un halo lento en el botón y la flecha que avanza. */}
      <div ref={pill} className="max-w-full" style={{ pointerEvents: show ? 'auto' : 'none' }}>
        {dates ? (
          <DatesBar />
        ) : (
          <div className="flex max-w-full items-center gap-4 rounded-full bg-ink py-1.5 pl-5 pr-1.5 text-bone shadow-[0_14px_44px_rgba(69,70,60,0.45)] ring-1 ring-bone/25">
            <span className="truncate text-xs font-medium tracking-[-0.01em] md:text-sm">{title}</span>
            {detail && <span className="hidden text-[10px] uppercase tracking-[0.16em] text-bone/60 sm:inline">{detail}</span>}
            <BookButton href={booking.href}>{booking.label}</BookButton>
          </div>
        )}
      </div>
    </motion.div>
  )
}

function BookButton({ href, children, short }) {
  return (
    <a
      href={href}
      className="group flex shrink-0 items-center gap-1.5 rounded-full bg-terracotta px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-bone transition-colors motion-safe:animate-halo-soft hover:bg-terracotta-dark sm:px-5"
    >
      {short ? (
        <>
          <span className="sm:hidden">{short}</span>
          <span className="hidden sm:inline">
            <Roll>{children}</Roll>
          </span>
        </>
      ) : (
        <Roll>{children}</Roll>
      )}
      <span aria-hidden className="inline-block motion-safe:animate-nudge">
        →
      </span>
    </a>
  )
}

/* ───────── Versión del inicio: Check In · Check Out · Buscar disponibilidad ───────── */
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const addDays = (s, n) => {
  const [y, m, d] = s.split('-').map(Number)
  return iso(new Date(y, m - 1, d + n))
}
// full: "21 de dic de 2026" · corta (celular): "21 dic"
const pretty = (s, short = false) => {
  const [y, m, d] = s.split('-').map(Number)
  const opts = short ? { day: 'numeric', month: 'short' } : { day: 'numeric', month: 'short', year: 'numeric' }
  const out = new Date(y, m - 1, d).toLocaleDateString('es-CO', opts).replace('.', '')
  return short ? out.replace(' de ', ' ') : out
}

function DatesBar() {
  const today = iso(new Date())
  const [checkIn, setCheckIn] = useState(today)
  const [checkOut, setCheckOut] = useState(() => addDays(today, 1))
  const b = homeBooking

  // Si la llegada pasa a ser igual o posterior a la salida, la salida se corre a la noche siguiente
  const changeIn = (v) => {
    if (!v) return
    setCheckIn(v)
    if (checkOut <= v) setCheckOut(addDays(v, 1))
  }
  const href = b.url ? `${b.url}${b.url.includes('?') ? '&' : '?'}${b.params[0]}=${checkIn}&${b.params[1]}=${checkOut}` : booking.href

  return (
    <div className="flex max-w-full items-center gap-3 rounded-full bg-ink py-1.5 pl-5 pr-1.5 text-bone shadow-[0_14px_44px_rgba(69,70,60,0.45)] ring-1 ring-bone/25 sm:gap-5">
      <DateField label={b.checkIn} value={checkIn} min={today} onChange={changeIn} />
      <span aria-hidden className="h-6 w-px bg-bone/20" />
      <DateField label={b.checkOut} value={checkOut} min={addDays(checkIn, 1)} onChange={(v) => v && setCheckOut(v)} />
      <BookButton href={href} short={b.buttonShort}>
        {b.button}
      </BookButton>
    </div>
  )
}

/* Campo de fecha: se ve el texto bonito y encima va el selector nativo (transparente),
   así en celular abre el calendario del sistema. */
function DateField({ label, value, min, onChange }) {
  return (
    <label className="relative flex cursor-pointer flex-col leading-none">
      <span className="text-[9px] uppercase tracking-[0.16em] text-bone/60 md:text-[10px]">{label}</span>
      <span className="mt-1 flex items-center gap-1.5 whitespace-nowrap text-xs font-medium tracking-[-0.01em] md:text-sm">
        <span className="sm:hidden">{pretty(value, true)}</span>
        <span className="hidden sm:inline">{pretty(value)}</span>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="text-bone/60">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </span>
      <input
        type="date"
        value={value}
        min={min}
        onChange={(e) => onChange(e.target.value)}
        onClick={(e) => e.currentTarget.showPicker?.()}
        aria-label={label}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0 [color-scheme:dark]"
      />
    </label>
  )
}
