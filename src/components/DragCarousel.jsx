import { useEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValue, useMotionValueEvent, useTransform } from 'framer-motion'
import { Chevron, EASE, clamp01 } from './ui'

/* Carrusel que se arrastra (o se desliza con el dedo) con flechas y barra de progreso.
   Lo usan la página de cada habitación (galería en móvil y "Otras habitaciones")
   y el inicio en celular y tablet (Envy, Eatery y Gimnasio; Experiencias), para que todos se comporten igual. */
export const ARROW =
  'flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-ink/30 transition-colors duration-300 hover:bg-ink hover:text-bone disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink'

export function useDragCarousel() {
  const wrap = useRef(null)
  const track = useRef(null)
  const wasDragged = useRef(false)
  const [max, setMax] = useState(0)
  const [edge, setEdge] = useState(-1) // -1 inicio · 0 medio · 1 final
  const x = useMotionValue(0)
  const progress = useTransform(x, (v) => (max ? clamp01(-v / max) : 0))
  useMotionValueEvent(x, 'change', (v) => setEdge(v > -8 ? -1 : v < -max + 8 ? 1 : 0))

  useEffect(() => {
    const measure = () => {
      if (!track.current) return
      const m = Math.max(0, track.current.scrollWidth - wrap.current.clientWidth)
      setMax(m)
      if (x.get() < -m) x.set(-m)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track.current)
    ro.observe(wrap.current)
    return () => ro.disconnect()
  }, [x])

  const go = (dir) => {
    const first = track.current.firstElementChild
    const stepSize = first.getBoundingClientRect().width + parseFloat(getComputedStyle(track.current).columnGap || 0)
    const target = Math.max(-max, Math.min(0, Math.round((x.get() - dir * stepSize) / stepSize) * stepSize))
    animate(x, target, { duration: 0.9, ease: EASE })
  }

  // Props del riel que se arrastra
  const trackProps = {
    ref: track,
    style: { x },
    drag: 'x',
    dragConstraints: { left: -max, right: 0 },
    dragElastic: 0.08,
    dragTransition: { power: 0.25, timeConstant: 260 },
    onDragStart: () => (wasDragged.current = true),
    onDragEnd: () => setTimeout(() => (wasDragged.current = false), 50),
  }

  return { wrap, track, wasDragged, max, edge, progress, go, trackProps }
}

export function Arrows({ go, edge, max, label = '' }) {
  return (
    <div className="flex shrink-0 items-center gap-3">
      <button type="button" aria-label={`Anterior ${label}`.trim()} onClick={() => go(-1)} disabled={edge === -1} className={ARROW}>
        <Chevron dir={-1} />
      </button>
      <button type="button" aria-label={`Siguiente ${label}`.trim()} onClick={() => go(1)} disabled={edge === 1 || max === 0} className={ARROW}>
        <Chevron dir={1} />
      </button>
    </div>
  )
}

/* Tamaños para el inicio: cada tarjeta (foto + ficha) cabe completa bajo el header.
   El carrusel es un contenedor (container-type: size): 100cqh es su alto, la foto ocupa
   ese alto menos la ficha y el ancho sale de la proporción 4:5.
   sm: ficha corta (nombre y una línea) · md: ficha con datos en columnas */
const SIZES = {
  sm: {
    wrap: 'h-[min(calc(100svh-var(--nav-h)-7.5rem),calc(78vw*1.25+6rem))] md:h-[min(calc(100svh-var(--nav-h)-7.5rem),calc(46vw*1.25+6rem))]',
    slide: 'w-[min(78vw,calc((100cqh-6rem)*0.8))] md:w-[min(46vw,calc((100cqh-6rem)*0.8))]',
    cap: 'h-24',
  },
  md: {
    wrap: 'h-[min(calc(100svh-var(--nav-h)-7.5rem),calc(78vw*1.25+9rem))] md:h-[min(calc(100svh-var(--nav-h)-7.5rem),calc(46vw*1.25+9rem))]',
    slide: 'w-[min(78vw,calc((100cqh-9rem)*0.8))] md:w-[min(46vw,calc((100cqh-9rem)*0.8))]',
    cap: 'h-36',
  },
}

/* Carrusel del inicio: riel arrastrable y, debajo, la barra de progreso con las flechas.
   `children` es una función que recibe { slide, cap, wasDragged } para armar cada tarjeta. */
export function DragRail({ size = 'sm', label = '', children }) {
  const S = SIZES[size]
  const { wrap, wasDragged, max, edge, progress, go, trackProps } = useDragCarousel()
  return (
    <div>
      <div ref={wrap} className={`relative -mx-6 overflow-x-clip px-6 [container-type:size] md:-mx-10 md:px-10 ${S.wrap}`}>
        <motion.div {...trackProps} className="flex h-full w-max cursor-grab touch-pan-y gap-4 active:cursor-grabbing md:gap-6">
          {children({ slide: S.slide, cap: S.cap, wasDragged })}
        </motion.div>
      </div>
      <div className="mt-6 flex items-center gap-6">
        <div className="relative h-px flex-1 bg-ink/20">
          <motion.div style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-ink" />
        </div>
        <Arrows go={go} edge={edge} max={max} label={label} />
      </div>
    </div>
  )
}
