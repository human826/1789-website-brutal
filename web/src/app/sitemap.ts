import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/data/siteUrl'
import { cases } from '@/data/cases'
import { POSTS } from '@/content/labor'

export const dynamic = 'force-static'

/* Alle öffentlichen Seiten, mit Schrägstrich am Ende wie im Export
   (trailingSlash: true). Impressum und Datenschutz fehlen bewusst — sie
   tragen selbst noindex. /styleguide und /intern sind nicht öffentlich und
   werden beim Deployment gar nicht erst hochgeladen. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_URL) return []

  const paths = [
    '/',
    '/ansatz/',
    '/leistungen/',
    '/projekte/',
    ...cases.map((c) => `/projekte/${c.slug}/`),
    '/labor/',
    '/labor/corporate-therapy/',
    ...POSTS.map((p) => `/labor/${p.slug}/`),
    '/wir/',
    '/kontakt/',
  ]

  return paths.map((p) => ({ url: `${SITE_URL}${p}` }))
}
