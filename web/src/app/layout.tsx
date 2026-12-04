import type { Metadata } from 'next'
import { Martian_Mono, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/organisms/Header'
import { Footer } from '@/components/organisms/Footer'
import { SkipLink } from '@/components/SkipLink'
import { SITE_URL } from '@/data/siteUrl'

/**
 * MACRO — Martian Mono.
 * Variable wght (100–800) + wdth (75–112.5). The width axis is what makes a
 * monospace usable at display scale: narrowed to 75–87.5 the glyphs fuse into
 * solid architectural blocks instead of sprawling across the measure.
 */
const martian = Martian_Mono({
  variable: '--font-martian',
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
})

/**
 * MICRO — JetBrains Mono. Everything else: body, telemetry, labels, data.
 */
const jet = JetBrains_Mono({
  variable: '--font-jet',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  /* Jede Seite trug bis zum 01.12.2026 denselben Titel. In der Leiste, im
     Verlauf, in den Lesezeichen und in jeder Vorschau in Slack oder LinkedIn
     waren damit vierzig Seiten nicht voneinander zu unterscheiden. Die
     Vorlage hängt den Namen an, was die Seite selbst setzt; `default` gilt
     nur, wo eine Seite nichts setzt — auf der Startseite. */
  title: {
    default: '1789 – STRUCTURE / STRATEGY / GAP',
    template: '%s – 1789',
  },
  description:
    'Structure · Strategy · Gap Consulting. Wir begleiten Organisationen durch Wandel – strukturell, strategisch, wirksam.',

  /* Indexierung hängt an SITE_URL (siehe src/data/siteUrl.ts). Nur der Build
     für 1789innovations.com setzt sie; dort sind Kundennamen, Testimonials und
     Impressum freigegeben (Human, 04.12.2026). Jede andere Kopie — die
     Vorschau auf GitHub Pages, lokale Builds — bleibt noindex, damit keine
     zweite Fassung der Seite in den Suchergebnissen steht. */
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  robots: SITE_URL
    ? { index: true, follow: true }
    : {
        index: false,
        follow: false,
        nocache: true,
        googleBot: { index: false, follow: false },
      },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={`${martian.variable} ${jet.variable}`}>
      <body>
        <SkipLink />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
