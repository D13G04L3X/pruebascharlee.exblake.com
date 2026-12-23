import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/* robots.txt y sitemap.xml según el dominio.
   - Por defecto (pruebascharlee…) se publica public/robots.txt tal cual: "Disallow: /", para que
     Google NO indexe el sitio de pruebas. Eso es lo que hace que Lighthouse marque SEO ~66 aquí.
   - En el dominio real, publica con:  SITIO_URL=https://thecharlee.com INDEXAR=si npm run build
     y se generan un robots.txt que permite indexar y el sitemap.xml con las páginas activas. */
function seoFiles() {
  let outDir = 'dist'
  return {
    name: 'charlee-seo-files',
    apply: 'build',
    configResolved(c) {
      outDir = c.build.outDir
    },
    async closeBundle() {
      const site = process.env.SITIO_URL?.replace(/\/$/, '')
      if (!site || process.env.INDEXAR !== 'si') return
      const { ENABLED } = await import('./src/site.js')
      // Slugs de las habitaciones leídos del texto de content.js (importarlo aquí, fuera de Vite, falla por el JSON)
      const rooms = [...readFileSync('src/content.js', 'utf8').matchAll(/room\('([\w-]+)'/g)].map((m) => ({ slug: m[1] }))
      const pages = ENABLED ?? ['/', '/habitaciones', '/restaurante', '/rooftop', '/experiencias', '/galeria', '/hotel', '/eventos', '/contacto', '/tratamiento-de-datos', '/aviso-de-privacidad']
      const urls = [...pages]
      if (pages.includes('/habitaciones')) urls.push(...rooms.map((r) => `/habitaciones/${r.slug}`))
      const today = new Date().toISOString().slice(0, 10)
      writeFileSync(
        join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
          urls.map((u) => `  <url><loc>${site}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
          `\n</urlset>\n`,
      )
      writeFileSync(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)
      console.log(`SEO: robots.txt (indexable) y sitemap.xml con ${urls.length} páginas para ${site}`)
    },
  }
}

/* Portada más rápida (LCP). La app es una SPA: la foto de portada y el código del inicio solo se piden
   cuando el JavaScript principal ya cargó y corrió. Este bloque, en el <head> de index.html, los pide desde
   el primer momento, solo si se abre el inicio ("/"): la foto (vertical en celular, horizontal en
   computador, con las mismas URLs que usa <Img>, para que no se baje dos veces) y el JS de la página Home. */
function portadaTemprana() {
  return {
    name: 'charlee-portada-temprana',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle) return html
        const indice = JSON.parse(readFileSync('src/imagenes.json', 'utf8'))
        const srcset = (src) => {
          const m = indice[src]
          if (!m) return null
          const base = src.replace(/^\/images\//, '/_img/').replace(/\.[^.]+$/, '')
          const v = m.v ? `?v=${m.v}` : ''
          return m.anchos.map((w) => `${base}-${w}.avif${v} ${w}w`).join(', ')
        }
        const links = []
        const movil = srcset('/images/hero-movil.jpg')
        const pc = srcset('/images/hero.jpg')
        const foto = (set, media) => ({ rel: 'preload', as: 'image', type: 'image/avif', imagesrcset: set, imagesizes: '100vw', media, fetchpriority: 'high' })
        if (movil && pc) links.push(foto(movil, '(max-width: 767px)'), foto(pc, '(min-width: 768px)'))
        else if (pc) links.push(foto(pc, 'all'))
        const home = Object.values(ctx.bundle).find((c) => c.type === 'chunk' && c.facadeModuleId?.endsWith('src/pages/Home.jsx'))
        if (home) {
          const principal = Object.values(ctx.bundle).find((c) => c.type === 'chunk' && c.isEntry)?.fileName
          for (const js of [home.fileName, ...home.imports.filter((i) => i !== principal)]) links.push({ rel: 'modulepreload', href: '/' + js })
        }
        if (!links.length) return html
        const script = `<script>if(location.pathname==='/'){${JSON.stringify(links)}.forEach(function(a){var l=document.createElement('link');for(var k in a)l.setAttribute(k,a[k]);document.head.appendChild(l)})}</script>`
        return html.replace('<script type="module"', `${script}\n    <script type="module"`)
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoFiles(), portadaTemprana()],
})
