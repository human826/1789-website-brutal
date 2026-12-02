/* ═══ SITE-KONSTANTEN ══════════════════════════════════════════════════════
   Navigation, Kontakt, Kunden. Alle Texte verbatim aus dem Bestand.        */

export const NAV = [
  { label: 'Ansatz',     href: '/ansatz'     },
  { label: 'Leistungen', href: '/leistungen' },
  { label: 'Cases',      href: '/projekte'   },
  { label: 'Labor',      href: '/labor'      },
  { label: 'Wir',        href: '/wir'        },
  { label: 'Kontakt',    href: '/kontakt'    },
] as const

export const CONTACT = {
  /** Kontaktseite */
  mail:       'hello@1789innovations.com',
  /** Footer — dieselbe Eingangsadresse wie die Kontaktseite */
  mailFooter: 'hello@1789innovations.com',
  city:       'Frankfurt am Main',
  country:    'Deutschland',
  instagram:  'https://instagram.com',
  linkedin:   'https://de.linkedin.com/company/1789-consulting',
} as const

/** Vorspänne der Seitenköpfe. Sie standen als Konstante in der jeweiligen
    Seite, der von /kontakt sogar zweimal von Hand getippt — einmal im Absatz,
    einmal gekürzt als Beschreibung. Jede Seite liest ihren jetzt hier, und
    die Beschreibung ist sein Anfang (`sentences`). */
export const LEADS = {
  projekte:
    'Jedes Engagement beginnt mit einer ehrlichen Diagnose des Gaps. Hier folgt eine Auswahl an Herausforderungen, Vorgehen und Ergebnissen echter Projekte.',
  wir:
    '1789 besteht aus einem kleinen, interdisziplinären Team. Wir arbeiten als Partner, nicht als Lieferant – und stehen jedem Mandat persönlich gegenüber. Unser Büro in Frankfurt am Main dient als Ort der Begegnung, als Werkstatt und als Studio.',
  kontakt:
    'Ein erstes Gespräch ist zum Zuhören da. Wir wollen verstehen, was bei euch in Bewegung ist und wer darüber verhandelt. Was daraus folgt, entscheiden wir danach gemeinsam.',
} as const

export const FOOTER_CLAIM =
  'Zwischen Strategie und Wirklichkeit liegt eine Lücke. Wir arbeiten in ihr.'

export const FOOTER_PAGES = [
  { label: 'Ansatz',     href: '/ansatz'     },
  { label: 'Cases',      href: '/projekte'   },
  { label: 'Leistungen', href: '/leistungen' },
  { label: 'Labor',      href: '/labor'      },
  { label: 'Wir',        href: '/wir'        },
] as const

export const LEGAL = [
  { label: 'Impressum',  href: '/impressum'  },
  { label: 'Datenschutz', href: '/datenschutz' },
] as const

/** Kunden & Partner — Wortmarken, im Tape als reine Typo gesetzt. */
export const CLIENTS = [
  'Procter & Gamble',
  'Schwäbisch Hall',
  'Stadt Freiburg',
  'WTS',
  'Metro Digital',
  'Gelsenwasser',
  'PwC',
  'Mercedes-Benz Group',
  'WD-40',
  'greyt',
  'teccle group',
] as const

/** Die drei Fragen, mit denen der Blick schließt — Lauftext im Ticker. */
export const QUESTIONS = [
  'Wer entscheidet?',
  'Was wird neu verteilt?',
  'Was soll bestehen bleiben?',
] as const

/** Bildpfad-Präfix für statischen Export (GitHub Pages / Unterverzeichnis). */
export const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${p}`
