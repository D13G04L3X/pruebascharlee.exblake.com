// Huella de cada video (la calcula "npm run imagenes" en src/imagenes.json).
// Va en la URL (?v=…): el servidor guarda los videos en caché mucho tiempo, y si se reemplaza uno con
// el mismo nombre la huella cambia y el navegador baja el nuevo.
// Se lee con import.meta.glob: si el índice aún no existe (p. ej. "npm run revisar" en GitHub, que corre
// antes de "npm run imagenes"), no falla: los videos quedan sin huella.
const indice = Object.values(import.meta.glob('./imagenes.json', { eager: true, import: 'default' }))[0] ?? {}

export const vid = (ruta) => {
  const v = indice[ruta]?.v
  return v ? `${ruta}?v=${v}` : ruta
}
