import { CONTACT } from '@/data/site'
import { KontaktFormular } from '@/components/KontaktFormular'
import { SectionHead } from '@/components/ui'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Kontakt',
  description:
    'Ein erstes Gespräch ist zum Zuhören da. Wir wollen verstehen, was bei euch in Bewegung ist und wer darüber verhandelt.',
}

export default function KontaktPage() {
  return (
    <main id="inhalt" tabIndex={-1}>
      {/* ═══ KOPF ═══════════════════════════════════════════════════════════
          Die Seite hatte drei Abschnitte: heller Kopf, dunkles Band mit
          Prämisse und Daten, helle Fläche mit der Form. Bei 1440×900 begann
          das Formular damit bei y=1038 — unter der Kante. Wer die
          Kontaktseite öffnete, sah eine Frage und eine Adresse, und musste
          scrollen, um die einzige Handlung der Seite zu finden.

          Kopf und Band sind jetzt einer. Das spart die Polsterung eines
          ganzen Abschnitts, und der Grund folgt dabei der Regel des Systems:
          dunkel eröffnet ein Kapitel. Die Folge der Seite ist D L, und
          zwischen diesem Grund und dem dunklen Fuß liegt die helle Fläche
          der Form — zwei dunkle nebeneinander gibt es nicht.

          Der Akzent in der zweiten Zeile wird damit Orange statt Aubergine.
          Das ist keine neue Farbe, sondern der Akzent, den dieser Grund
          führt; `.slab-invert` legt `--red` dafür um.

          Kein eigener PageHero mehr: der trägt Text über die halbe Breite
          und nichts daneben. Hier steht die Schlagzeile links, Prämisse und
          Datenblatt rechts — das Kopfpaar, wie es /leistungen führt. */}
      <header
        className="slab slab-invert"
        style={{ paddingTop: 'calc(var(--nav-h) + var(--u8))' }}
      >
        <div className="shell">
          {/* Keine Seitenmarke über der Schlagzeile — die Navigation zeigt
              den aktiven Punkt bereits an. */}
          <div className="g12" style={{ rowGap: 'var(--u6)', alignItems: 'start' }}>
            <div className="c6">
              <h1 className="d1">
                Was wird bei euch
                <br />
                <span className="d-thin d-red">gerade neu verhandelt?</span>
              </h1>
            </div>

            {/* Prämisse und Datenblatt stehen neben der Schlagzeile, nicht
                darunter: gestapelt kosten sie 148 Pixel Höhe, die das
                Formular unter die Kante drücken. Nebeneinander trägt die
                rechte Spalte 228 Pixel gegen die 198 der Schlagzeile — die
                beiden halten sich die Waage, und der Kopf ist 120 Pixel
                flacher. */}
            <div className="c5 s8">
              <p className="body-lg">
                Ein erstes Gespräch ist zum Zuhören da. Wir wollen verstehen, was
                bei euch in Bewegung ist und wer darüber verhandelt. Was daraus
                folgt, entscheiden wir danach gemeinsam.
              </p>

              <dl className="readout" style={{ marginTop: 'var(--u4)' }}>
                <dt>E-Mail</dt>
                <dd>
                  <a href={`mailto:${CONTACT.mail}`}>{CONTACT.mail}</a>
                </dd>
                <dt>Standort</dt>
                <dd>
                  {CONTACT.city}
                  <br />
                  {CONTACT.country}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </header>

      {/* ═══ ANFRAGE ════════════════════════════════════════════════════════
          Die Form bleibt hell: ihre Felder sind auf den vertieften Grund
          gebaut, und für den dunklen gibt es dafür keine Variante.        */}
      <section className="slab" style={{ borderBottom: 0 }}>
        <div className="shell">
          <SectionHead
            label="Erstgespräch"
            end={<span className="unit">{CONTACT.city}</span>}
          />

          <div className="g12">
            <div className="c7 s4">
              <div className="box regmark pad">
                <span className="eyebrow" style={{ marginBottom: 'var(--u6)' }}>
                  Anfrage
                </span>

                <KontaktFormular mail={CONTACT.mail} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
