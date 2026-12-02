/**
 * UI PRIMITIVES
 *
 * Small, unopinionated pieces the pages assemble from. Everything visual
 * lives in globals.css — these only supply structure and semantics.
 */
import Link from 'next/link'
import type { ReactNode, CSSProperties } from 'react'
import { asset } from '@/data/site'

/* ── SECTION HEAD ─────────────────────────────────────────────────────────
   The spine of every page: index number, label, rule, optional end slot.  */

export function SectionHead({
  label,
  end,
}: {
  label: string
  end?: ReactNode
}) {
  /* A labelled section marker over a heavy rule. Order between sections is
     carried by their sequence on the page and by the headline that follows —
     not by an index number. The `end` slot is for a real action (a link),
     never a count. */
  return (
    <div className="strip">
      <span className="eyebrow">{label}</span>
      {end && <span className="strip-end">{end}</span>}
    </div>
  )
}

/* ── HAZARD TAPE + BARCODE ────────────────────────────────────────────────  */

export function Hazard({ red = false }: { red?: boolean }) {
  return <div className={red ? 'hazard hazard-red' : 'hazard'} aria-hidden="true" />
}

export function Barcode() {
  return <div className="barcode" aria-hidden="true" />
}

/* ── TICKER TAPE ──────────────────────────────────────────────────────────
   Items are duplicated once so the -50% keyframe loops seamlessly. A short
   list is first repeated `repeat` times, so half the track is still wider
   than the widest screen and the loop never shows a gap.                  */

export function Tape({
  items,
  repeat = 1,
}: {
  items: readonly string[]
  repeat?: number
}) {
  const set = Array.from({ length: repeat }, () => items).flat()
  const doubled = [...set, ...set]
  return (
    <div className="tape" aria-label={items.join(' · ')}>
      <div className="tape-track" aria-hidden="true">
        {doubled.map((t, i) => (
          <span className="tape-item" key={i}>
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ── PLATE ────────────────────────────────────────────────────────────────
   Every image is degraded to a halftone dot matrix. No photograph is ever
   shown at full continuous tone. When there is no source, the plate falls
   back to a dot field carrying a unit id.                                 */

export function Plate({
  src,
  alt,
  label,
  coarse = false,
  plain = false,
  ratio,
  frame,
  note = 'Foto folgt',
}: {
  src?: string | null
  alt?: string
  label?: string
  coarse?: boolean
  /** Ohne Punktraster und ohne Kontrastfilter. Nur für Zeichnungen: das
      Raster ist für Halbtöne gemacht und zerlegt feine Linien, der Filter
      verschiebt flache Farben. */
  plain?: boolean
  ratio?: string
  /** Crop override: object-position, and an optional zoom about `origin`. */
  frame?: { position?: string; zoom?: number; origin?: string }
  /** Small note in the corner of an imageless plate — "Foto folgt" where a
   *  photograph is pending; null where the slug is the image (a client name
   *  standing in for a case with no picture). */
  note?: string | null
}) {
  const style: CSSProperties = ratio ? { aspectRatio: ratio } : {}
  const imgStyle: CSSProperties | undefined = frame
    ? {
        objectPosition: frame.position,
        transform: frame.zoom ? `scale(${frame.zoom})` : undefined,
        transformOrigin: frame.origin,
      }
    : undefined

  /* No source: the plate becomes a typographic slug rather than a blank dot
     field. A missing portrait was reading as four large empty textures with
     the initials set at 10px in the corner — the placeholder has to carry the
     identity at plate scale, or the grid looks broken rather than pending. */
  if (!src) {
    /* Ohne Namen ist die Platte kein Ersatz für das Bild, sondern der Platz,
       den es bekommt: vertiefter Grund statt Aqua, kein Slug, nur der Vermerk
       in der Ecke. So steht im Kapitel eine ruhige Reserve und nicht die
       lauteste Fläche der Seite. */
    const reserved = !label

    return (
      <div
        className={`plate dotfield${reserved ? ' plate-reserved' : ''}${coarse ? ' plate-coarse' : ''}`}
        style={style}
        aria-hidden="true"
      >
        {/* Initials set at plate scale; a name or a word a step smaller, so
            "Procter & Gamble" wraps into the plate instead of out of it. */}
        {label && (
          <span className={`plate-slug${label.length > 6 ? ' plate-slug-word' : ''}`}>
            {label}
          </span>
        )}
        {note && (
          <span
            className="unit"
            style={{ position: 'absolute', left: 12, bottom: 10 }}
          >
            {note}
          </span>
        )}
      </div>
    )
  }

  return (
    <div
      className={`plate${coarse ? ' plate-coarse' : ''}${plain ? ' plate-plain' : ''}`}
      style={style}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(src)} alt={alt ?? ''} loading="lazy" style={imgStyle} />
      {/* Der Name steht auf dem Cover, nicht als Schildchen in der Ecke:
          derselbe Schriftzug wie auf der Platte ohne Bild, nur im hellen
          Wert. Die Cover sind dunkle Bilder, und das Halbtonraster liegt
          ohnehin darüber — es nimmt dem Foto die Spitzen, auf denen sonst
          Buchstaben zerfielen. */}
      {label && (
        <span
          className={`plate-slug plate-slug-over${label.length > 6 ? ' plate-slug-word' : ''}`}
        >
          {label}
        </span>
      )}
    </div>
  )
}

/* ── EMPHASIS ─────────────────────────────────────────────────────────────
   Resolves the **…** markers carried in the testimonial source strings.   */

export function Emphasis({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('**') && p.endsWith('**') ? (
          <strong key={i}>{p.slice(2, -2)}</strong>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  )
}

/* ── CLOSING CTA ──────────────────────────────────────────────────────────
   The single hazard-red slab each page is allowed.                        */

export function ClosingCta({
  eyebrow,
  line1,
  line2,
  body,
  cta,
  href = '/kontakt',
}: {
  eyebrow: string
  line1: string
  line2: string
  body?: string
  cta: string
  href?: string
}) {
  return (
    /* Two columns: the statement holds the left, the supporting copy and the
       action hold the right and sit on the baseline of the headline block.
       Stacked in one column, the body's 62ch measure left half the red field
       empty and the button stranded at the bottom-left corner. */
    <section className="slab slab-red" style={{ borderBottom: 0 }}>
      <div className="shell">
        <div className="g12" style={{ rowGap: 'var(--u6)', alignItems: 'end' }}>
          <div className="c7">
            <span className="eyebrow eyebrow-br" style={{ marginBottom: 'var(--u4)' }}>
              {eyebrow}
            </span>
            <h2 className="d1">
              {line1}
              <br />
              <span className="d-thin">{line2}</span>
            </h2>
          </div>

          <div className="c5">
            {body && (
              <p className="body-lg" style={{ marginBottom: 'var(--u6)' }}>
                {body}
              </p>
            )}
            <Link href={href} className="btn btn-lg">
              {cta} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── PAGE HERO ────────────────────────────────────────────────────────────
   Vast negative space, one oversized headline, a hard rule underneath.    */

export function PageHero({
  line1,
  line2,
  body,
}: {
  line1: string
  line2?: string
  body?: string
}) {
  return (
    <header className="slab" style={{ paddingTop: 'calc(var(--nav-h) + var(--u8))' }}>
      <div className="shell">
        {/* Das Kopfpaar: links die Aussage, rechts der Vorspann.

            Gestapelt stand der Vorspann bis zum 01.12.2026 unter der
            Schlagzeile, im Lesemaß von 558px — und rechts daneben blieben
            auf 1440px rund 670px leeres Papier, während der Kopf um die
            Höhe des Vorspanns wuchs. Nebeneinander ist er so hoch wie seine
            Schlagzeile, und die Breite trägt etwas.

            Dieselbe Figur führen /leistungen und /kontakt schon; mit diesen
            vier Seiten tragen alle sechs Köpfe jetzt denselben Satz.

            Keine Seitenmarke über der Schlagzeile: die Navigation zeigt den
            aktiven Punkt bereits an, und der Titel darunter sagt dasselbe
            noch einmal. Die Marken innerhalb der Seiten bleiben — die
            benennen Abschnitte, nicht die Seite. */}
        <div className="g12" style={{ alignItems: 'start', rowGap: 'var(--u6)' }}>
          <div className="c7">
            <h1 className="d1">
              {line1}
              {line2 && (
                <>
                  <br />
                  <span className="d-thin d-red">{line2}</span>
                </>
              )}
            </h1>
          </div>

          {body && (
            <div className="c4 s9 lede hero-lede">
              <p className="body-lg">{body}</p>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
