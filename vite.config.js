import { writeFileSync } from 'node:fs'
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
      const { rooms } = await import('./src/content.js')
      const pages = ENABLED ?? ['/', '/habitaciones', '/restaurante', '/rooftop', '/experiencias', '/galeria', '/hotel', '/eventos', '/gimnasio', '/contacto', '/tratamiento-de-datos', '/aviso-de-privacidad']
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

export default defineConfig({
  plugins: [react(), tailwindcss(), seoFiles()],
})
