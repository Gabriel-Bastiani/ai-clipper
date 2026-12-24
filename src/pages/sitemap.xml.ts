// Mapa do site para os buscadores: cada página nos três idiomas, mais as legais. Página nova entra em PAGINAS.
import type { APIRoute } from 'astro'
import { LEGAL_DATE } from '../data'
import { LANGS, T, href } from '../i18n'

const PAGINAS = ['/', '/features', '/download', '/support']
const LEGAIS = ['/privacy', '/terms']

export const GET: APIRoute = ({ site }) => {
  const full = (p: string) => new URL(p, site).href
  const urls = PAGINAS.flatMap((p) => {
    const idiomas = [...LANGS.map((l) => [T[l.k].htmlLang, l.k] as const), ['x-default', 'en'] as const]
      .map(([codigo, k]) => `<xhtml:link rel="alternate" hreflang="${codigo}" href="${full(href(k, p))}"/>`).join('')
    return LANGS.map((l) => `<url><loc>${full(href(l.k, p))}</loc>${idiomas}</url>`)
  }).concat(LEGAIS.map((p) => `<url><loc>${full(p)}</loc><lastmod>${LEGAL_DATE}</lastmod></url>`))
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } })
}
