import { Fragment } from 'react'
import { motion } from 'framer-motion'
import Footer from '../components/Footer'
import { Chevron, EASE, Roll, SiteLink } from '../components/ui'
import { notice, policy } from '../legal'

/* /tratamiento-de-datos y /aviso-de-privacidad: título, índice (fijo a la izquierda en PC,
   desplegable en celular) y el documento completo. El texto vive en src/legal.js. */

// **negrita**, __cursiva__ y correos como enlace
const inline = (text) =>
  text.split(/(\*\*.+?\*\*|__.+?__|[\w.]+@[\w.]+\w)/g).map((part, i) => {
    if (part.startsWith('**')) return <strong key={i} className="font-semibold">{inline(part.slice(2, -2))}</strong>
    if (part.startsWith('__')) return <em key={i}>{part.slice(2, -2)}</em>
    if (part.includes('@')) {
      return (
        <a key={i} href={`mailto:${part}`} className="underline decoration-ink/40 underline-offset-4 transition-colors hover:text-terracotta-dark">
          {part}
        </a>
      )
    }
    return <Fragment key={i}>{part}</Fragment>
  })

function Block({ b, id }) {
  if (b.h2) {
    return (
      <h2 id={id} className="scroll-mt-[calc(var(--nav-h)+1.5rem)] pt-14 text-[clamp(1.75rem,7vw,2.5rem)] leading-[1.08] first:pt-0 lg:pt-20">
        {b.n && `${b.n}. `}
        {b.h2}
      </h2>
    )
  }
  if (b.h3) {
    return (
      <h3 className="pt-6 font-sans text-lg font-semibold leading-[1.35] tracking-normal">
        {b.n} {b.h3}
      </h3>
    )
  }
  if (b.h4) return <h4 className="pt-2 font-sans font-semibold">{b.h4}</h4>
  if (b.list) {
    // La numeración es la del documento: va escrita, no la pone el navegador
    return (
      <ul role="list" className="flex flex-col gap-3">
        {b.list.map(([mark, ...paras], i) => (
          <li key={i} className="grid grid-cols-[2.25rem_1fr]">
            <span className="font-semibold tabular-nums">{mark === '●' ? '•' : mark}</span>
            <div className="flex min-w-0 flex-col gap-3">
              {paras.map((t) => (
                <p key={t}>{inline(t)}</p>
              ))}
            </div>
          </li>
        ))}
      </ul>
    )
  }
  if (b.table) {
    const [head, ...rows] = b.table
    return (
      <table className="w-full max-w-lg text-left tabular-nums">
        <thead>
          <tr className="border-b border-ink/40">
            {head.map((c) => (
              <th key={c} scope="col" className="py-3 pr-4 font-semibold">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-b border-ink/15">
              {r.map((c) => (
                <td key={c} className="py-3 pr-4">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    )
  }
  return <p>{inline(b.p)}</p>
}

function LegalPage({ ready, title, intro, meta, other, blocks }) {
  const sections = blocks.map((b, i) => ({ ...b, id: `seccion-${i}` })).filter((b) => b.h2)
  const index = (
    <ol role="list" className="flex flex-col gap-2.5 text-sm leading-[1.4]">
      {sections.map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`} className="block py-0.5 text-ink/80 transition-colors hover:text-terracotta-dark">
            {s.n && `${s.n}. `}
            {s.h2}
          </a>
        </li>
      ))}
    </ol>
  )
  return (
    <main id="top" className="overflow-x-clip bg-bone text-ink">
      <header className="px-6 pb-12 pt-[calc(var(--nav-h)+3rem)] md:px-10 lg:pb-20 lg:pt-[calc(var(--nav-h)+5rem)]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 24 }}
          transition={{ duration: 1, ease: EASE, delay: 0.1 }}
        >
          <h1 className="text-[clamp(2.6rem,11vw,4.5rem)] leading-[1] text-sage-deep lg:text-[6vw]">
            {title[0]}
            <br />
            {title[1]}
          </h1>
          <p className="mt-7 max-w-xl text-base leading-[1.6] lg:text-lg">{intro}</p>
          <p className="mt-3 text-sm text-ink/75">{meta}</p>
        </motion.div>
      </header>

      <div className="grid gap-10 px-6 pb-24 md:px-10 lg:grid-cols-12 lg:gap-6 lg:pb-36">
        <details className="border-y border-ink/25 py-4 lg:hidden">
          <summary className="cursor-pointer py-1 font-medium">Contenido</summary>
          <div className="pt-4">{index}</div>
        </details>
        <nav aria-label="Contenido" className="hidden lg:col-span-4 lg:block xl:col-span-3">
          {/* data-lenis-prevent: en pantallas bajas el índice se desplaza por su cuenta */}
          <div data-lenis-prevent className="sticky top-[calc(var(--nav-h)+1.5rem)] max-h-[calc(100svh-var(--nav-h)-3rem)] overflow-y-auto pr-4">
            {index}
          </div>
        </nav>
        <div className="min-w-0 lg:col-span-8 xl:col-span-7 xl:col-start-5">
          <article className="flex flex-col gap-4 text-base leading-[1.7] [overflow-wrap:anywhere]">
            {blocks.map((b, i) => (
              <Block key={i} b={b} id={`seccion-${i}`} />
            ))}
          </article>
          <SiteLink
            href={other.href}
            className="group mt-16 inline-flex items-center gap-4 rounded-full bg-terracotta-dark py-1.5 pl-6 pr-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-bone transition-colors hover:bg-ink"
          >
            <Roll>{other.label}</Roll>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-bone text-terracotta-dark">
              <Chevron dir={1} />
            </span>
          </SiteLink>
        </div>
      </div>
      <Footer />
    </main>
  )
}

export const DataPolicy = ({ ready }) => <LegalPage ready={ready} {...policy} />
export const PrivacyNotice = ({ ready }) => <LegalPage ready={ready} {...notice} />
