// Genera TODOS los videos y fotos del sitio a partir del material del Drive del hotel.
// El material NO va en el repositorio: se pasa la carpeta que contiene estas subcarpetas:
//   FotosCuradas/                       fotos profesionales (habitaciones, Envy, hotel, mezzanine, desayuno)
//   Videos Pmax/                        video institucional 4K y los dos Pmax 1080p
//   NUVOS ABRIL/                        clips 4K verticales (restaurante, gimnasio, barrio, cócteles)
// Uso: node scripts/preparar-medios.mjs "C:/ruta/material" [todo|solo-videos|solo-fotos] [nombre]
//   (nombre: rehace solo los archivos cuyo nombre lo contiene, p. ej. "hero" o "institucional")
// Después: npm run imagenes (convierte las fotos a AVIF/WebP en varios tamaños).
import { execFile } from 'node:child_process'
import { existsSync, mkdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { promisify } from 'node:util'
import sharp from 'sharp'

const run = promisify(execFile)
const [base, modo, nombre = ""] = process.argv.slice(2)
const elegido = (out) => out.includes(nombre)
if (!base || !existsSync(join(base, 'FotosCuradas'))) {
  console.error('Indica la carpeta del material: node scripts/preparar-medios.mjs "C:/.../material"')
  process.exit(1)
}

// ---------- Fuentes ----------
const VIDEO = {
  I: 'Videos Pmax/ABRIL VIDEO INTITUCIONAL/VIDEO INSTITUCIONAL THE CHARLEE.mp4', // 3840x2160, 40 s
  P1: 'Videos Pmax/PMAX 1..mp4', // 1920x1080
  P2: 'Videos Pmax/PMAX 2. .mp4', // 1920x1080
}
const CRUDO = { H: 'Habitación', R: 'Real cook', T: 'TOMAS HOTEL IA', S: 'The Charlee sound like this', G: 'Ultra Gym' }
const crudo = (id) => join(base, 'NUVOS ABRIL', CRUDO[id[0]], id.slice(2) + '.MP4') // 'T/C5387' (vertical 2160x3840)
const F = (p) => join(base, 'FotosCuradas', p)

// ---------- Videos ----------
// Cada video es una o varias tomas [fuente, desde, hasta] (segundos, sin cruzar cortes de edición).
// Escritorio 1920x1080; "-movil" 720x1280 (franja vertical del centro).
const VIDEOS = [
  // Portada del inicio y banner de "El hotel": el institucional completo. En celular sin el logo del inicio y del final.
  { out: 'institucional', crf: 30, tomas: [['I', 0, 40.04]], movil: [['I', 1.66, 36.4]] },
  { out: 'restaurante', tomas: [['I', 2.3, 5.58], ['P2', 1.35, 2.1], ['P2', 15.35, 16.95]] },
  { out: 'rooftop', tomas: [['I', 32.7, 34.6], ['I', 34.72, 36.4], ['P2', 31.88, 33.12]] },
  { out: 'king', tomas: [['I', 20.55, 21.94], ['I', 22.58, 24.24]] },
  { out: 'doble', tomas: [['P2', 3.25, 5.15], ['P2', 5.25, 6.15], ['P2', 10.12, 11.12]] },
  { out: 'acqua', tomas: [['I', 24.85, 26.5], ['P2', 6.25, 8.05]] },
  { out: 'envy', tomas: [['I', 28.4, 30.6], ['P2', 13.05, 14.92]] },
  { out: 'spice-bedrooms', tomas: [['I', 26.6, 28.28], ['P2', 11.2, 11.95], ['P2', 8.15, 9.08]] },
  // Gimnasio: no hay tomas profesionales; clip crudo vertical (yc = centro de la franja 16:9)
  { out: 'gym', tomas: [['G/C5524', 0.5, 8.5]], yc: 0.5 },
]

// ---------- Fotos ----------
// [salida en public/images, fuente, ancho/alto del espacio, posición del recorte]
// fuente: ruta en FotosCuradas | 'I@seg' 'P1@seg' 'P2@seg' (cuadro de video) | 'R:T/C5387@0.1' (clip crudo, 0..1 de su duración)
const ER = 'Envy Rooftop/', HT = 'Hotel/', MZ = 'Mezzanine/', DE = 'Desayuno/Instagram story - '
const FOTOS = [
  // Inicio
  ['hero', 'I@0.4', 1.5], // póster del video institucional
  ['hero-movil', 'I@1.75', 0.5625], // póster del video en celular (vertical, primer cuadro del -movil)
  ['rooftop', ER + 'DSC07506.jpg', 1.5],
  ['galeria-1', HT + 'image 92.jpg', 1.33],
  ['galeria-2', HT + '_ROY1675-Mejorado-NR.jpg', 1.33],
  ['galeria-3', 'Habitacion Envy (Penthouse)/_ROY2142-Mejorado-NR.jpg', 1.5],
  ['galeria-4', ER + 'DSC07493.jpg', 1],
  ['galeria-5', ER + 'Copia de DSC07528.jpg', 1.5],
  ['galeria-6', 'I@15.6', 1.5],
  ['interior-1', HT + '_ROY1508-Mejorado-NR.jpg', 1.47],
  ['interior-2', MZ + 'DSC06192.jpg', 1.5],
  ['interior-3', ER + 'Copia de DSC07537.jpg', 0.75],
  ['interior-4', MZ + 'DSC04959 (1).jpg', 1.34],
  ['interior-5', 'Habitacion Aqua (Jacuzzi)/_ROY2028-Mejorado-NR.jpg', 1.5],
  ['interior-6', MZ + '_ROY1752-Mejorado-NR.jpg', 1.33],
  ['interior-7', HT + '_ROY1704-Mejorado-NR (1).jpg', 1.5],
  ['espacio-1', HT + 'image 92.jpg', 1.78],
  ['espacio-2', HT + '_ROY1704-Mejorado-NR (1).jpg', 1.5],
  ['espacio-3', 'Habitacion Envy (Penthouse)/_ROY2178-Mejorado-NR.jpg', 1.5],
  ['espacio-4', ER + 'DSC07462.jpg', 1.5],
  ['espacio-5', ER + 'DSC07540.jpg', 1.5],
  ['detalle-dia', ER + 'Copia de DSC07502.jpg', 0.8],
  ['detalle-noche', HT + 'eatery1001.jpg', 1.5],
  ['card-1', 'Habitacion Spice (Tepanyaki)/_ROY2244-Mejorado-NR.jpg', 1.33],
  ['card-2', 'Habitacion Doble/_ROY2263-Mejorado-NR.jpg', 1.5],
  ['card-3', 'Habitacion Aqua (Jacuzzi)/_ROY2081-Mejorado-NR.jpg', 0.67],
  // Real Eatery (platos y bebidas: solo existen en los clips crudos)
  ['pages/resto-1', 'I@2.35', 1.33], // póster del video del restaurante
  ['pages/resto-2', 'I@4.6', 1.5],
  ['pages/resto-3', HT + 'eatery909.jpg', 1.5],
  ['pages/resto-4', 'R:R/C5476@0.1', 0.67],
  ['pages/resto-5', 'R:R/C5459@0.367', 1.5],
  ['pages/resto-6', 'R:R/C5450@0.367', 0.67],
  ['pages/resto-7', DE + '212.png', 0.71],
  ['pages/resto-8', 'R:R/C5461@0.367', 0.67],
  ['pages/resto-9', HT + '_ROY1508-Mejorado-NR.jpg', 1.46],
  ['pages/resto-10', 'R:S/C5355@0.367', 1.5],
  ['pages/resto-11', DE + '208.png', 1.5],
  // Envy Rooftop
  ['pages/envy-1', 'I@32.75', 1.5], // póster del video del rooftop
  ['pages/envy-2', ER + 'Copia de DSC07536.jpg', 1.33],
  ['pages/envy-3', ER + 'Copia de DSC07540.jpg', 1.5],
  ['pages/envy-4', 'R:T/C5387@0.1', 1.37],
  ['pages/envy-5', ER + 'Copia de DSC07529.jpg', 1.5],
  ['pages/envy-6', ER + 'Copia de DSC07463.jpg', 1.5],
  ['pages/envy-7', ER + 'Copia de DSC07506.jpg', 1.51],
  ['pages/envy-8', 'R:S/C5370@0.5', 1.65],
  ['pages/envy-9', ER + 'DSC07462.jpg', 1.33],
  ['pages/envy-10', 'R:S/C5386@0.633', 1.5],
  // Experiencias, gimnasio y eventos
  ['pages/exp-2', 'Habitacion Aqua (Jacuzzi)/_ROY2318-Mejorado-NR.jpg', 1.5],
  ['pages/exp-4', ER + 'Copia de DSC07503.jpg', 1.51],
  ['pages/exp-5', 'P1@8.3', 1.5],
  ['pages/exp-6', HT + 'JDVULTGYM021.jpg', 1.5],
  ['pages/exp-7', HT + '_ROY1786-Mejorado-NR.jpg', 1.55],
  ['pages/exp-8', 'R:R/C5493@0.9', 1.5],
  // El hotel
  ['pages/hotel-1', HT + 'image 92.jpg', 0.8],
  ['pages/hotel-2', MZ + 'DSC06190 (2).jpg', 1.33],
  ['pages/hotel-3', MZ + 'DSC09188.jpg', 0.79],
  ['pages/hotel-4', 'I@1.9', 0.75], // póster del banner (video institucional)
  ['pages/hotel-5', 'I@17.4', 1.5],
  ['pages/hotel-6', 'P2@0.6', 1.5],
  ['pages/hotel-7', HT + '_DSC8858.jpg', 1.5],
  ['pages/hotel-8', MZ + 'DSC06192.jpg', 1.33],
  // Habitaciones (foto 1 = portada de la habitación)
  ...['_ROY2289-Mejorado-NR (1)', '_ROY2301-Mejorado-NR', '_ROY2297-Mejorado-NR (1)', '_ROY2055-Mejorado-NR'].map((f, i) => [`rooms/king-${i + 1}`, `Habitacion King (estandar)/${f}.jpg`, 1.5]),
  ...['_ROY2263-Mejorado-NR', '_ROY2270-Mejorado-NR', '_ROY2278-Mejorado-NR', '_ROY2055-Mejorado-NR'].map((f, i) => [`rooms/doble-${i + 1}`, `Habitacion Doble/${f}.jpg`, 1.5]),
  ...['_ROY2028-Mejorado-NR', '_ROY1988-Mejorado-NR', '_ROY2081-Mejorado-NR', '_ROY2318-Mejorado-NR'].map((f, i) => [`rooms/acqua-${i + 1}`, `Habitacion Aqua (Jacuzzi)/${f}.jpg`, 1.5]),
  ...['_ROY2122-Mejorado-NR-2', '_ROY2142-Mejorado-NR', '_ROY2178-Mejorado-NR', '_ROY2197-Mejorado-NR'].map((f, i) => [`rooms/envy-${i + 1}`, `Habitacion Envy (Penthouse)/${f}.jpg`, 1.5]),
  ...['_MG_0469', '_MG_0475', '_ROY2244-Mejorado-NR', '_MG_0519'].map((f, i) => [`rooms/spice-bedrooms-${i + 1}`, `Habitacion Spice (Tepanyaki)/${f}.jpg`, 1.5]),
]

// ---------- Utilidades ----------
const MAX = 2400 // ancho máximo de las fotos (npm run imagenes hace las versiones chicas)
const tmp = join(tmpdir(), 'charlee-medios')
mkdirSync(tmp, { recursive: true })

const duracion = async (f) =>
  Number((await run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f])).stdout)

const enParalelo = async (tareas, n) => {
  const cola = [...tareas]
  await Promise.all(Array.from({ length: n }, async () => { while (cola.length) await cola.shift()() }))
}

// Archivo de imagen (o cuadro de video) del que sale cada foto
const origen = async (src, out) => {
  const v = src.match(/^(I|P1|P2)@([\d.]+)$/)
  const r = src.match(/^R:(.+)@([\d.]+)$/)
  if (!v && !r) return F(src)
  const file = v ? join(base, VIDEO[v[1]]) : crudo(r[1])
  const t = v ? Number(v[2]) : (await duracion(file)) * Number(r[2])
  const png = join(tmp, out.replace(/\//g, '_') + '.png')
  await run('ffmpeg', ['-v', 'error', '-y', '-ss', t.toFixed(3), '-i', file, '-frames:v', '1', png])
  return png
}

const tareasFoto = FOTOS.filter(([out]) => elegido(out)).map(([out, src, ar, pos = 'centre']) => async () => {
  const file = await origen(src, out)
  const img = sharp(file, { limitInputPixels: false }).rotate()
  const { width, height } = await img.metadata()
  const w = Math.min(width, Math.round(height * ar))
  const W = Math.min(MAX, w)
  const dest = `public/images/${out}.jpg`
  mkdirSync(dirname(dest), { recursive: true })
  await img
    .resize({ width: W, height: Math.round(W / ar), fit: 'cover', position: pos })
    .jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toFile(dest)
  console.log('foto ', out)
})

// Filtro por toma: escritorio 16:9 o móvil 9:16
const filtro = (src, movil, yc = 0.5) => {
  if (src.includes('/')) // clip crudo vertical 2160x3840
    return movil ? 'scale=720:1280:flags=lanczos' : `crop=iw:iw*9/16:0:(ih-iw*9/16)*${yc},scale=1920:1080:flags=lanczos`
  return movil ? 'crop=ih*9/16:ih,scale=720:1280:flags=lanczos' : 'scale=1920:1080:flags=lanczos'
}

const video = async ({ out, tomas, yc, crf = 26 }, movil) => {
  const args = ['-v', 'error', '-y']
  tomas.forEach(([src, a, b]) => args.push('-ss', String(a), '-t', (b - a).toFixed(3), '-i', src.includes('/') ? crudo(src) : join(base, VIDEO[src])))
  const f = tomas.map(([src], i) => `[${i}:v]${filtro(src, movil, yc)},fps=30,setsar=1,format=yuv420p[v${i}]`)
  f.push(tomas.map((_, i) => `[v${i}]`).join('') + `concat=n=${tomas.length}:v=1:a=0[out]`)
  const tope = movil ? ['-maxrate', '1500k', '-bufsize', '3000k'] : ['-maxrate', '3500k', '-bufsize', '7000k']
  args.push('-filter_complex', f.join(';'), '-map', '[out]', '-an', '-c:v', 'libx264', '-preset', 'slow',
    '-crf', String(movil ? crf + 2 : crf), ...tope, '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
    `public/videos/${out}${movil ? '-movil' : ''}.mp4`)
  await run('ffmpeg', args)
  console.log('video', out + (movil ? '-movil' : ''))
}
const tareasVideo = VIDEOS.filter((v) => elegido(v.out)).flatMap((v) => [() => video(v, false), () => video({ ...v, tomas: v.movil ?? v.tomas }, true)])

mkdirSync('public/videos', { recursive: true })
if (modo !== 'solo-fotos') await enParalelo(tareasVideo, 3)
if (modo !== 'solo-videos') await enParalelo(tareasFoto, 6)
rmSync(tmp, { recursive: true, force: true })
console.log('Listo. Ahora: npm run imagenes')
