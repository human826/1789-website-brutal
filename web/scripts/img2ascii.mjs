/**
 * Photo → tonal ASCII converter for the four "AI und Organisation" cards.
 *
 * Reads source photos from web/art-src/, resizes each to a character grid
 * (correcting for the ~0.5 glyph aspect so the image isn't stretched), maps
 * luminance to a density ramp, and writes the four strings to
 * src/data/aiArt.ts as static data. Tonal shading carries the 3D depth.
 *
 * Run:  node scripts/img2ascii.mjs
 *
 * Drop the sources in web/art-src/ named by slot (any of .jpg/.jpeg/.png/.webp):
 *   processes.*   -> AI in Prozessen     (the blue building apex)
 *   human.*       -> AI und Mensch       (the marble head)
 *   decision.*    -> AI in Entscheidungen(the handshake)
 *   structure.*   -> AI und Strukturen   (Centre Pompidou)
 *
 * ── THE RAMP IS MEASURED, NOT PICKED ──────────────────────────────────────
 * Measured on 02.12.2026 in the browser: each candidate glyph rasterised in
 * JetBrains Mono on the ink ground, mean luminance per 0.6×1.2em cell, read
 * back from a canvas and converted to L*. Two things came out of it.
 *
 * 1. The old ramp " .'^\":;~-=+ox*#%@" was NOT monotonic. Five of sixteen
 *    steps ran backwards — `^`→`"` −1.6, `"`→`:` −3.6, `~`→`-` −8.5,
 *    `o`→`x` −1.6, `x`→`*` −1.7 L* — and two more sat under the just-
 *    noticeable difference (`;`→`~` 0.31, `=`→`+` 0.69). Where the photo got
 *    brighter, the drawing got darker. The ramp below is ordered by the
 *    measurement and every step moves forward:
 *        ' ' 6.7 · '.' 19.0 · ':' 25.1 · '~' 29.2 · '=' 32.2
 *        '*' 37.6 · 'o' 40.9 · '#' 45.4 · '@' 51.2
 *    Nine steps is the ceiling, not a choice: the gap between a space (6.7)
 *    and the lightest mark (19.0) is 12.4 L* and no ASCII glyph falls in it,
 *    and `@` at 51.2 is the brightest there is — a fully covered cell would
 *    be 83.6. Bright areas cannot get bright. Letters would add steps but
 *    read as text, not as texture.
 * 2. Glyph size does not touch tonality: the same L* values came back at
 *    8.59px, 12px and 16px. Size buys spatial detail only. Anyone chasing a
 *    legibility complaint by raising the font size is chasing the wrong
 *    number.
 *
 * ── TONE MAPPING REPLACES PER-PHOTO GAMMA ─────────────────────────────────
 * The old version carried a hand-set gamma and contrast per slot, and two of
 * the four images came out broken anyway: `processes` had 54.5% of its cells
 * on a single character and `decision` 61.7% empty with 0.7% in the top four
 * steps — a photo of a handshake that rendered as almost nothing. Instead of
 * tuning each photo, each photo is now mapped through its own histogram:
 * MIX of the way from the stretched luminance to full equalisation, which
 * spreads any exposure across all nine steps. Full equalisation (MIX = 1)
 * flattens the histogram exactly but amplifies the noise in even ground;
 * 0.65 keeps the photo's own distribution visible. With it, all four images
 * use all nine steps and no slot needs a setting of its own but `invert`.
 */

import sharp from 'sharp'
import { readdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const HERE = dirname(fileURLToPath(import.meta.url))
const SRC = join(HERE, '..', 'art-src')
const OUT = join(HERE, '..', 'src', 'data', 'aiArt.ts')

const COLS = 92 // characters wide; height derives from each image's aspect
const GLYPH_ASPECT = 0.5 // charW / charH — squash rows so circles stay round
const RAMP = ' .:~=*o#@' // measured, monotonic, sparse (dark) -> dense (bright)
const MIX = 0.65 // 0 = the photo's own tones, 1 = a flat histogram
const BLUR = 0.6 // on the character grid, so a single cell is not noise

// Only one control per slot: whether the subject reads bright or dark. The
// gamma and contrast that used to stand here are gone — the histogram does it.
const SLOTS = [
  // apex: invert so the dark building reads bright and the sky falls to black
  { key: 'processes', invert: true },
  { key: 'human', invert: false },
  { key: 'decision', invert: false },
  { key: 'structure', invert: false },
]

function findFile(key) {
  const hit = readdirSync(SRC).find((f) => f.toLowerCase().startsWith(key + '.'))
  return hit ? join(SRC, hit) : null
}

async function toAscii(path, opt) {
  const meta = await sharp(path).metadata()
  const rows = Math.max(1, Math.round(COLS * (meta.height / meta.width) * GLYPH_ASPECT))
  const { data } = await sharp(path)
    .resize(COLS, rows, { fit: 'fill' })
    .grayscale()
    .blur(BLUR)
    .raw()
    .toBuffer({ resolveWithObject: true })

  let vals = Array.from(data, (v) => v / 255)
  if (opt.invert) vals = vals.map((v) => 1 - v)

  // Stretch to the full range first, so a flat photo does not stay flat.
  const lo = Math.min(...vals)
  const hi = Math.max(...vals)
  const stretched = hi > lo ? vals.map((v) => (v - lo) / (hi - lo)) : vals

  // Equalised position of each cell: its rank among all cells.
  const ranks = new Array(vals.length)
  stretched
    .map((v, i) => [v, i])
    .sort((a, b) => a[0] - b[0])
    .forEach(([, i], r) => {
      ranks[i] = r / (vals.length - 1)
    })

  const lines = []
  for (let y = 0; y < rows; y++) {
    let line = ''
    for (let x = 0; x < COLS; x++) {
      const i = y * COLS + x
      const t = stretched[i] * (1 - MIX) + ranks[i] * MIX
      line += RAMP[Math.max(0, Math.min(RAMP.length - 1, Math.round(t * (RAMP.length - 1))))]
    }
    lines.push(line.replace(/\s+$/, ''))
  }
  return lines.join('\n')
}

/** Share of the grid on each ramp step — the check that a photo came out as
 *  an image and not as two tones. Trailing spaces are trimmed per row, so the
 *  missing cells count as the darkest step. */
function histogram(art) {
  const lines = art.split('\n')
  const total = Math.max(...lines.map((l) => l.length)) * lines.length
  const counts = Array(RAMP.length).fill(0)
  for (const ch of lines.join('')) {
    const k = RAMP.indexOf(ch)
    if (k >= 0) counts[k]++
  }
  counts[0] += total - lines.join('').length
  return counts.map((n) => ((n / total) * 100).toFixed(1).padStart(4) + '%')
}

const out = {}
for (const slot of SLOTS) {
  const file = findFile(slot.key)
  if (!file) {
    console.warn(`! missing source for "${slot.key}" — put ${slot.key}.<jpg|png> in web/art-src/`)
    continue
  }
  out[slot.key] = await toAscii(file, slot)
  const rows = out[slot.key].split('\n').length
  console.log(`✓ ${slot.key}: ${rows} rows from ${file.split('/').pop()}`)
  console.log(`  ${RAMP.split('').map((c) => (c === ' ' ? 'sp' : c).padStart(5)).join('')}`)
  console.log(`  ${histogram(out[slot.key]).join('')}`)
}

const order = ['processes', 'human', 'decision', 'structure']
const arr = order.map((k) => JSON.stringify(out[k] ?? ''))
const body = `// GENERATED by scripts/img2ascii.mjs — do not edit by hand.
// Order: 0 Prozesse · 1 Mensch · 2 Entscheidungen · 3 Strukturen
export const AI_ART: readonly string[] = [
  ${arr.join(',\n  ')},
]
`
writeFileSync(OUT, body)
console.log(`\nWrote ${OUT}`)
