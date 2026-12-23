import { motion } from 'framer-motion'
import { booking, footer, nav } from '../content'
import { onlyEnabled } from '../site'
import { Chevron, EASE, INOUT, Img, Roll, SiteLink } from './ui'

/* Footer en una tarjeta oscura con profundidad (en celular, todo centrado):
   1. Bloque superior con foto de fondo: frase, subtítulo y botón de reserva.
   2. Columnas: el hotel (logo, dirección, estado) · Explorar (las páginas del menú) · Síguenos · Legal.
   3. Barra final: © y derechos · crédito a ExBlake · volver arriba.
   Detrás de todo, el nombre del hotel enorme y tenue. */

/* El recorte sigue la curva de la tarjeta ("round") y se quita al terminar: un inset() recto dejaba ver la
   sombra en las cuatro esquinas redondeadas como cuñas oscuras */
const frame = {
  hide: { clipPath: 'inset(0% 100% 0% 0% round 36px)' },
  show: {
    clipPath: 'inset(0% 0% 0% 0% round 36px)',
    transitionEnd: { clipPath: 'none' },
    transition: { duration: 1.2, ease: INOUT, delayChildren: 0.55, staggerChildren: 0.05 },
  },
}
const rise = {
  hide: { y: '110%', opacity: 0 },
  show: { y: '0%', opacity: 1, transition: { duration: 0.9, ease: EASE } },
}
const rule = {
  hide: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.7, ease: EASE } },
}

function Rev({ children, className = '', wrap = 'overflow-hidden' }) {
  return (
    <div className={wrap}>
      <motion.div variants={rise} className={className}>
        {children}
      </motion.div>
    </div>
  )
}

const Rule = ({ className = '' }) => <motion.div variants={rule} className={`h-px origin-left bg-bone/15 ${className}`} />

// Páginas del menú
const pages = onlyEnabled(nav)

const icons = {
  Instagram: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  Facebook: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.3v2H7.6v3.3h2.8V22H14V11.8h2.7l.4-3.3H14z" />
    </svg>
  ),
  TikTok: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16.6 2h-3.2v13.3a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.2a6.2 6.2 0 1 0 5.2 6.1V8.6a7.9 7.9 0 0 0 4.4 1.4V6.8A4.6 4.6 0 0 1 16.6 2z" />
    </svg>
  ),
}

function ColTitle({ children }) {
  return <Rev className="mb-4 text-[10px] uppercase tracking-[0.2em] text-sage md:mb-5 md:text-[11px]">{children}</Rev>
}

function LinkList({ title, links, className = '' }) {
  // Con muchas páginas, la lista se reparte en dos columnas y el título queda centrado
  // encima de ambas, entre dos líneas, para que se lea como un solo grupo.
  const two = links.length > 5
  return (
    <div className={className}>
      {two ? (
        <div className="w-fit max-md:mx-auto">
          <Rev className="mb-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-sage md:mb-5 md:text-[11px]">
            <span aria-hidden className="h-px flex-1 bg-sage/40" />
            {title}
            <span aria-hidden className="h-px flex-1 bg-sage/40" />
          </Rev>
          <ul className="grid grid-flow-col gap-x-10 gap-y-2.5 md:gap-y-3" style={{ gridTemplateRows: `repeat(${Math.ceil(links.length / 2)}, auto)` }}>
            {links.map((l) => (
              <li key={l.label}>
                <Rev>
                  <SiteLink href={l.href} className="group inline-block whitespace-nowrap text-sm text-bone/85 transition-colors hover:text-white md:text-[15px]">
                    <Roll>{l.label}</Roll>
                  </SiteLink>
                </Rev>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <>
          <ColTitle>{title}</ColTitle>
          <ul className="flex flex-col gap-2.5 md:gap-3">
            {links.map((l) => (
              <li key={l.label}>
                <Rev>
                  {l.href === '#' ? (
                    /* Enlace aún sin página: texto (un href="#" baja el puntaje SEO de "enlaces rastreables") */
                    <span className="inline-block text-sm text-bone/60 md:text-[15px]">{l.label}</span>
                  ) : (
                    <SiteLink href={l.href} className="group inline-block text-sm text-bone/85 transition-colors hover:text-white md:text-[15px]">
                      <Roll>{l.label}</Roll>
                    </SiteLink>
                  )}
                </Rev>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

/* dark: para páginas oscuras (Envy). El borde exterior toma el color de la página y la tarjeta
   se separa con un filo claro, sin la franja crema entre la última sección y el footer.
   bg: color del borde exterior cuando la última sección es de otro color (p. ej. 'bg-sage-deep'). */
export default function Footer({ dark = false, bg }) {
  const year = new Date().getFullYear()
  return (
    <motion.footer
      id="contacto"
      initial="hide"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      className={`relative z-30 w-full px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:px-5 md:pb-5 md:pt-5 lg:px-8 lg:pb-8 ${bg || (dark ? 'bg-ink' : 'bg-bone')}`}
    >
      <motion.div
        variants={frame}
        className={`relative overflow-hidden rounded-[24px] bg-ink text-bone md:rounded-[36px] ${dark ? 'ring-1 ring-bone/12' : ''}`}
      >
        {/* 1 · Bloque superior con foto */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Img src={footer.image} alt="" className="h-full w-full scale-105 opacity-45" />
            <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/55 to-ink" />
          </div>
          <div className="relative flex flex-col gap-8 px-5 pb-14 pt-8 max-md:items-center max-md:text-center md:px-10 md:pb-14 md:pt-10 lg:flex-row lg:items-end lg:justify-between lg:px-14 lg:pb-16 lg:pt-14">
            <div>
              <Rev wrap="overflow-hidden pb-[0.12em]">
                <h2 className="max-w-[12ch] max-md:mx-auto text-[clamp(2.4rem,11vw,6.5rem)] font-medium leading-[0.95] tracking-[-0.045em] lg:text-[clamp(3rem,6.5vw,6.5rem)]">
                  {footer.tagline}
                </h2>
              </Rev>
              <Rev className="mt-4 max-w-md max-md:mx-auto text-base leading-[1.35] text-bone/75 md:mt-5 md:text-lg">{footer.sub}</Rev>
            </div>
            {/* Margen interno amplio: el halo y la sombra del botón no se cortan (antes se recortaban en celular) */}
            <Rev wrap="-m-12 overflow-hidden p-12 lg:-m-14 lg:mb-8 lg:p-14">
              <SiteLink
                href={booking.href}
                className="group inline-flex items-center gap-4 rounded-full bg-terracotta py-2 pl-6 pr-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-bone transition-[background-color,transform] duration-300 halo hover:scale-[1.03] hover:bg-terracotta-dark md:text-[13px]"
              >
                <Roll>{booking.label}</Roll>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-bone text-terracotta transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
                  <Chevron dir={1} />
                </span>
              </SiteLink>
            </Rev>
          </div>
        </div>

        {/* 2 · Columnas */}
        <div className="relative px-5 md:px-10 lg:px-14">
          <Rule />
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-10 max-md:grid-cols-1 max-md:text-center md:py-14 lg:grid-cols-[1.6fr_1.5fr_0.9fr_1.1fr] lg:gap-10">
            {/* El hotel */}
            <div className="col-span-2 max-md:col-span-1 lg:col-span-1">
              <Rev>
                {/* El logo tiene trazos muy finos ("THE" y "A joyful stay"): se muestra grande y con una sombra blanca
                    de 0.35 px a la derecha y abajo que los engrosa apenas, para que no se pierdan sobre el fondo oscuro */}
                <SiteLink href="/" className="inline-block lg:block" aria-label="The Charlee, inicio">
                  <img
                    src="/images/logos/charlee-footer.svg"
                    alt="The Charlee, a joyful stay"
                    width="367"
                    height="87"
                    className="block h-[68px] w-auto [filter:brightness(0)_invert(1)_drop-shadow(0.35px_0_0_#fff)_drop-shadow(0_0.35px_0_#fff)] md:h-20 lg:h-auto lg:w-full lg:max-w-[21rem]"
                  />
                </SiteLink>
              </Rev>
              <Rev className="mt-5 max-w-[16rem] text-sm leading-[1.5] text-bone/65 max-md:mx-auto">{footer.address}</Rev>
            </div>

            <LinkList title="Explorar" links={pages} className={pages.length > 5 ? 'col-span-2 max-md:col-span-1 lg:col-span-1' : ''} />

            {/* Redes sociales */}
            <div>
              <ColTitle>Síguenos</ColTitle>
              {/* En celular: bloque centrado, pero los íconos alineados entre sí */}
              <ul className="flex flex-col gap-2.5 max-md:mx-auto max-md:w-fit max-md:items-start md:gap-3">
                {footer.follow.map((f) => {
                  // Mientras la red no tenga enlace real ("#"), se muestra como texto y no como enlace roto
                  const Tag = f.href === '#' ? 'span' : 'a'
                  const link = f.href === '#' ? {} : { href: f.href, target: '_blank', rel: 'noopener noreferrer' }
                  return (
                  <li key={f.label}>
                    <Rev>
                      <Tag
                        {...link}
                        className="group inline-flex items-center gap-3 text-sm text-bone/85 transition-colors hover:text-white md:text-[15px]"
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-bone/20 transition-colors duration-300 group-hover:border-bone group-hover:bg-bone group-hover:text-ink">
                          {icons[f.label]}
                        </span>
                        <Roll>{f.label}</Roll>
                      </Tag>
                    </Rev>
                  </li>
                  )
                })}
              </ul>
            </div>

            <div className="col-span-2 max-md:col-span-1 sm:col-span-1">
              <LinkList title="Legal" links={footer.legal} />
            </div>
          </div>

          {/* 3 · Barra final */}
          <Rule />
          <div className="relative z-10 flex flex-col gap-5 py-6 text-[11px] uppercase tracking-[0.14em] text-bone/55 max-md:items-center max-md:text-center md:flex-row md:items-center md:justify-between md:py-8">
            <Rev>
              © {year} The Charlee. {footer.rights}
            </Rev>
            <Rev>
              {footer.credit.prefix}{' '}
              <a
                href={footer.credit.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 font-semibold text-bone transition-colors hover:text-white"
              >
                <Roll className="border-b border-bone/40 group-hover:border-white">{footer.credit.label}</Roll>
                <span aria-hidden className="hidden transition-transform duration-300 md:inline group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  ↗
                </span>
              </a>
            </Rev>
            <Rev>
              <a href="#top" className="group inline-flex items-center gap-3 text-bone transition-colors hover:text-white">
                <Roll>Volver arriba</Roll>
                <span className="flex h-9 w-9 -rotate-90 items-center justify-center rounded-full border border-bone/25 transition-all duration-300 group-hover:border-bone group-hover:bg-bone group-hover:text-ink">
                  <Chevron dir={1} />
                </span>
              </a>
            </Rev>
          </div>
        </div>

        {/* Nombre del hotel enorme y tenue, al fondo. Es decoración: se dibuja con CSS (::before) para que
            los lectores de pantalla y la revisión de contraste no lo tomen como texto */}
        <div
          aria-hidden
          data-text="The Charlee"
          className="pointer-events-none -mt-[3vw] select-none overflow-hidden whitespace-nowrap px-5 text-center text-[14.5vw] font-semibold leading-[0.75] tracking-[-0.06em] text-bone/[0.05] before:content-[attr(data-text)] md:px-10"
        />
      </motion.div>
    </motion.footer>
  )
}
