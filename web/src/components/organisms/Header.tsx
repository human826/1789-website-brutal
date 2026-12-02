'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Wordmark } from '@/components/Wordmark'
import { NAV } from '@/data/site'

/**
 * HEADER
 *
 * A fixed instrument strip, not a floating navbar. Opaque paper, hard 2px
 * bottom rule, no blur, no shadow, no transparency. Nav items are indexed
 * telemetry — the active route is marked with a hazard-red underscore.
 */
export function Header() {
  const [open, setOpen] = useState(false)
  const path = usePathname()
  const toggle = useRef<HTMLButtonElement>(null)
  const overlay = useRef<HTMLDivElement>(null)

  const isActive = (href: string) =>
    href === '/' ? path === '/' : path.startsWith(href)

  /* Der Kopf steht im Layout und überlebt jeden Seitenwechsel, sein Zustand
     also auch. Geschlossen wurde das Menü nur durch einen Klick in das
     Overlay, durch Escape, den Umschalter und das Aufziehen des Fensters.
     Wer bei offenem Menü die Wortmarke antippte — sie bleibt über dem
     Overlay sichtbar — oder im Browser zurückging, stand auf der neuen Seite
     vor einem offenen Menü, mit ausgeblendetem Inhalt und gesperrtem Scroll.
     Der Abgleich läuft beim Rendern und nicht in einem Effekt: so entsteht
     kein Bild der neuen Seite, auf dem das Menü noch steht. */
  const [seenPath, setSeenPath] = useState(path)
  if (seenPath !== path) {
    setSeenPath(path)
    setOpen(false)
  }

  /* ═══ DAS OFFENE MENÜ ══════════════════════════════════════════════
     Das Overlay trug `role="dialog"` und `aria-modal`, verhielt sich aber
     nicht so: Escape tat nichts, der Fokus blieb hinter dem Menü stehen und
     lief beim Tabben weiter durch die verdeckte Seite, und der Hintergrund
     scrollte mit. Wer es mit der Tastatur öffnete, kam nicht wieder heraus,
     ohne zu raten.

     Gefangen wird der Fokus über den Umschalter und die Punkte des Menüs —
     in dieser Reihenfolge, die auch die des Dokuments ist. Der Umschalter
     gehört dazu, weil er der Schließknopf ist: er steht in der Leiste, die
     über dem Menü sichtbar bleibt, und nicht im Menü selbst.

     Genau deshalb ist `aria-modal` weg. Das Attribut behauptet, alles
     außerhalb sei nicht verfügbar; hier liegt der Weg hinaus aber
     außerhalb. Mit der Behauptung verstecken Vorlese-Programme den einen
     Knopf, den man braucht. Die Rolle bleibt, der Fang sorgt für das
     Verhalten.                                                             */
  useEffect(() => {
    if (!open) return
    const el = overlay.current
    if (!el) return

    const scrollLock = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    /* Blendet Inhalt und Fuß aus, solange das Menü steht — siehe
       `.nav-offen` in der globals.css. */
    document.body.classList.add('nav-offen')

    const ring = () => [
      ...(toggle.current ? [toggle.current] : []),
      ...Array.from(el.querySelectorAll<HTMLElement>('a[href], button')),
    ]

    ring()[1]?.focus()

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
        toggle.current?.focus()
        return
      }
      if (e.key !== 'Tab') return
      const f = ring()
      if (!f.length) return
      const edge = e.shiftKey ? f[0] : f[f.length - 1]
      if (document.activeElement === edge) {
        e.preventDefault()
        ;(e.shiftKey ? f[f.length - 1] : f[0]).focus()
      } else if (!f.includes(document.activeElement as HTMLElement)) {
        e.preventDefault()
        f[0].focus()
      }
    }

    /* Der Umschalter verschwindet ab 861px, das Overlay hat keine
       Medienabfrage. Wer das Menü auf dem Handy öffnet und dann das Fenster
       aufzieht — oder das Gerät dreht — hätte sonst ein offenes Menü ohne
       sichtbaren Schließknopf vor einem ausgeblendeten Inhalt. */
    const desktop = window.matchMedia('(min-width: 861px)')
    const onWide = () => desktop.matches && setOpen(false)
    desktop.addEventListener('change', onWide)
    onWide()

    document.addEventListener('keydown', onKey)
    return () => {
      desktop.removeEventListener('change', onWide)
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = scrollLock
      document.body.classList.remove('nav-offen')
    }
  }, [open])

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          height: 'var(--nav-h)',
          background: 'var(--paper)',
          borderBottom: 'var(--rule-bar)',
        }}
      >
        <div
          className="shell"
          style={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--u3)',
          }}
        >
          {/* The numerals alone — the name is the mark. */}
          <Link
            href="/"
            aria-label="1789 – zur Startseite"
            /* Die Startseite steht nicht in der Leiste — sie hängt an der
               Wortmarke. Ohne das hier wäre sie die eine Seite, die nicht
               sagt, dass man auf ihr ist. */
            aria-current={isActive('/') ? 'page' : undefined}
          >
            <Wordmark size={20} />
          </Link>

          {/* ── Desktop nav ── */}
          <nav className="nav-desk" aria-label="Hauptnavigation">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                data-active={isActive(item.href) || undefined}
                /* Die Markierung war bis zum 01.12.2026 allein die Linie.
                   Wer die Seite vorgelesen bekommt, hörte auf jeder Seite
                   dieselben sieben Punkte, ohne zu erfahren, wo er steht. */
                aria-current={isActive(item.href) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* ── Mobile toggle ── */}
          <button
            ref={toggle}
            className="nav-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={open}
            /* Das Overlay steht nur im Dokument, solange es offen ist. Ein
               Verweis auf eine Kennung, die es nicht gibt, ist ein ungültiger
               IDREF — die Angabe gilt deshalb nur dann. */
            aria-controls={open ? 'hauptmenue' : undefined}
          >
            {open ? '[ X ]' : '[ ≡ ]'}
          </button>
        </div>
      </header>

      {/* ── Mobile overlay ── */}
      {open && (
        <div
          id="hauptmenue"
          ref={overlay}
          className="nav-overlay"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-label="Navigation"
        >
          <nav
            className="shell"
            style={{ paddingTop: 'calc(var(--nav-h) + var(--u6))' }}
          >
            {/* Dieselbe Auszeichnung wie in der Leiste: das Wort der
                aktuellen Seite im Akzent, dazu `aria-current`. Das Menü
                sagte bis zum 01.12.2026 als einziges nicht, wo man ist. */}
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-overlay-link"
                data-active={isActive(item.href) || undefined}
                aria-current={isActive(item.href) ? 'page' : undefined}
              >
                <span className="d3">{item.label}</span>
              </Link>
            ))}
            <Link
              href="/kontakt"
              className="btn btn-red btn-block"
              style={{ marginTop: 'var(--u6)' }}
            >
              Gespräch anfragen <span aria-hidden="true">→</span>
            </Link>
          </nav>
        </div>
      )}

      {/* Spacer so page content clears the fixed strip. */}
      <div style={{ height: 'var(--nav-h)' }} aria-hidden="true" />

      <style>{`
        .nav-desk { display: flex; align-items: center; gap: var(--u3); }
        .nav-link {
          display: inline-flex; align-items: baseline; gap: 6px;
          font-family: var(--font-micro); font-size: var(--t-11);
          font-weight: 500; letter-spacing: var(--track-micro);
          text-transform: uppercase; color: var(--ink);
          padding-bottom: 3px; border-bottom: var(--bar) solid transparent;
          transition: border-color var(--snap), color var(--snap);
        }
        /* Hover und aktive Seite trugen beide eine 2px-Linie, die eine in
           Ink, die andere in Aubergine. Auf elf Pixel Versalien sind die
           beiden Werte nicht zu unterscheiden, und solange der Zeiger in der
           Leiste steht, war nicht mehr zu sehen, auf welcher Seite man ist.

           Die beiden Zustände unterscheiden sich jetzt nicht im Wert
           derselben Linie, sondern in der Art: der Hover bleibt die Linie in
           Ink, wie jede andere Rückmeldung der Seite, und die aktive Seite
           färbt ihr Wort. Aubergine auf Papier misst 9.9:1, der Unterschied
           steht also auch dann, wenn beide zugleich sichtbar sind. */
        @media (hover: hover) {
          .nav-link:hover { border-bottom-color: var(--ink); }
        }
        .nav-link[data-active],
        .nav-link[data-active]:hover {
          color: var(--red);
          border-bottom-color: var(--red);
        }

        .nav-toggle {
          display: none;
          font-family: var(--font-micro); font-size: var(--t-12);
          letter-spacing: var(--track-micro); color: var(--ink);
        }

        .nav-overlay {
          position: fixed; inset: 0; z-index: 99;
          /* Die Lücke unter der Leiste von iOS Safari schließt keine
             Höhenangabe — die Begründung steht bei „.nav-offen“ in der
             globals.css. */
          background: var(--paper);
          overflow-y: auto;
        }
        .nav-overlay-link {
          display: flex; align-items: baseline; gap: var(--u2);
          padding-block: var(--u3);
          border-bottom: var(--rule);
        }
        /* Der Hover bleibt auf dem Handy nach dem Tippen hängen. Da die
           aktuelle Seite denselben Wert trägt, stehen danach zwei Punkte im
           Akzent, und das Menü sagt nicht mehr eindeutig, wo man ist — im
           Simulator gesehen. Die Rückmeldung gilt deshalb nur, wo ein Zeiger
           schweben kann. Die Auszeichnung der aktuellen Seite gilt immer. */
        @media (hover: hover) {
          .nav-overlay-link:hover .d3 { color: var(--red); }
        }
        .nav-overlay-link[data-active] .d3 { color: var(--red); }

        @media (max-width: 860px) {
          .nav-desk { display: none; }
          .nav-toggle { display: block; }
        }
      `}</style>
    </>
  )
}
