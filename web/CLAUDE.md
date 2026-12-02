# CLAUDE.md — 1789 Website (Brutalist / Dark Horse)

Verbindliche Referenz für alle KI-Assistenten in diesem Repo.

---

## 1. Was das hier ist

Ein **Dark-Horse-Redesign**: dieselben Inhalte wie die Kundenversion, aber ein
komplett neu geschriebenes Design-System im brutalistischen Stil.
Das Repo ist eigenständig: eigenes Remote
(`github.com/patrickkenzler/1789-website-brutal`), keine Verbindung zum
Kundenprojekt. Die vollständige Original-Historie liegt als Bundle unter
`../../1789_Website_ORIGINAL-history.bundle`.

**Stack:** Next.js 16 (App Router), React 19, TypeScript. **Kein Tailwind.**
**Dev:** `npm run dev` · **Build:** `npm run build` (statischer Export nach `out/`)
**basePath:** aus `NEXT_PUBLIC_BASE_PATH`, in Betrieb `/1789-website-brutal` —
lokal also `http://localhost:3000/1789-website-brutal/`
**Live:** https://patrickkenzler.github.io/1789-website-brutal/ (Branch `main`,
Deploy per GitHub Action; `design/elevate` ist der Arbeitsbranch)

---

## 2. Design-System

**Die maßgebliche Spezifikation ist die Seite `/styleguide`** — acht Kapitel,
die die Bausteine live aus dem echten CSS zeigen. `npm run styleguide:pdf`
druckt sie nach `public/1789-designsystem.pdf`. Kurzfassung:

- Archetyp: **Swiss Industrial Print** (helles Substrat), **ausschließlich Monospace**
- Ein Substrat (`--paper` #DDE5E3). Ein Akzent **je Grund**: Aubergine
  (`--red` #5D2A42) auf hell, Molten Orange (`--orange` #F14800) auf dunkel,
  Electric Aqua (`--accent-blue` #00E5FF) nur für die AI-Grafiken.
- Vier Gründe: `.slab` hell, `.slab-invert` dunkel, `.slab-orange` (einmal je
  Seite), `.slab-red` (nur die Schluss-CTA). Dunkel eröffnet ein Kapitel,
  hell trägt das Lesen.
- **Auf Orange stehen Kompartimente dunkel** (Patrick, 02.12.2026): eine Box
  auf `.slab-orange` trägt `.slab-invert`, also Ink-Grund und helle Schrift.
  Fließtext in Ink auf Orange misst 4.9:1 und liest sich über mehrere Zeilen
  schlecht; in der dunklen Insel sind es 9.0:1. Das Orange bleibt die Fläche
  um die Boxen und trägt Marke, Schlagzeile und Schlusssatz. Gilt für die
  drei Karten samt AI-Band auf der Startseite, die drei Datenblätter auf
  /leistungen und die Liste „Übertragbar auf" in den Lesefassungen. Die
  Karten der Startseite können dadurch nicht mehr auf Ink kippen — sie
  stehen schon dort. Ihr Erklärtext fährt weiter beim Überfahren ein, auf
  dem Handy über den Umschalter; Rückmeldung ist der Text selbst und der
  Umschalter im Akzent. Dauerhaft offene Texte waren am selben Tag kurz
  live; nachdem Patrick sie gesehen hatte, wollte er zurück zum Einblenden.
  Wer es erneut versucht, findet die Variante `laid` im Commit ce69f4f.
- Zwei Schriften: **Martian Mono** (Makro, `.d0`–`.d4`), **JetBrains Mono** (alles andere)
- Keine Radien (global per Reset erzwungen), keine Schatten, keine Verläufe
- Kompartimente entstehen durch **Linien**, nicht durch Abstände → `.hairgrid`, `.box`, `hr`
- Eine Linie zeichnet in der Farbe, die ihr Grund führt. `--ink` und `--stock`
  sind derselbe Wert (#11151C), eine Ink-Linie auf dunklem Grund misst also
  1.00:1. Gliedernde Linien (`.strip`, `.statement`, `hr`) nehmen auf dunkel
  `--paper`, auf Aubergine `--red-ink`; Kompartimentkanten (`.box`, `.ruled`,
  `.plate` ohne Bild) bleiben bei den gedämpften Werten #2C333B / #3A424B.
- Bewegung: ein Auftritt (Hero), Rückmeldung in 80 ms, eine Atmosphäre.
  **Keine Scroll-Reveals.**

Das gesamte CSS liegt in **einer** Datei: `src/app/globals.css` (Tokens oben im
`:root`). Es gibt keine CSS-Module, keine zweite Stylesheet-Ebene.

### Live-Spezifikation
`/styleguide` rendert das System als auditierbares Dokument (nicht in der Nav
verlinkt). Dieselbe Seite ist die Quelle des PDFs:

```
npm run build          # Export nach out/
npm run styleguide:pdf # druckt /styleguide nach public/1789-designsystem.pdf
npm run build          # damit das PDF mit ausgeliefert wird
```

Das Skript steuert Chrome über dessen Debug-Protokoll und wartet auf
`document.fonts.ready` — ohne das druckt Chrome in Ersatzschriften.

---

## 3. Struktur

```
src/app/         Routen (alle Server Components bis auf die Filter, s.u.)
src/components/  ui.tsx (Primitives), Wordmark, LegalPage, organisms/{Header,Footer}
src/data/        SÄMTLICHE Texte — site, approach, services, team, legal, cases
                 labor.ts trägt nur noch das Modell, nicht die Beiträge
                 sentences.ts schneidet Beschreibungen an Satzgrenzen (s.u.)
src/content/labor/  ein Labor-Beitrag je Datei, plus index.ts
```

**Seiten importieren Inhalte, sie enthalten keine.** Fehlt ein Text im Datenlayer,
kommt er zuerst dorthin.

Cases haben zwei Tiefen. Die kurze Fassung trägt `gap` / `shift` / `result`,
die Lesefassung trägt `sections` — Kapitel aus Blöcken (Text, Liste, Zitat,
Link, Bild) in der Reihenfolge des Quelldokuments, dazu `summary`, `transfer`, `faq`,
`related` und `close`. `src/app/projekte/[slug]/page.tsx` rendert, was ein Case
hat. Eine Lesefassung wird **verbatim** übertragen, auch wenn sie Angaben im
Bestand korrigiert — sie ist die neuere, abgestimmte Fassung.

### Labor

Ein Beitrag ist **eine Datei** unter `src/content/labor/`, eingetragen in
`index.ts` — einmal als Import, einmal in der Liste. Die Imports stehen
ausdrücklich da und nicht über einen Glob, weil nur so der Compiler jede Datei
prüft. Der Typ `LaborPost` in `src/data/labor.ts` ist damit die
Qualitätssicherung: Fehlt ein Pflichtfeld oder steht in `topics` ein Wort, das
es nicht gibt, bricht `npm run build` ab und nennt Datei und Zeile. Geprüft am
27.11.2026 mit beiden Fehlern.

Vier Kategorien (`CATEGORIES`), elf Themen (`TOPICS`), beide `as const`. Leere
Kategorien erscheinen nicht im Filter — „Werkstatt" hat noch keinen Beitrag.
Podcast-Folgen stehen in einem Fenster der acht neuesten; `pinned` hält eine
Folge darin fest (#146 gehört zum WD-40-Case).

Der Filter auf /labor ist die einzige `'use client'`-Komponente außerhalb von
`/intern`: `LaborMosaic.tsx` trägt Filter und Kacheln zusammen, weil sie sich
einen Zustand teilen. Kein Zustand in der Adresse — beim statischen Export
liest den niemand beim Ausliefern.

Corporate Therapy als Ganzes ist kein Beitrag, sondern `PODCAST_SHOW`: eine
eigene Kachel im Mosaik und eine eigene Route `/labor/corporate-therapy`.
Dort dockt später der Buzzsprout-Feed an.

Die Grundfolge je Seite (Stand nach dem Durchgang): Start `D L O D L D L A`,
Ansatz `D L D L l↓ L l↓ L A` (`l↓` = `.slab-sunk`), Case-Lesefassung
`L L D L D L O L L A`, Labor `L L A`, Labor-Beitrag `L L A`, Leistungen
`L O D A`, Cases `L D A`, Wir `L L D`, Kontakt `D L`. Nie mehr als zwei
helle in Folge, nie zwei dunkle nebeneinander, höchstens ein Orange je Seite.
Die Phasenstrecke auf /ansatz ist die eine bewusste Ausnahme.

Wo eine Folge gleichrangiger Kapitel den Schnitt braucht (die fünf Phasen im
Ansatz), trägt ihn ein Trenner, nicht ein Grundwechsel: eine Phase dunkel zu
setzen würde behaupten, sie wiege schwerer. `Hazard` ist dafür da.

Der Mandantenname steht groß auf dem Cover, nicht als Schildchen in der Ecke
— derselbe Schriftzug wie auf der Platte ohne Bild (`.plate-slug`), über dem
Bild in `--paper` (`.plate-slug-over`), demselben Wert wie der Kacheltitel
darunter. Reines Weiß wäre kontrastreicher, wäre aber der einzige Wert
außerhalb der Palette und stünde eine Stufe über dem Titel, der die Kachel
führt.

Texturen sind in Ink gezeichnet und brauchen auf dunklem Grund ihren eigenen
Wert — `.barcode` und `.hazard` haben ihn jetzt (#AEB8B5, wie die
ASCII-Zeichnungen). Dasselbe gilt für Haarlinien je Grund: hell `--ink-20`,
dunkel `#2C333B`, orange `#C13D06`, alle bei rund 1.44:1.

Die Leistungsseite trägt die Gründe hell · dunkel · orange · aubergine: Kopf
als Kopfpaar (Aussage links, Vorspann rechts), dann das Mandat auf dunklem
Grund, dann die drei Datenblätter auf der einen lauten Fläche der Seite. Die Seite trägt
bewusst keine Zeichnung: zwei Anläufe (eine Platte im Kopf, dann je eine im
Datenblatt) hat Patrick verworfen, sie fügten nichts hinzu. Wer es erneut
versucht, findet den Generator im Commit 9949d29.

Falls doch wieder eine ASCII-Zeichnung gebraucht wird: `.phase-art` ist für
kleine Phasenzellen gemacht (5/4 bei einem 44×16-Raster, Decke bei 12px).
Darin steht eine größere Platte auf 44% ihrer Fläche und wirkt schwach — sie
braucht eine eigene Klasse mit Container und ohne diese Decke.

`src/data/services.ts` trägt die Leistungen als `SERVICES_INTRO` (Seitenkopf und
Mandatsabsatz) und `SERVICES`. Jede Leistung führt den Namen zweigeteilt
(`titleThin` dünn, `titleBold` voll, gestapelt gesetzt), dazu Unterzeile, Text,
`results`, `endpoint`, `fit`, `frame` und `cases` — Case-Slugs mit dem Label aus
dem Dokument. Das Datenblatt der Cases kennt zusätzlich `meta.group` für die
Zeile „Konzern".

Der Spaltensatz hängt an der Menge Prosa: ein Kapitel mit höchstens zwei
Absätzen läuft einspaltig im Lesemaß (`.doc-body-flow`), ab drei Absätzen
zweispaltig. Bild, Aufzählung und Stimme zählen nicht mit — sie brechen ohnehin
beide Spalten. Ein Bildblock ohne `src` ist ein gehaltener Platz: die Platte
fällt auf vertieften Grund mit „Foto folgt" zurück, nicht auf den Aqua-Grund
der Slug-Platte. Liegt das Foto vor, kommen `src` und `alt` dazu, sonst nichts.
Dunkel eröffnet „Der Weg": das Kapitel Strukturdiagnose trägt `ground: 'dark'`,
damit die Kapitelstrecke überhaupt einen Schnitt hat.

Wo ein Dokument eine Ebene über die Kapitel setzt („Der Weg" über
Strukturdiagnose, -entscheidung und -transformation), trägt das Kapitel sie als
`over` — eine Mikrozeile über der Marke, kein zweiter Schriftgrad. Das
Datenblatt kennt neben `scope` und `field` auch `participants` („Beteiligt")
und `services` („Leistungen"); jede Zeile erscheint nur, wo der Case sie hat.
Nennt ein Case unter `related` weniger als drei Nachbarn, füllen die nächsten
Cases das Dreierraster auf.

Die Kapitel stehen als `.doc-ch`: im Rand (4 Spalten, mitlaufend) die
Kapitelmarke, daneben (8 Spalten) die Prosa zweispaltig im Lesemaß. Zitate mit Porträt brechen beide Spalten, Stimmen ohne Bild stehen in
ihrer Spalte. Ein Bildblock nennt sein Seitenverhältnis und ob es die Spalten
bricht; gerendert wird es wie jedes Bild durch `<Plate>`. Bilder stehen am
Anfang eines Kapitels oder direkt hinter einem spaltenbrechenden Element —
mitten im Spaltenfluss stehen sie neben nichts. Figuren tragen ihren Abstand
nur unten; oben sitzt eine Korrektur auf die Versalhöhe des Nachbartextes.

---

## 4. Harte Regeln

1. Deutsche Texte sind **verbatim** zu übernehmen — nie umschreiben, kürzen oder übersetzen.
   Referenz: `../CONTENT_INVENTORY.md`.
   Das gilt auch für die Auszeichnung: was im Quelldokument gleich ausgezeichnet
   ist, wird auf der Seite gleich gesetzt. Alle Absätze eines Kapitels tragen
   dasselbe Register, alle Aufzählungen dasselbe. Gliederung entsteht über
   Gründe, Marken und Raster — nie über einen Schriftgrad, den das Dokument
   nicht hergibt. Kein Vorspann, kein Hervorheben „des wichtigen Absatzes".
2. Nur Klassen verwenden, die in `globals.css` existieren. Keine neuen Farben, keine
   neuen Schriften, kein Tailwind.
3. Abstände ausschließlich über `var(--u)`…`var(--u16)`. Keine px-Literale.
4. Bilder **immer** durch `<Plate>` — jedes Foto wird zum Halbtonraster.
5. Höchstens **ein** `slab-red` pro Seite (in der Regel die Schluss-CTA).
6. Makro-Zeilenabstand nie unter ~1.1: deutsche Umlaute (Ü/Ä/Ö) kollidieren sonst
   mit der Zeile darüber.

---

## 5. Offene Punkte

- [x] **Die ASCII-Rampe ist gemessen, nicht mehr geraten** (02.12.2026).
      Marys Einwand, die Zeichnung in der AI-Box sei schwach zu erkennen,
      trägt — aber weder Schriftgröße noch Kontrast waren die Ursache.
      Gemessen wurde jedes Kandidatenzeichen in JetBrains Mono auf Ink,
      mittlere Leuchtdichte je 0.6×1.2em-Zelle, aus einem Canvas
      zurückgelesen und in L\* umgerechnet:
      - *Die alte Rampe lief streckenweise rückwärts.* Fünf von sechzehn
        Stufen wurden dunkler, wo das Foto heller wurde (`^`→`"` −1.6,
        `"`→`:` −3.6, `~`→`-` −8.5, `o`→`x` −1.6, `x`→`*` −1.7 L\*), zwei
        weitere lagen unter der Wahrnehmungsschwelle. Von 17 Stufen waren
        neun unterscheidbar. Jetzt steht dort `" .:~=*o#@"`, nach der
        Messung sortiert, jede Stufe vorwärts.
      - *Neun Stufen sind die Decke, keine Wahl.* Zwischen Leerzeichen
        (L\* 6.7) und dem hellsten dünnen Zeichen (19.0) klafft eine Lücke
        von 12.4 L\*, die kein ASCII-Zeichen füllt, und `@` ist mit 51.2 das
        hellste überhaupt — eine voll gedeckte Zelle wäre 83.6. **Helle
        Flächen können nicht hell werden.** Buchstaben brächten Stufen,
        läsen sich aber als Text statt als Textur.
      - *Schriftgröße ändert an der Tonwertstaffelung nichts.* Dieselben
        L\*-Werte bei 8.59, 12 und 16px. Größer machen bringt räumliche
        Auflösung, keine Tonwerttrennung. **Wer eine Erkennbarkeitsklage
        über die Schriftgröße lösen will, dreht an der falschen Zahl.**
      - *Zwei der vier Bilder waren am Konverter verunglückt.* `processes`
        trug 54.5 % aller Zellen auf einem einzigen Zeichen, `decision`
        (der Händedruck) war zu 61.7 % leer und hatte 0.7 % in den hellsten
        vier Stufen. Die handgesetzten Gamma- und Kontrastwerte je Foto sind
        deshalb weg; stattdessen läuft jedes Foto über sein eigenes
        Histogramm (65 % Richtung Ausgleich, `MIX` im Skript). Alle vier
        Bilder nutzen jetzt alle neun Stufen, und kein Slot braucht mehr
        eine eigene Einstellung außer `invert`.
      Gemessen und in Ordnung, ohne Änderung: das Hero-Feld rendert mit
      `rgba(221,229,227,.3)` auf 2.35:1 zum Grund und deckt 75 % der Zellen;
      die Schlagzeile darüber fällt selbst auf der hellsten Feldglyphe nur
      von 14.28:1 auf 6.07:1. Die Phasenzeichnung liegt bei 8.99:1 (Feld)
      und 4.94:1 (Akzent). Die AI-Box steht auf dunklem Grund, Aqua auf Ink
      11.89:1 — **nicht** auf Papier, wie ich zwischendurch behauptet hatte.
      Offen daran: `art-src/` steht weiter in `.gitignore` (Zeile 28), die
      vier Quellfotos liegen also nur auf Patricks Rechner und die Bilder
      sind von niemand anderem reproduzierbar. `sharp` ist jetzt immerhin in
      `package.json` deklariert statt nur transitiv von Next mitgebracht,
      und der Lauf heißt `npm run ascii`.
      Nicht gemessen: die Darstellung auf einem echten Gerät. Die
      5.04px-Schrift bei 375px Fensterbreite stammt aus dem Browser-Pane bei
      einfacher Pixeldichte; auf einem iPhone liegen drei Gerätepixel
      darunter. Das gehört in den Simulator.

- [x] **Code-Review vom 02.12.2026 eingearbeitet** (zehn Befunde über die
      zwölf Commits vom 01.12.). Vier davon korrigieren Einträge weiter
      unten in dieser Liste, die als erledigt galten:
      - *Beschreibungen.* Zehn der 18 Labor-Beiträge trugen eine kaputte:
        vier endeten mitten im Namen („… darüber mit Prof."), sechs auf
        zwei Punkten. Ursache war `split('. ')[0] + '.'` auf jeder Seite
        einzeln. Jetzt schneidet `sentences(text, n)` aus
        `src/data/sentences.ts` an echten Satzgrenzen; Kürzel, Initialen und
        Ordnungszahlen beenden keinen Satz. Labor-Beiträge nehmen zwei Sätze
        (die Frage und wer darüber spricht), geprüft an allen 24
        Beschreibungen im Export. **Wer eine Beschreibung braucht, nimmt
        diese Funktion und schneidet nicht selbst.**
      - *`scroll-behavior`.* Die Rücknahme im Reduced-Motion-Block griff
        nie: `smooth` stand ohne Bedingung weiter unten und gewann bei
        gleicher Spezifität. Die Bedingung steht jetzt an der Regel selbst
        (`prefers-reduced-motion: no-preference`).
      - *Sprung zum Inhalt.* `tabIndex={-1}` auf jedem `main` ließ jeden
        Mausklick in den Text den Fokus auf das `main` setzen; der nächste
        Tab sprang auf den ersten Link der Seite und das Fenster von 4528px
        auf 0. Das `main` ist jetzt nur für die Dauer des Sprungs
        fokussierbar (`SkipLink.tsx`, dritte `'use client'`-Komponente
        neben Kopf, Labor-Filter und Kontaktformular). In Chromium geprüft,
        **nicht in Safari** — dort hing der ursprüngliche Grund für das
        Attribut.
      - *`--ink-45` beim Überfahren auf dunkel.* Die Umlegung für den
        vertieften hellen Grund galt auf jedem Grund und drückte die
        Mikrozeile dunkler Kacheln beim Überfahren auf #585D61. Auf dunkel
        bleibt jetzt #8A939A, gemessen 5.19:1 auf der überfahrenen Zelle.
      Dazu: das mobile Menü schließt beim Seitenwechsel (Wortmarke, Zurück
      im Browser), `aria-controls` steht nur bei offenem Menü, der Vorspann
      im Seitenkopf nimmt zwischen 721 und 1024px die ganze Zeile (vorher
      345px neben einer leeren Hälfte), die Vorspänne von /projekte, /wir
      und /kontakt liegen als `LEADS` in `site.ts`, und Markus Röck steht
      im `CONTENT_INVENTORY.md`.
      **Nicht übernommen:** #585D61 als „neue Farbe". Es ist kein Wert der
      Palette, sondern `--ink-45` auf dem vertieften Grund, so wie
      `.slab-invert` denselben Marker auf #8A939A legt — ein Wert je Grund,
      gemessen und begründet. Und die px-Literale älterer Regeln
      (`.card-head`, `.card-foot`, die Leiste im Kopf) bleiben; nur die zwei
      neuen vom 01.12. stehen jetzt auf der Skala.

- [x] Desktop-Durchgang bei 1440×900 (01.12.2026). Behoben: eigene Titel
      je Seite (vierzig Seiten trugen denselben), `aria-current` in der
      Navigation samt eigener Auszeichnung für die aktive Seite,
      `scroll-behavior` im Reduced-Motion-Block (griff nicht, siehe
      Review vom 02.12.), und `--ink-45` auf
      vertieftem Grund (4.02:1 → 4.61:1). Geprüft und in Ordnung: kein
      horizontaler Überlauf auf keiner Seite, Zeilenlänge nirgends über 68
      Zeichen (an den gerenderten Zeilen gemessen, nicht an den
      Absatzkästen — im Zweispaltensatz gibt `getBoundingClientRect` die
      Breite beider Spalten zurück und täuscht 104 Zeichen vor), CLS 0,
      Erstladung 192 KB in 12 Anfragen, `:focus-visible` liegt an,
      Hero-Animation und beide Laufbänder sind gegen Reduced Motion
      abgesichert, die Pfeile der Stimmen-Leiste scrollen genau eine Karte
      und kennen ihre Enden.
- [x] **Kontaktseite umgebaut** (Patrick, 01.12.2026). Das Formular begann
      bei y=1038, unter der Kante eines 900px-Fensters: wer die Seite
      öffnete, sah eine Frage und eine Adresse und musste scrollen, um die
      einzige Handlung der Seite zu finden. Aus drei Abschnitten sind zwei
      geworden — der helle Kopf und das dunkle Band mit Prämisse und Daten
      sind einer, und in ihm steht die Schlagzeile links, Prämisse und
      Datenblatt rechts (das Kopfpaar von /leistungen). Das spart die
      Polsterung eines ganzen Abschnitts und 148 Pixel gestapelte Höhe.
      Erstes Feld jetzt bei 787, drei Felder auf dem ersten Bildschirm.
      Die Grundfolge ist **D L**: dunkel eröffnet das Kapitel, wie auf der
      Startseite, und zwischen diesem Grund und dem dunklen Fuß liegt die
      helle Fläche der Form — zwei dunkle nebeneinander gibt es nicht.
      Der Akzent der zweiten Schlagzeile ist damit Orange statt Aubergine;
      das ist keine neue Farbe, sondern der Akzent, den dieser Grund führt.
- [x] Alle Seitenköpfe tragen jetzt dasselbe Paar (Patrick, 01.12.2026):
      links die Aussage, rechts der Vorspann. `PageHero` setzte ihn bis
      dahin gestapelt unter die Schlagzeile, im Lesemaß von 558px — und
      rechts daneben blieben auf 1440px rund 670px leeres Papier, während
      der Kopf um die Höhe des Vorspanns wuchs. Eine Änderung in
      `ui.tsx` reicht für /ansatz, /labor, /projekte und /wir;
      /leistungen und /kontakt führten die Figur schon.
      Gemessen bei 1440×900, Kopfhöhe vorher → nachher: /labor 463→343,
      /projekte 529→409, /wir 487→346, /ansatz 667→475. Der erste
      Inhalt rückt entsprechend um 120 bis 192 Pixel herauf.
      **Korrektur meiner eigenen Zahlen vom selben Tag:** im ersten
      Durchgang hatte ich 760 / 824 / 895 / 1955 notiert. Der Messwert
      stammte aus einem Selektor, der die erste `.tile` im Dokument
      suchte, nicht den ersten Inhalt nach dem Kopf — auf /ansatz traf
      er eine Zelle weit unten auf der Seite. Richtig waren 675 / 609 /
      754 / 813. **Keine dieser Seiten hatte ihren ersten Inhalt unter
      der Kante** (844 bei 900px Fenster); nur die Kontaktseite hatte
      das, und die ist eigens umgebaut. Die Köpfe waren leer, nicht zu
      tief.
- [x] **Sechs Abstände zeigten auf Marken, die es nicht gibt.** Die Skala
      kennt u, u2, u3, u4, u6, u8, u12, u16 — kein u5, kein u10. Beide
      standen im Code, `var()` fällt dann auf 0 zurück. Sichtbar auf allen
      18 Labor-Beitragsseiten: die Absätze des Haupttextes standen ohne
      Abstand aufeinander, das Bild klebte am Vorspann, und der
      Weiter-Block hatte keinen Schnitt nach oben. Dazu die Zählzeile des
      Labor-Filters, die auf ihrer Linie saß. Ersetzt durch die nächste
      vorhandene Stufe — u6 für Absatzstapel, wie überall sonst im Projekt,
      u8 für die Blockabstände, u4 für die kleinen. Gefunden am 01.12.2026
      beim Umbau der Kontaktseite, als derselbe Fehler mir selbst unterlief.
      **Wer einen Abstand setzt, prüft die Marke gegen `:root`** — ein
      falscher Name fällt nicht auf, er wird einfach null.
- [x] Der Hero-Knopf kommt früher (Patrick, 01.12.2026). Er stand bei
      `animation-delay: 1600ms` und war anklickbar erst ab 1705ms —
      `clip-path` schneidet auch die Trefferfläche weg, der Knopf war
      also nicht nur unsichtbar. Die primäre Handlung der Startseite
      fehlte damit länger, als die Seite zum Laden braucht (457ms).
      Jetzt 1140ms, derselbe Takt, in dem die letzte Schlagzeile
      beginnt: anklickbar ab 1245ms, fertig bei 1560ms, Schlagzeile bei
      1780ms. 460ms früher, und der Auftritt bleibt eine Bewegung.
      **900ms war der erste Versuch und ist verworfen:** im Simulator
      steht dann 460ms lang ein fertiger Knopf über einem Satz, dem die
      dritte Zeile noch fehlt — ein Loch im Schriftblock, das sich wie
      ein Ladefehler liest. Bei 1140ms schreibt sich die Zeile sichtbar,
      während der Knopf steht. Beides im Simulator angesehen, die
      Zeiten mit `getAnimations()` und `elementFromPoint` gemessen.
- [x] Der Labor-Filter hat einen Ausgang (Patrick, 01.12.2026).
      „Auswahl zurücksetzen“ steht rechts neben der Zählzeile, auf derselben
      Linie, und nur dann, wenn gefiltert ist. Es trägt nicht die Form der
      Chips — ein Rahmen daneben läse sich als dreizehnter Wert — sondern
      die Mikrozeile über der Haarlinie. Der Knopf verschwindet mit dem
      Klick, der ihn auslöst; der Fokus wandert deshalb auf den ersten Chip
      statt auf den Seitenanfang. Die alte Begründung im Code (ein
      „Alle“-Knopf wäre nur ein zweiter Weg zum selben Zustand) traf den
      Hinweg, nicht den Rückweg — sie steht korrigiert dort.
- [x] Skip-Link liegt an (Patrick, 01.12.2026). „Zum Inhalt“ ist der erste
      fokussierbare Punkt jeder Seite, unsichtbar bis zum Fokus, dann ein
      gefüllter Knopf über der Leiste. Ziel ist das `main` selbst — nicht
      ein Umschlag darum, damit die Vorlesesoftware beim Ankommen den
      Hauptbereich meldet. Jedes `main` trägt dafür `id="inhalt"`; das
      `tabIndex={-1}` setzt seit dem 02.12. der Sprung selbst und nimmt es
      danach wieder weg (siehe Review oben). Ohne das Attribut nimmt ein
      `main` den Fokus nicht an, und Safari scrollt dann nur. Geprüft: Tab landet auf dem
      Link, der Sprung setzt den Fokus auf `MAIN#inhalt`, der nächste Tab
      auf das erste Bedienelement im Inhalt.
- [x] Das mobile Menü verhält sich wie ein Dialog (Patrick, 01.12.2026).
      Escape schließt und gibt den Fokus an den Umschalter zurück, der
      Fokus läuft im Ring aus Umschalter und Menüpunkten (8 Stationen,
      Tab und Shift-Tab springen an beiden Enden um), und der
      Hintergrund scrollt nicht mehr mit.
      **`aria-modal` ist dabei weg, mit Absicht.** Das Attribut behauptet,
      alles außerhalb sei nicht verfügbar — hier liegt der Schließknopf
      aber außerhalb, in der Leiste, die über dem Menü sichtbar bleibt.
      Mit der Behauptung verstecken Vorlese-Programme genau den Knopf,
      den man braucht. Die Rolle bleibt, den Rest trägt der Fokusfang.
      Das Menü zeichnet jetzt auch die aktuelle Seite aus, wie die
      Leiste: Wort im Akzent plus `aria-current`.
      Dabei im Simulator gesehen und behoben: der Hover blieb nach dem
      Tippen hängen, und da er denselben Wert trägt wie die aktuelle
      Seite, standen danach zwei Punkte im Akzent. Die Rückmeldung gilt
      jetzt nur unter `@media (hover: hover)`.
- [x] Der Streifen unter der iOS-Leiste ist weg (01.12.2026). Am Gerät
      gemessen statt geraten (iPhone 17, iOS 26): innerHeight 714pt,
      100dvh und 100svh ebenfalls 714, 100vh und 100lvh 754,
      screen.height 874. Ein festes Element mit `inset: 0` misst 714;
      mit `bottom: -20vh` misst es 865 — **gezeichnet werden trotzdem
      nur rund 723.** Safari beschneidet feste Elemente am
      Layout-Viewport, deshalb schließt keine Höhenangabe die Lücke.
      Gelöst andersherum: nicht das Menü größer machen, sondern das
      ausblenden, was dort durchscheint. `body.nav-offen > main` und
      `> footer` bekommen `visibility: hidden`, im Streifen steht dann
      der Grund des body — dasselbe Papier wie im Menü.
      Das holt zurück, was mit `aria-modal` aufgegeben wurde:
      `visibility: hidden` nimmt Inhalt und Fuß aus dem Zugriffsbaum
      und aus der Tabfolge. Der Kopf bleibt, dort sitzt der
      Schließknopf.
      Dabei mitgenommen: wird das Fenster bei offenem Menü über 860px
      gezogen, schließt es sich selbst — sonst stünde ein offenes Menü
      ohne sichtbaren Schließknopf vor ausgeblendetem Inhalt.
- [ ] `/intern/svg-morph` ist ein Alt-Werkzeug und noch **nicht** auf das neue
      System umgestellt — einzige Stelle mit Alt-Tokens (terra/sage) und mit
      Klassennamen, die es in `globals.css` nicht gibt. Lag bis 26.11.2026
      unter `/labor/` und stand damit zwischen den redaktionellen Beiträgen.
      Es ist von keiner Seite verlinkt, wird aber statisch mit exportiert und
      bleibt damit öffentlich erreichbar.
- [x] Kurzprofile aller vier stehen (Redaktion Mary, 24.11.2026). Die
      Teamkarten auf /wir tragen bewusst keine Rollen mehr, auch keine
      Titel wie Gründer oder Geschäftsführung. „Co-Host von Corporate
      Therapy“ steht jeweils am Ende des Profils.
- [x] Schreibweise der Namen von Mary bestätigt (23.11.2026): Human Nagafi,
      Patrick Breitenbach, Mary-Jane Bolten, Serap Yılmaz-Dreger. Überall so
      zu schreiben, auch im `CONTENT_INVENTORY.md`.
- [x] Labor neu aufgebaut (Punkt 15, 27.11.2026). Das Mockup ist raus, an
      seiner Stelle stehen Marys 18 Beiträge als je eine Datei, dazu
      `/labor/[slug]`, die Filter nach Kategorie und Thema und die eigene
      Seite für Corporate Therapy. Kein `href="#"` mehr im Export.
- [x] **Datenabfluss im Kontaktformular gestopft** (27.11.2026). Das
      `<form>` hatte kein `action`. Ein Formular ohne Ziel schickt beim
      Absenden ein GET an die eigene Adresse — Name, Organisation, E-Mail
      und der Freitext zur Lage des Absenders standen danach in der
      Adresszeile, im Browserverlauf, im Referrer jeder weiteren Anfrage und
      in den Server-Logs des Hosters. Beim Absender kam eine leere Seite an,
      bei 1789 gar nichts. Live nachgemessen, nicht vermutet.
      Bis es ein Backend gibt, öffnet der Knopf jetzt eine vorbereitete
      E-Mail im Programm des Absenders (`KontaktFormular.tsx`, die einzige
      `'use client'`-Komponente neben dem Labor-Filter). Nichts läuft über
      einen Server, die Nachricht kommt an. Kommt das Backend, ersetzt es
      `onSubmit`; die Felder und ihre Namen bleiben.
- [x] Datenschutzerklärung neu geschrieben (Punkt 14, 27.11.2026). Der
      Bestand nannte Google Analytics und sechs Plugins, die es hier nicht
      gibt. Was jetzt dasteht, ist an der Live-Seite nachgemessen: alle
      Anfragen an eine Adresse, keine Cookies, kein localStorage, Schriften
      aus `_next/static/media`. Elf Abschnitte mit den Pflichtangaben
      (Verantwortlicher, Rechtsgrundlagen, Speicherdauer, Betroffenenrechte,
      Beschwerderecht).
- [ ] Zwei Lücken in der Datenschutzerklärung, beide nicht von mir zu
      schließen: Der Hoster ist bewusst nicht benannt, weil der Entwurf auf
      GitHub Pages liegt und später umzieht — vor dem Launch gehört dort der
      echte Name hin, und bei einem Anbieter außerhalb der EU auch die
      Grundlage der Übermittlung. **Und der Text ist nicht juristisch
      geprüft.** Mary hat das in ihren Notizen ebenfalls angeraten.
- [x] Bilder eingesetzt (Patrick, 27.11.2026). 15 der 18 Beiträge tragen
      jetzt eins: die acht Folgen-Cover, die drei Texte, ZOE, IG Metall,
      S!NN und Freiburg. Alle auf 1440px und 150–590 KB gebracht, nach dem
      Maß des Bestands. Dazu die ZOE-Leseprobe als PDF, verlinkt im Outro.
- [x] Die Folgen tragen jetzt die textfreien Motive (Patrick, 27.11.2026),
      quadratisch geschnitten nach dem Ausschnitt des jeweiligen Covers.
      Damit ist auch die angeschnittene Schrift auf den Kacheln erledigt.
      **Dabei kam ein Fehler von mir heraus:** ich hatte die Cover nach
      ihrer Dateinummer zugeordnet, und die ist gegenüber der Folgennummer
      um eins verschoben, weil für #146 zwei Cover vorliegen (`CT 145` und
      `CT 146` tragen beide „Innovation bei WD-40"). #142 bis #145 trugen
      deshalb kurzzeitig das Motiv der jeweils nächsten Folge. Die
      textfreien Dateien sind nach Thema benannt, die Zuordnung ist damit
      eindeutig. Wer je wieder Cover einsortiert: **die Nummer im
      Dateinamen ist kein Beleg, der Titel im Bild ist einer.**
- [ ] Drei Beiträge haben noch kein Bild: EO Day, zeroG, Hingehört. Dazu
      fehlen die Folien der IG-Metall-Keynote. Was fehlt, steht je Beitrag
      in `mediaPending` — das Feld erscheint nirgends auf der Seite.
- [ ] Der Fotocredit ist nicht entschieden. Die Freiburg-Bilder tragen
      „by_felix_groteloh" im Dateinamen; ich habe das Feld `credit` gebaut
      und den Namen gesetzt, weil Veröffentlichen ohne Nennung die riskante
      Richtung ist. Er steht unter dem Bild auf der Beitragsseite, nicht auf
      der Kachel. Eine Zeile, falls es anders sein soll.
- [x] Beides eingesetzt (Patrick, 27.11.2026). Sven Kalisch trägt das neue
      Porträt, eng auf Kopf und Schultern geschnitten — im Hochformat über
      die ganze Höhe wäre er in der querformatigen Stimmen-Leiste zu klein
      geworden. Das TOM-Diagramm steht im teccle-Case im Kapitel „Der
      Shift", dort wo der Text vom Referenzmodell spricht, und zwar ohne
      Raster: die neue Platten-Variante `.plate-plain` nimmt beide Schirme
      und den Kontrastfilter weg. Nur für Zeichnungen, nie für Fotos.
- [x] Das TOM-Diagramm steht ohne Bildunterschrift (Patrick, 27.11.2026).
      Es bringt seine eigenen Farben und seinen weißen Grund mit und ist
      damit die einzige Stelle der Seite außerhalb der Palette — bewusst so.
      Was die Farben bedeuten, erklärt die Seite nicht; der Alt-Text
      beschreibt nur, was zu sehen ist.
- [ ] Ebenfalls von Mary: die ZOE-Leseprobe als PDF, Fotos zu den
      Resonanz-Beiträgen und die Folien der IG-Metall-Keynote.
- [ ] Keine eingebetteten Player. Das YouTube-Video bei zeroG und die
      Folgen-Player brauchen die Zwei-Klick-Lösung und einen Absatz in der
      Datenschutzerklärung (Punkt 14). Bis dahin verlinken die Beiträge nach
      außen.
- [ ] Der Buzzsprout-Feed ist noch nicht angebunden. Geplant (Patrick,
      27.11.2026): neue Folge wird automatisch Kachel, Play auf der Kachel
      über die Audio-Datei aus dem `enclosure`, dazu ein Ping nach Slack,
      damit jemand die Beschreibung nachschiebt. Der Deploy braucht dafür
      einen `schedule:`-Trigger, er läuft heute nur auf `push: main`.
- [x] Marys neue Überschrift auf /wir ist übernommen (Punkt 11, bestätigt
      Patrick 27.11.2026): „Verschiedene Köpfe, / eine Haltung." statt „Vier
      Köpfe". Sie kam schon mit PR #5 und steht seitdem live; die Zahl fällt
      weg, damit der Text beim Wachsen des Teams nicht nachgezogen werden
      muss.
- [ ] Punkt 9 ist entschieden (Patrick, 27.11.2026): Corporate Therapy
      bekommt eine eigene Kachel, die aus dem Buzzsprout-Feed kommt, und eine
      eigene Seite mit der Beschreibung und den Links auf die Plattformen.
      Play direkt auf der Kachel ist gewünscht. Umsetzung erst beim Deploy,
      nicht im Entwurf. Marys freigegebener Text dafür steht in
      `REDAKTION_LABOR_fuer-Patrick.md`, Abschnitt 4.
      Offen daran: der Feed liefert Titel, Nummer, Datum, Dauer, Beschreibung
      und die Audio-Datei, aber **nicht** Marys redigierten „Aus der
      Folge"-Text. Eine Folge ohne eigene Datei kann deshalb nur eine Kachel
      und eine magere Seite tragen. Das widerspricht Marys Regel, dass der
      Haupttext als Text auf der Seite stehen muss, damit KI-Systeme ihn
      lesen können.
- [ ] **Labor: Repo oder CMS?** Noch nicht entschieden. Stand der Dinge:
      Marys Redaktionsdokument legt je Beitrag rund 16 Felder fest, vier
      Kategorien, zwei Filterdimensionen und einen schema.org-Block. Alle
      Inhalte liegen heute in TypeScript-Dateien unter `src/data/`; es gibt
      kein MDX, kein Zod, kein `content/`-Verzeichnis. Der Deploy läuft auf
      `push: main` und `workflow_dispatch`, ohne `schedule:`.
      Empfehlung: zum Launch **kein** CMS. Die Platzhalter auf /labor stehen
      nicht da, weil ein CMS fehlt, sondern weil Punkt 15 nicht gemacht ist.
      Stattdessen: eine Datei je Beitrag mit Frontmatter unter
      `web/content/labor/`, Schema-Prüfung beim Bauen, Podcast-Folgen aus dem
      Feed. Ein CMS lohnt erst, wenn jemand ohne Patrick veröffentlichen
      können muss. Dann ein Git-basiertes, damit die eine Quelle bleibt.
- [x] Drei Entscheidungen aus Punkt 13 umgesetzt (Patrick, 26.11.2026):
      das Warnband auf /ansatz ist weg, die fünf Phasen wechseln stattdessen
      zwischen Papier und `.slab-sunk`, der vertieften Stufe desselben
      Papiers (1.13:1 an der Kante) — unterscheidbar, ohne eine Phase
      auszuzeichnen. „Wer beauftragt" steht am Ende von /leistungen, die
      Grundfolge ist damit L O D A. Die Case-Zuordnung unter „Aus der
      Praxis" entspricht Marys Liste; alle sechs verlinkten Cases existieren.
- [ ] `Hazard` in `ui.tsx` und `.hazard` in `globals.css` sind seitdem von
      keiner Seite mehr benutzt und stehen auch nicht im Styleguide. Entweder
      in den Styleguide aufnehmen oder streichen.
- [x] Marys Handy-Befunde (Punkt 13) im iOS-Simulator geprüft, Safari auf
      iOS 26, iPhone 17 (26.11.2026). Bilder bei Cases und Stimmen: laden,
      Halbton trägt. Navigation: Menü → Cases führt auf /projekte/. Pfeil im
      Button: innerhalb des Kastens, auch bei 320px in Chromium. Keiner der
      drei Punkte ist reproduzierbar; Marys Beobachtung stammt vom
      24.11.2026, dazwischen liegen mehrere Commits.
- [x] Dabei gefunden und behoben: die dritte Hero-Zeile stand auf dem iPhone
      dauerhaft bei 74.7 % ihrer Box, „Dazwischen entscheidet Organ|isation."
      Ursache war `animation-fill-mode: both` auf dem `hero-wipe`: Safari
      pinnt damit den letzten Schritt von steps(4, end) fest. Jetzt
      `backwards`. **Der Simulator gehört ab sofort zur Prüfung jeder
      Bewegung und jeder Schlagzeile** — Chromium zeigt diese Klasse Fehler
      nicht.
- [x] Der Nachtrag „Die Entscheidung trifft die Organisation." steht links
      an seiner Spaltenkante statt rechtsbündig am Außenrand (Mary,
      Punkt 13). Die eckigen Klammern bleiben als mögliche Restursache für
      den Knopf-Eindruck.
- [ ] Offen aus Punkt 13, Geschmacks- und Textentscheidungen für Patrick und
      Mary: Breite der Wortmarke „1789", ob die
      Einführungstexte rechts bleiben (hängt an Punkt 2), ob „Unser Ansatz"
      auf der Startseite bleibt, Aubergine für die Schluss-CTA, Umbruch in
      den Überschriften, Darstellung der fünf Phasen auf /ansatz, Abstand
      zwischen den Labor-Beiträgen (hängt an Punkt 15), Länge von /ansatz
      auf dem Handy. Die beiden ASCII-Fragen daraus — Kontrast im Hero,
      Erkennbarkeit in der AI-Box — sind gemessen und oben beantwortet.
- [x] Geprüft und **kein** Fehler: die Schluss-CTA ist unten bündig, beide
      Spalten enden exakt auf derselben Linie; der Versatz, den Mary sieht,
      ist die ragged Oberkante (27px). Auf den Lesefassungs-Cases steht die
      Kapitelmarke bewusst im linken Rand und die Prosa bei Spalte 6 — das
      ist die Randspalten-Figur, keine verrutschte Ausrichtung. Die AI-Box
      ist bei 1440×900 genau 400px hoch und passt auf einen Bildschirm;
      Marys „zu hoch" ist nicht reproduzierbar. Ihr zweiter Einwand dazu
      trägt: die ASCII-Grafik darin ist schwach zu erkennen, auf dem Handy
      noch weniger.
- [x] Die Linie unter der Abschnittsmarke ist auf dunklem Grund wieder da
      (Mary Punkt 3, 26.11.2026). Sie war vollständig verschwunden: `.strip`
      zeichnete sie in Ink, und Ink ist derselbe Wert wie der dunkle Grund,
      also 1.00:1. Zehn Stellen auf sieben Seiten. Auf dunkel nimmt sie jetzt
      `--paper` (14.28:1, derselbe Wert wie Ink auf hell), auf Aubergine
      `--red-ink`, bevor dort die erste Marke steht. Mitgenommen: `.statement`,
      `hr`/`.rule`/`.rule-bar` und die bildlose Platte auf dunkel. Die Regel
      steht in Kapitel 05 des Styleguides.
- [x] Newsletter gestrichen (Patrick, 26.11.2026). Es gibt keinen, und das
      Formular auf /labor schickte an eine unvollständige Mailchimp-Adresse
      ohne Listen-Kennung — es nahm Anmeldungen entgegen, die nirgends
      ankamen. Entfernt sind der Abschnitt auf /labor, der Hinweis im
      Labor-Kolophon der Startseite, `NEWSLETTER_ACTION` in `site.ts` und
      die Regel `.lab-newsletter`. An die Stelle auf /labor tritt die
      Schluss-CTA; die Seite war die einzige ohne.
- [ ] Die Schluss-CTA auf /labor trägt „Was wird bei Ihnen / gerade neu
      verhandelt?" — dieselbe Frage wie die H1 der Kontaktseite, und die
      Startseite fragt fast gleich („gerade neu verteilt?"). Dreimal
      dieselbe Konstruktion. /labor braucht von Mary eine eigene Zeile.
- [ ] Die Schluss-CTA wiederholt auf den Lesefassungs-Cases die Aussage des
      Schlusssatzes („beginnt mit dem Gap“). Entweder die stehende Zeile auf
      diesen Seiten ändern oder den Schlusssatz streichen — Textentscheidung.
- [x] Erledigt mit Marys Liste aus Punkt 13 (26.11.2026): das
      Leistungen-Dokument nannte unter „Aus der Praxis" der
      Strukturentscheidung auch Procter & Gamble, Stabsstelle der
      Geschäftsführung — auf Wunsch von der Seite genommen. Marys neue
      Zuordnung führt P&G dort nicht mehr, Dokument und Seite sagen jetzt
      dasselbe. Die Customer Service Organization ist ein anderes Mandat und
      steht weiter bei der Strukturtransformation.
- [ ] Fünf der acht Case-Cover sind **generiert**, nicht fotografiert:
      steuerung-der-personalgewinnung, motivieren-und-entwickeln,
      kohaerente-vision, skalierung-und-qualitaet und
      verbindliche-entscheidungen. Arbeitsmaterial, bis echte
      Fotos da sind. Erzeugt mit `npm run covers` (Flux, Black Forest Labs).
      Echt sind nur wd40.jpg, teccle.jpg und pg.jpg sowie alle Bilder in den
      Kapiteln. Wer sie ersetzt, tauscht nur die Datei.
- [x] Markus Röck steht in den Stimmen auf der Startseite (Patrick,
      01.12.2026): Freigabe liegt vor, das Zitat lautet „Wenn einfache
      Antworten nicht mehr reichen. 1789.“, verlinkt auf den Case
      Personalgewinnung. Die Lesefassung des Cases trägt weiterhin keinen
      Zitatblock — die Stimme steht nur in der Leiste.
      Funktion: **Amtsleiter** (Patrick, 01.12.2026, nachgereicht). In der
      Karte steht nur das Amt — das Haus nennt die Zeile über dem Zitat.
      `title` und `linkedin` bleiben optional — die Karte kommt auch
      ohne Funktion aus, falls eine künftige Stimme keine mitbringt.
      `linkedin` fehlt bei ihm weiterhin und wird nirgends gerendert.
- [x] Sven Kalisch heißt „Gründer und Gesellschafter" (Patrick,
      01.12.2026) — in der Stimmen-Karte, im Inventar und im Zitatblock des
      teccle-Cases. **Eine Stelle bleibt bewusst anders:** der Fließtext im
      Kapitel zur Auszeichnung nennt ihn „Gründer und Geschäftsführer".
      Dort gibt der Satz wieder, wen die Leserschaft der IT-BUSINESS gewählt
      hat; das ist eine Angabe der Zeitschrift, kein Rollenschild von uns.
      Wer das angleicht, ändert eine berichtete Tatsache.
- [ ] Das kurze Zitat reißt ein Loch in die Karte: die Stimmen laufen auf
      gleicher Höhe, und zwei Zeilen stehen neben fünf. Auf dem Handy bleiben
      rund 400px Papier zwischen Zitat und Namenszeile. Entweder ein längeres
      Zitat von Röck oder eine eigene Behandlung kurzer Stimmen.
- [ ] Die Lesefassung der Branddirektion Frankfurt am Main ist ein
      Arbeitsstand. Offen: ob die Informationsebene (Kennzahlen,
      Rückmeldung aus der Ausbildung) beschlossen ist — sonst fällt der
      letzte Punkt der neuen Ordnung weg — und ob die Szene aus dem
      Strategieworkshop öffentlich stehen darf.
- [ ] WTS und greyt tragen die Kurz-Labels des Bestands weiter
      („Motivieren und Entwickeln"), weil die Lesefassungen keine Kachel-Titel
      liefern. Bei greyt ist der Titel auf die Lesefassung gezogen, bei
      Procter & Gamble ebenfalls („Kundennähe durch cross-funktionale Teams"
      statt „Effektivität und Kundennähe durch Dezentralität"). Die Lesefassung
      korrigiert dort außerdem drei Angaben des Bestands: Lead Human Nagafi
      statt Patrick Breitenbach, Dauer zwölf statt neun Monate, Sektor
      Konsumgüter statt Consumer Goods.
- [x] Vier Fehler aus den Lesefassungen sind auf der Seite korrigiert
      (Redaktion Mary, 24.11.2026): greyt „Hieraus verhandelten 1789 und die
      Gründer drei Säulen", Bindestrich als Gedankenstrich durch „–" ersetzt,
      Procter & Gamble „Er verantwortet …" und „in jedem Squad". Die
      Quelldokumente tragen die Fehler noch.
- Gedankenstriche im sichtbaren Text sind Halbgeviertstriche (–), nicht
  Geviertstriche (—). Gilt für alle neuen Texte.
- [x] Kontakt-E-Mail: Footer, Kontaktseite und Impressum tragen
      `hello@1789innovations.com` (Mary, 01.12.2026). Vorher standen dort
      `hello@1789consulting.de`, `hello@1789.consulting` und vorläufig
      `mary-jane@1789innovations.com`. Damit ist auch die Frage nach der
      Eingangsadresse im Footer beantwortet.
- **Anrede: Die Seite duzt, immer im Plural** („Was wird bei euch gerade neu
  verhandelt?"). Kein „Sie", kein „du" (Mary, 01.12.2026). Gilt auch für die
  Datenschutzerklärung. Ausgenommen bleibt, wo „Sie" die Seite meint und
  nicht den Leser — „Sie wird einmal erzeugt" steht so in `legal.ts` und ist
  kein übersehener Rest.
- [ ] Das Impressum führt **keine** Telefonnummer. Marys Redaktion trug dort
      vorläufig ihre private Mobilnummer; welche Nummer öffentlich stehen soll,
      ist offen (Patrick, 26.11.2026). § 5 DDG verlangt keine, die E-Mail
      genügt für die schnelle Kontaktaufnahme — eine Nummer wäre trotzdem
      üblich.
