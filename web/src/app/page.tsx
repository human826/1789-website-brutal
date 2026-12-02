import Link from 'next/link'
import { featuredCases } from '@/data/cases'
import { PHASES, BLICK, WORK, AI_HUMAN_NATIVE } from '@/data/approach'
import { TESTIMONIALS } from '@/data/team'
import { POSTS } from '@/content/labor'
import { tileMeta } from '@/data/labor'
import { laborArt } from '@/data/laborArt'
import { seedFrom } from '@/data/asciiCanvas'
import { AsciiArt } from '@/components/AsciiArt'
import { QUESTIONS } from '@/data/site'
import {
  SectionHead,
  Tape,
  Plate,
  Barcode,
  Emphasis,
  ClosingCta,
} from '@/components/ui'
import { AsciiWaves } from '@/components/AsciiWaves'
import { AiBand } from '@/components/AiBand'
import { LogoBand } from '@/components/LogoBand'
import { PhaseGlyph } from '@/components/PhaseGlyph'
import { Rail } from '@/components/Rail'
import { Tension } from '@/components/Tension'

/* Labor in drei Stufen: der neueste Beitrag groß, daneben die Beiträge mit
   Bild, darunter ein Index.

   Bis zum 27.11.2026 standen hier drei Mockup-Titel fest im Code. Die gibt
   es nicht mehr, und von den achtzehn echten Beiträgen trägt vorerst genau
   einer ein Bild — die übrigen schickt Mary. Der Abschnitt zieht deshalb aus
   den Daten und trägt auch ohne Bilder: die Leitplatte fällt auf das
   Punktfeld mit dem Titel zurück, das Kachelpaar erscheint nur, wenn es
   bebilderte Beiträge gibt, und der Index wird länger, solange es keine
   gibt. Kommen Marys Bilder, ordnet sich das von selbst. */
const LAB_LEAD = POSTS[0]
const LAB_PLATED = POSTS.slice(1)
  .filter((p) => p.image)
  .slice(0, 2)
const LAB_INDEX = POSTS.slice(1)
  .filter((p) => !LAB_PLATED.includes(p))
  .slice(0, LAB_PLATED.length === 2 ? 3 : 5)

export default function Home() {
  return (
    <main id="inhalt">
      {/* GROUNDS — dark opens a chapter, light carries the reading.
          The page tells three chapters: the diagnosis (hero → Blick → Woran
          wir arbeiten), the evidence (Cases → Stimmen), the way (Ansatz →
          Labor). Each opens on the dark ground with one full-bleed statement
          and reads on Alabaster from there. A position statement inside a
          chapter (the AI band) is a dark inset, never a slab of its own.
          One orange slab — what we do — and aubergine once, at the end: the
          call.
          Sequence: D · L O · D L · D L · A                                 */}

      {/* ═══ HERO ═══════════════════════════════════════════════════════════
          A viewport-tall inverted panel: the ASCII flow field is the full
          background, dimmed to a texture; the statement and actions sit in
          front. The hero fills the screen so the 1789 run below it stays off
          the first view and reads as a divider only once you scroll. The
          client marks run along its foot, white on the field.              */}
      <section className="slab-invert hero-sec">
        <div className="hero-bg" aria-hidden="true">
          <AsciiWaves />
        </div>

        <div className="shell hero-fg">
          {/* One line: the lead-in dimmed, the three disciplines in the
              accent brackets. */}
          <p className="eyebrow hero-eyebrow hero-in">
            <span className="hero-kicker">Managementberatung für</span>{' '}
            <span className="eyebrow-br">
              Organizational Strategy // Governance Design // Target Operating
              Model
            </span>
          </p>

          {/* Each sentence holds one line at this measure. The copy is three
              parallel clauses and the red carries the three verbs —
              scheitert / überholt / entscheidet — so the accent marks what the
              sentence turns on rather than falling wherever it breaks. */}
          {/* The verbs stay at the headline's own bold weight (not the thin
              cut used elsewhere) so the red reads over the ASCII texture. */}
          {/* Each sentence is its own block so it can shutter in on its own
              beat (see .hero-line). */}
          <h1 className="d1">
            <span className="hero-line">
              Strategie <span className="d-red">scheitert</span> an Struktur.
            </span>
            <span className="hero-line">
              Struktur <span className="d-red">überholt</span> Strategie.
            </span>
            <span className="hero-line">
              Dazwischen <span className="d-red">entscheidet</span> Organisation.
            </span>
          </h1>

          <div
            className="hero-actions"
            style={{
              marginTop: 'var(--u8)',
              display: 'flex',
              gap: 'var(--u2)',
              flexWrap: 'wrap',
            }}
          >
            <Link href="/kontakt" className="btn btn-red btn-lg">
              Gespräch anfragen <span aria-hidden="true">→</span>
            </Link>
            <Link href="/ansatz" className="btn btn-lg">
              Unser Ansatz <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <LogoBand />
      </section>

      {/* Letterform run, cut off by both viewport edges — the divider between
          the hero and the first section. Below the fold on load. */}
      <div className="bleed" aria-hidden="true">
        <span className="d0">1789—1789—1789—1789</span>
      </div>

      {/* ═══ DER BLICK ══════════════════════════════════════════════════════
          No label strip: the 1789 run above already closes off the hero,
          and the headline opens the argument on its own (the lede beside it is
          cut, Mary 01.12.2026). Three tensions as cards that
          show only the term pair and its verdict — the explanation is behind
          them (see Tension) — and a closing thesis whose three questions
          run on in the ticker.                                              */}
      <section className="slab">
        <div className="shell">
          <div className="g12" style={{ rowGap: 'var(--u6)' }}>
            <div className="c7">
              <h2 className="d2">
                Was heute blockiert,
                <br />
                <span className="d-thin d-wide">
                  hat gestern <span className="d-strike">getragen</span>.
                </span>
              </h2>
            </div>
          </div>

          <div className="hairgrid hairgrid-3 tensions" style={{ marginTop: 'var(--u8)' }}>
            {BLICK.tensions.map((t) => (
              <Tension
                key={t.title[0]}
                title={t.title[0]}
                pair={t.title[1]}
                body={t.body}
                close={t.close}
              />
            ))}
          </div>

          <p className="d3 statement">
            {BLICK.close[0]}
            <br />
            <span className="d-thin">{BLICK.close[1]}</span>
          </p>
        </div>
      </section>

      <Tape items={QUESTIONS} repeat={4} />

      {/* ═══ WORAN WIR ARBEITEN ═════════════════════════════════════════════
          Three perspectives on the same organisation; the AI-Human-Native band
          runs straight under them, across all three. Orange: what 1789 does
          is the page's loudest claim, and it breaks the two light grounds
          the diagnosis would otherwise run across.                        */}
      <section className="slab slab-orange">
        <div className="shell">
          <SectionHead label="Woran wir arbeiten" />

          <div className="g12" style={{ rowGap: 'var(--u6)' }}>
            <div className="c7">
              <h2 className="d2">
                Ordnung entsteht ohnehin.
                <br />
                <span className="d-thin d-wide d-red">
                  Wir machen sie entscheidbar.
                </span>
              </h2>
            </div>
          </div>

          {/* Same card as the tensions: title and lead in front, the paragraph
              behind, the verdict with its toggle.

              Auf Orange stehen Kompartimente dunkel (Patrick, 02.12.2026):
              Fließtext in Ink auf Orange misst 4.9:1 und liest sich über
              mehrere Zeilen schlecht. Die drei Karten und das AI-Band bilden
              deshalb einen dunklen Block; das Orange bleibt die Fläche um
              ihn und trägt Marke, Schlagzeile und Schlusssatz. Die Karten
              kippen damit nicht mehr auf Ink, wenn man sie öffnet — sie
              stehen schon dort. Die Rückmeldung ist der Text, der einfährt,
              und der Umschalter im Akzent.

              Am selben Tag einmal anders versucht: die Texte dauerhaft
              offen. Nachdem Patrick es gesehen hatte, wollte er sie wieder
              beim Überfahren einblenden — auf dem Handy über den
              Umschalter. */}
          <div className="slab-invert" style={{ marginTop: 'var(--u8)' }}>
            <div className="hairgrid hairgrid-3 tensions">
              {WORK.perspectives.map((p) => (
                <Tension
                  key={p.title}
                  title={p.title}
                  lead={p.lead}
                  body={p.body}
                  close={p.close}
                />
              ))}
            </div>

            <AiBand
              label="AI-Human-Native"
              paragraphs={AI_HUMAN_NATIVE.home.paragraphs}
              close={AI_HUMAN_NATIVE.home.close}
              art={2}
            />
          </div>

          <div className="g12 statement">
            <p className="d3 c8">
              {WORK.conclusion[0]}
              <br />
              <span className="d-thin">{WORK.conclusion[1]}</span>
            </p>
            <p className="c4 eyebrow eyebrow-br statement-coda">{WORK.coda}</p>
          </div>
        </div>
      </section>

      {/* ═══ CASES ══════════════════════════════════════════════════════════ */}
      <section className="slab slab-invert">
        <div className="shell">
          <SectionHead
            label="Cases"
            end={
              <Link href="/projekte" className="link">
                Alle Cases <span aria-hidden="true">→</span>
              </Link>
            }
          />

          <h2 className="d2" style={{ marginBottom: 'var(--u8)' }}>
            Organisationen,
            <br />
            die <span className="d-thin d-wide d-red">entschieden</span> haben.
          </h2>

          <div className="g3">
            {featuredCases.map((c) => (
              <Link
                key={c.slug}
                href={`/projekte/${c.slug}`}
                className="card"
                style={{ borderColor: '#2C333B', background: 'var(--stock)' }}
              >
                <Plate
                  src={c.image}
                  alt={c.title}
                  label={c.client}
                  ratio="16 / 10"
                />
                <div className="card-body">
                  <span
                    className="unit"
                    style={{ display: 'block', marginBottom: 'var(--u3)' }}
                  >
                    {c.tags[0]}
                  </span>
                  {/* title is the short label, teaser the full sentence.
                      Setting the teaser as the macro heading put a 25-word
                      sentence in uppercase display type — legible as a shout,
                      not as prose. Each field now sits in its own register. */}
                  <h3 className="d4 h-2l" style={{ marginBottom: 'var(--u3)' }}>
                    {c.title}
                  </h3>
                  <p className="body">{c.teaser ?? c.tagline}</p>
                </div>
                <div className="card-foot" style={{ borderTopColor: '#2C333B' }}>
                  <span className="unit">
                    {c.duration} · {c.scale}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ STIMMEN ════════════════════════════════════════════════════════
          A rail, not a grid: the cards run past the right edge of the shell
          and scroll sideways. Each card leads with the portrait as a
          landscape band, the quote underneath in the macro face.          */}
      <section className="slab">
        <div className="shell">
          <Rail
            label="Stimmen"
            ariaLabel="Stimmen unserer Kunden"
            heading={
              <h2 className="d2" style={{ marginBottom: 'var(--u8)' }}>
                Was unsere Kunden <span className="d-thin d-wide d-red">sagen.</span>
              </h2>
            }
          >
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="stimme">
                <Plate src={t.photo} alt={t.name} ratio="16 / 10" frame={t.frame} />

                <div className="stimme-body">
                  <span className="unit" style={{ display: 'block' }}>
                    {t.company}
                  </span>

                  <blockquote className="stimme-quote">
                    <Emphasis text={t.quote} />
                  </blockquote>

                  <figcaption className="stimme-cap">
                    <span className="data" style={{ color: 'var(--ink)' }}>
                      {t.title ? `${t.name} – ${t.title}` : t.name}
                    </span>
                    {t.caseHref && (
                      <Link href={t.caseHref} className="unit" title={t.caseLabel ?? ''}>
                        <span style={{ color: 'var(--red)' }}>Case ↗</span>
                      </Link>
                    )}
                  </figcaption>
                </div>
              </figure>
            ))}

            {/* The rail ends on its own exit. */}
            <Link href="/projekte" className="pad endcell stimme-end">
              <span className="unit">Weiterlesen</span>
              <span className="d3">
                Alle Cases <span aria-hidden="true">→</span>
              </span>
            </Link>
          </Rail>
        </div>
      </section>

      {/* ═══ UNSER ANSATZ ═══════════════════════════════════════════════════
          Five phases as a strip, left to right. The arrow after each phase
          label carries the sequence — no leading number — and a blueprint
          diagram on top of each cell gives the phase a picture before its
          words. Dark: this opens the third chapter (the way), after the
          diagnosis and the evidence.                                       */}
      <section className="slab slab-invert">
        <div className="shell">
          <SectionHead
            label="Unser Ansatz"
            end={
              <Link href="/ansatz" className="link">
                Den vollständigen Ansatz lesen <span aria-hidden="true">→</span>
              </Link>
            }
          />

          <div className="g12" style={{ rowGap: 'var(--u6)', marginBottom: 'var(--u8)' }}>
            <div className="c7">
              <h2 className="d2">
                Fünf Phasen geben Orientierung,
                <br />
                <span className="d-thin d-wide d-red">
                  ohne die Antwort vorwegzunehmen.
                </span>
              </h2>
            </div>
          </div>

          <div className="hairgrid hairgrid-5">
            {PHASES.map((p, i) => (
              <Link key={p.num} href={`/ansatz#phase-${p.num}`} className="phase">
                <PhaseGlyph index={i} />
                <div className="phase-body">
                  <span className="eyebrow">
                    {p.meta}
                    {i < PHASES.length - 1 && (
                      <span className="phase-next" aria-hidden="true">
                        {' '}
                        →
                      </span>
                    )}
                  </span>
                  <h3 className="phase-title">{p.title}</h3>
                  <p className="body">{p.tagline}</p>
                  <p className="data phase-q">{p.questionShort ?? p.question}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ DENK LABOR ═════════════════════════════════════════════════════
          Three tiers, each a step quieter: the lead piece on a large plate,
          the two that carry a cover on small plates, the index of the rest
          in type only. Open rather than boxed — the plates are framed
          objects, the index is ruled, the gutter between them is air.     */}
      <section className="slab">
        <div className="shell">
          <SectionHead
            label="Labor"
            end={
              <Link href="/labor" className="link">
                Alle Inhalte <span aria-hidden="true">→</span>
              </Link>
            }
          />

          <h2 className="d2" style={{ marginBottom: 'var(--u8)' }}>
            Wo Organisationstheorie
            <br />
            <span className="d-thin d-wide d-red">auf Praxis trifft.</span>
          </h2>

          <div className="lab">
            {/* ── Lead ── */}
            <Link href={`/labor/${LAB_LEAD.slug}`} className="lab-item lab-lead">
              {/* Ohne Bild die Zeichnung des Formats, wie im Mosaik — nicht
                  die Slug-Platte. Die trägt Electric Aqua, und Aqua gehört
                  den AI-Grafiken; als größte Fläche dieses Abschnitts wäre
                  sie der lauteste Fleck der Startseite. */}
              {LAB_LEAD.image ? (
                <Plate src={LAB_LEAD.image} alt={LAB_LEAD.title} note={null} coarse />
              ) : (
                <AsciiArt
                  art={laborArt(LAB_LEAD.format, seedFrom(LAB_LEAD.title))}
                  className="tile-art lab-lead-art"
                />
              )}
              <div className="lab-text">
                <span className="data">
                  {LAB_LEAD.category} · {tileMeta(LAB_LEAD)}
                </span>
                <h3 className="d3">{LAB_LEAD.title}</h3>
                <p className="body">{LAB_LEAD.intro}</p>
                <span className="unit">{LAB_LEAD.people}</span>
              </div>
            </Link>

            <div className="lab-side">
              {/* ── Pair ── Nur, solange es bebilderte Beiträge gibt. */}
              {LAB_PLATED.length > 0 && (
                <div
                  className={LAB_PLATED.length === 1 ? 'lab-pair lab-pair-solo' : 'lab-pair'}
                >
                  {LAB_PLATED.map((it) => (
                    <Link key={it.slug} href={`/labor/${it.slug}`} className="lab-item">
                      <Plate src={it.image} alt={it.title} note={null} />
                      <div className="lab-text">
                        <span className="data">
                          {it.category} · {tileMeta(it)}
                        </span>
                        <h3 className="lab-title">{it.title}</h3>
                        <span className="unit">{it.people}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {/* ── Index ── */}
              <div className="lab-index">
                {LAB_INDEX.map((it) => (
                  <Link key={it.slug} href={`/labor/${it.slug}`} className="row">
                    <div>
                      <span className="data">
                        {it.category} · {tileMeta(it)}
                      </span>
                      <h4 className="lab-row-title">{it.title}</h4>
                      <span className="unit">{it.people}</span>
                    </div>
                    <span className="row-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                ))}
              </div>

              <div className="lab-colophon">
                <Barcode />
                <p className="unit" style={{ marginTop: 'var(--u2)' }}>
                  Podcasts, Essays, Whitepaper und Experimente – was im
                  Hintergrund unserer Arbeit entsteht.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CTA ════════════════════════════════════════════════════════════ */}
      <ClosingCta
        eyebrow="Euer Anlass"
        line1="Was wird bei euch"
        line2="gerade neu verteilt?"
        body="Ein Erstgespräch beginnt selten mit einer fertig formulierten Strukturfrage. Es reicht der Anlass: eine Neuordnung, eine Integration, ein neues Operating Model, AI in der täglichen Arbeit. Wir klären gemeinsam, welches Problem eure Organisation lösen will – und ob unsere Arbeitsweise dafür passt."
        cta="Gespräch anfragen"
      />
    </main>
  )
}
