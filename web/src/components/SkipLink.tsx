'use client'

/* ═══ SPRUNG ZUM INHALT ════════════════════════════════════════════════════
   Der erste fokussierbare Punkt jeder Seite. Ohne ihn tabbt man sich überall
   erst durch sieben Navigationspunkte, bevor der Inhalt beginnt — auf der
   Startseite stehen 53 fokussierbare Elemente. Unsichtbar, bis ihn jemand
   mit der Tastatur erreicht. Das Ziel ist das `main` selbst, nicht ein
   Umschlag darum: so meldet die Vorlesesoftware beim Ankommen den
   Hauptbereich.

   Ein `main` nimmt von sich aus keinen Fokus an, und Safari scrollt den
   Sprung dann nur, ohne den Fokus mitzunehmen. Am 01.12.2026 trug deshalb
   jedes `main` dauerhaft `tabIndex={-1}`. Das hatte eine Nebenwirkung, die
   mit dem Sprung nichts zu tun hat: ein Element mit tabindex nimmt den Fokus
   auch bei jedem Mausklick in seinen Text. Wer in Kapitel fünf in einen
   Absatz klickte und Tab drückte, landete auf dem ersten Link der Seite, und
   das Fenster sprang von 4528px auf 0 zurück — gemessen am 02.12.2026.

   Das `main` ist deshalb nur für die Dauer des Sprungs fokussierbar: der
   Klick setzt das Attribut, übergibt den Fokus, und beim Verlassen fällt es
   wieder ab. Ohne Skript bleibt der gewöhnliche Anker auf `#inhalt`.       */
export function SkipLink() {
  return (
    <a
      href="#inhalt"
      className="skip-link"
      onClick={() => {
        const main = document.getElementById('inhalt')
        if (!main) return
        main.setAttribute('tabindex', '-1')
        main.focus()
        main.addEventListener('blur', () => main.removeAttribute('tabindex'), {
          once: true,
        })
      }}
    >
      Zum Inhalt
    </a>
  )
}
