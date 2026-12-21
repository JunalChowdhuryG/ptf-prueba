import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// BASE_PATH: ruta del sitio en GitHub Pages (por ejemplo /mi-repo/). Vacio en local o con dominio propio.
// SITE_URL: URL publica absoluta; se inyecta en las metaetiquetas para redes sociales.
const base = process.env.BASE_PATH || '/'
const siteUrl = (process.env.SITE_URL || '/').replace(/\/?$/, '/')

function siteMeta(): Plugin {
  return { name: 'site-meta', transformIndexHtml: html => html.replaceAll('%SITE_URL%', siteUrl) }
}

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), siteMeta()],
})