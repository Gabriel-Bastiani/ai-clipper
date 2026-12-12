// Site público do AI Clipper (Astro, páginas estáticas). Vercel publica a pasta dist.
import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: process.env.SITE_URL || 'https://ai-clipper-nine-pearl.vercel.app',
  build: { format: 'file' }, // gera privacy.html e terms.html: os links antigos continuam valendo
  vite: { plugins: [tailwindcss()] },
})
