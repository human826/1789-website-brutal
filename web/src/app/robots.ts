import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/data/siteUrl'

export const dynamic = 'force-static'

/* Ersetzt public/robots.txt, das alles gesperrt hat. Auf der Hauptdomain
   offen mit Verweis auf die Sitemap, überall sonst weiter gesperrt. */
export default function robots(): MetadataRoute.Robots {
  if (!SITE_URL) {
    return { rules: { userAgent: '*', disallow: '/' } }
  }
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
