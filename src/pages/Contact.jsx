import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { contactPage } from '../content'
import Footer from '../components/Footer'
import { Chevron, EASE, Lines, Rich, Roll } from '../components/ui'

/* /contacto: una sola pantalla.
   Izquierda: "Hablemos.", los canales (WhatsApp, teléfono, correo) y la dirección.
   Derecha: un formulario corto en una tarjeta oscura que arma el mensaje de WhatsApp. */

/* Línea divisoria que se dibuja de izquierda a derecha */
function Rule({ ready, delay = 0, top = false }) {
  return (
    <motion.span
      aria-hidden
      className={`absolute inset-x-0 h-px origin-left bg-ink/20 ${top ? 'top-0' : 'bottom-0'}`}
      initial={{ scaleX: 0 }}
      animate={{ scaleX: ready ? 1 : 0 }}
      transition={{ duration: 1, ease: EASE, delay }}
    />
  )
}

const input =
  'mt-2 block w-full border-0 border-b border-bone/25 bg-transparent px-0 pb-3 text-lg tracking-[-0.02em] text-bone outline-none transition-colors placeholder:text-bone/35 focus:border-bone'

export default function Contact({ ready }) {
  const { eyebrow, title, text, channels, address, maps, whatsapp, form } = contactPage
  // Desde Eventos llega con el motivo y el detalle: /contacto?motivo=Evento&detalle=…
  const [params] = useSearchParams()
  const [topic, setTopic] = useState(() => form.topics.find((t) => t === params.get('motivo')) || form.topics[0])
  const [name, setName] = useState('')
  const [message, setMessage] = useState(() => params.get('detalle') || '')

  const fade = (delay) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: ready ? 1 : 0, y: ready ? 0 : 16 },
    transition: { duration: 1, ease: EASE, delay },
  })

  const send = (e) => {
    e.preventDefault()
    const msg = [`Hola, soy ${name}.`, `Motivo: ${topic}.`, message].filter(Boolean).join('\n')
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
  }

  return (
    <main id="top" className="overflow-x-clip bg-bone text-ink">
      <section className="px-6 pb-16 pt-[calc(var(--nav-h)+3rem)] md:px-10 lg:flex lg:min-h-svh lg:items-center lg:pb-12 lg:pt-[calc(var(--nav-h)+2rem)]">
        <div className="grid w-full gap-12 lg:grid-cols-12 lg:gap-6">
          {/* Información */}
          <div className="lg:col-span-5">
            <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-ink/70">
              <motion.span
                aria-hidden
                className="h-px w-8 origin-left bg-sage-deep"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: ready ? 1 : 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
              />
              <motion.span {...fade(0.3)}>{eyebrow}</motion.span>
            </p>
            <Lines
              as="h1"
              lines={title}
              show={ready}
              delay={0.1}
              className="mt-5 font-display text-[clamp(3.4rem,16vw,5.5rem)] leading-[0.92] text-sage-deep lg:text-[min(8vw,17svh)]"
            />
            <motion.p className="mt-5 max-w-sm text-[15px] leading-[1.6] text-ink/85 lg:text-lg" {...fade(0.35)}>
              <Rich text={text} />
            </motion.p>

            {/* Cada línea entra deslizándose, una tras otra, y su borde se dibuja */}
            <ul className="mt-10">
              {[...channels, { label: 'Dirección', value: address, href: maps }].map((c, k) => (
                <motion.li
                  key={c.label}
                  className="relative"
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: ready ? 1 : 0, x: ready ? 0 : -24 }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.55 + k * 0.1 }}
                >
                  {k === 0 && <Rule ready={ready} delay={0.5} top />}
                  <Rule ready={ready} delay={0.6 + k * 0.1} />
                  <a
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-6 py-4 lg:py-5"
                  >
                    <span className="text-[11px] uppercase tracking-[0.18em] text-ink/60">{c.label}</span>
                    <span className="flex items-center gap-3 text-right text-lg font-medium tracking-[-0.03em] lg:text-xl">
                      <Roll>{c.value}</Roll>
                      <span className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
                        <Chevron dir={1} />
                      </span>
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Formulario corto */}
          <motion.form
            onSubmit={send}
            className="rounded-[28px] bg-ink p-6 text-bone md:rounded-[36px] md:p-10 lg:col-span-6 lg:col-start-7 lg:self-center lg:p-12"
            initial={{ clipPath: 'inset(100% 0% 0% 0% round 36px)' }}
            animate={{ clipPath: ready ? 'inset(0% 0% 0% 0% round 36px)' : 'inset(100% 0% 0% 0% round 36px)' }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.45 }}
          >
            <motion.p className="text-[11px] uppercase tracking-[0.24em] text-bone/70" {...fade(0.7)}>
              {form.eyebrow}
            </motion.p>
            <Lines lines={[form.title]} show={ready} delay={0.75} className="mt-4 text-[clamp(2rem,8vw,3rem)] leading-[1] lg:text-[3.2vw]" />

            <div className="mt-8 flex flex-wrap gap-2">
              {form.topics.map((t, k) => (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: ready ? 1 : 0, scale: ready ? 1 : 0.8 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.95 + k * 0.06 }}
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  aria-pressed={topic === t}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.16em] transition-colors ${
                    topic === t ? 'border-bone bg-bone text-ink' : 'border-bone/25 text-bone/85 hover:border-bone'
                  }`}
                >
                  {t}
                </motion.button>
              ))}
            </div>

            <motion.label className="mt-8 block" {...fade(1.15)}>
              <span className="text-[10px] uppercase tracking-[0.2em] text-bone/60">Nombre</span>
              <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Tu nombre" autoComplete="name" className={input} />
            </motion.label>
            <motion.label className="mt-7 block" {...fade(1.25)}>
              <span className="text-[10px] uppercase tracking-[0.2em] text-bone/60">Mensaje</span>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Fechas, número de personas, lo que necesites"
                className={`${input} resize-none`}
              />
            </motion.label>

            <motion.div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between" {...fade(1.35)}>
              <button
                type="submit"
                className="group inline-flex cursor-pointer items-center justify-between gap-4 rounded-full bg-terracotta py-2 pl-6 pr-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-bone transition-colors motion-safe:animate-halo hover:bg-terracotta-dark"
              >
                <Roll>Enviar por WhatsApp</Roll>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-bone text-terracotta transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
                  <Chevron dir={1} />
                </span>
              </button>
              <span className="text-xs text-bone/55">{form.note}</span>
            </motion.div>
          </motion.form>
        </div>
      </section>
      <Footer />
    </main>
  )
}
