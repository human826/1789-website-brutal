/* ═══ SÄTZE ════════════════════════════════════════════════════════════════
   Die Beschreibung einer Seite ist der Anfang ihres Vorspanns, nicht ein
   zweiter, eigens geschriebener Text. Dafür muss der Anfang an einer
   Satzgrenze enden.

   Bis zum 02.12.2026 schnitt jede Seite selbst, mit `split('. ')[0] + '.'`.
   Das hält einen Punkt mit Leerzeichen für ein Satzende und hängt in jedem
   Fall einen Punkt an. Zehn der 18 Labor-Beiträge trugen deshalb eine
   kaputte Beschreibung: vier endeten mitten im Namen („… darüber mit
   Prof."), sechs auf zwei Punkten („… der ARD.."), weil ihr Vorspann mit
   einer Frage beginnt und der Schnitt erst am Ende des Textes griff.

   Ein Satz endet hier auf Punkt, Frage- oder Ausrufezeichen, wenn danach ein
   Großbuchstabe, eine Ziffer oder ein Anführungszeichen beginnt oder der
   Text aus ist. Kein Satzende ist der Punkt hinter einem Kürzel, hinter
   einer Initiale („Wolfgang M.") und hinter einer ein- oder zweistelligen
   Zahl („am 1. Dezember") — eine Jahreszahl am Satzende zählt dagegen.     */

const KUERZEL = new Set([
  'Prof', 'Dr', 'Nr', 'St', 'Co', 'Inc', 'Mr', 'Mrs', 'Ms',
  'ca', 'bzw', 'vgl', 'inkl', 'usw', 'etc', 'ggf', 'evtl', 'vs',
  'z', 'u', 'a', 'd', 'h',
])

/** Die ersten `count` Sätze von `text`, unverändert und mit ihrem eigenen
    Satzzeichen. Hat der Text weniger Sätze, kommt er ganz zurück. */
export function sentences(text: string, count: number): string {
  let end = 0
  let found = 0
  const grenze = /[.?!]+[“”"»]?(?=\s+[A-ZÄÖÜ„«"0-9]|\s*$)/g

  for (const m of text.matchAll(grenze)) {
    const at = m.index ?? 0
    if (m[0].startsWith('.')) {
      const wort = text.slice(0, at).match(/([A-Za-zÄÖÜäöüß]+|\d+)$/)?.[1] ?? ''
      if (KUERZEL.has(wort)) continue
      if (/^[A-ZÄÖÜ]$/.test(wort)) continue
      if (/^\d{1,2}$/.test(wort)) continue
    }
    end = at + m[0].length
    found += 1
    if (found === count) break
  }

  return found ? text.slice(0, end) : text
}
