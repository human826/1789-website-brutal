import { POSTS, activeCategories, activeTopics } from '@/content/labor'
import { LABOR_LEDE, TOPICS } from '@/data/labor'
import { PageHero, ClosingCta } from '@/components/ui'
import { LaborMosaic } from '@/components/LaborMosaic'
import type { Metadata } from 'next'

/* ═══ LABOR ════════════════════════════════════════════════════════════════
   Hier stand bis zum 27.11.2026 ein Mockup: dreizehn erfundene Beiträge,
   drei Formate, von denen zwei nicht existierten, und eine Archivnotiz mit
   erfundenen Zahlen. Ersetzt durch Marys achtzehn echte Beiträge, die als
   je eine Datei unter `src/content/labor/` liegen.

   Der Abschnitt „Formate" ist ersatzlos weg: außer Corporate Therapy gab es
   keines davon. Der Podcast steht jetzt als eigene Kachel im Mosaik und hat
   eine eigene Seite.

   Grundfolge hell, Akzent — der Filter braucht die helle Fläche, und eine
   zweite Fläche hätte das Mosaik geteilt, das als eines liest.             */

export const metadata: Metadata = {
  title: 'Labor',
  description: LABOR_LEDE,
}

export default function LaborPage() {
  const categories = activeCategories()
  const topics = activeTopics(TOPICS)

  return (
    <main id="inhalt" tabIndex={-1}>
      <PageHero line1="Wo Theorie" line2="auf Praxis trifft." body={LABOR_LEDE} />

      {/* Ohne Marke und Leiste: das Mosaik folgt direkt auf den Seitenkopf
          (Mary, 01.12.2026). Die Filterzeile trägt den Abschnitt jetzt
          selbst — sie sagt mit „18 Beiträge", was hier steht, und eine
          Marke darüber hätte das ein zweites Mal gesagt. */}
      <section className="slab">
        <div className="shell">
          <LaborMosaic posts={POSTS} categories={categories} topics={topics} />
        </div>
      </section>

      <ClosingCta
        eyebrow="Euer Anlass"
        line1="Was wird bei euch"
        line2="gerade neu verhandelt?"
        body="Ein erstes Gespräch ist zum Zuhören da. Was daraus folgt, entscheiden wir danach gemeinsam."
        cta="Gespräch anfragen"
      />
    </main>
  )
}
