/* Die öffentliche Adresse der Seite, ohne Schrägstrich am Ende.

   Gesetzt nur im Build für die Hauptdomain (NEXT_PUBLIC_SITE_URL im
   Deploy-Workflow, https://1789innovations.com). Daran hängen drei Dinge:
   ob Suchmaschinen indexieren dürfen (layout.tsx, robots.ts), ob es eine
   Sitemap gibt (sitemap.ts) und gegen welche Adresse Vorschaubilder und
   kanonische Angaben aufgelöst werden (metadataBase).

   Leer heißt: Vorschau oder lokaler Build — noindex, keine Sitemap. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? '').replace(/\/+$/, '')
