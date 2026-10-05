/**
 * Fits the hero headline to its column on the server, per locale, so the
 * poster type fills the width without ever wrapping on desktop and without a
 * client-side measure (no layout shift).
 *
 * Advance widths of Mona Sans at the hero's rest setting (wght 800, wdth 118,
 * tracking -0.05em), in thousandths of an em, measured in a browser. Kerning
 * is ignored, so estimates run 1 to 3% wide: that only adds slack.
 */
const ADVANCE: Record<string, number> = {
  a: 647, b: 646, c: 599, d: 647, e: 619, f: 374, g: 624, h: 639, i: 237,
  j: 250, k: 637, l: 237, m: 1014, n: 639, o: 631, p: 646, q: 647, r: 377,
  s: 559, t: 397, u: 640, v: 625, w: 867, x: 643, y: 609, z: 533,
  A: 811, B: 696, C: 775, D: 747, E: 636, F: 604, G: 815, H: 792, I: 254,
  J: 400, K: 763, L: 548, M: 935, N: 797, O: 824, P: 668, Q: 841, R: 728,
  S: 691, T: 646, U: 741, V: 820, W: 1090, X: 808, Y: 774, Z: 651,
  "0": 713, "1": 390, "2": 595, "3": 630, "4": 680, "5": 630, "6": 662,
  "7": 598, "8": 645, "9": 662,
  " ": 158, ".": 189, ",": 195, "!": 225, "?": 550, "'": 162, "’": 194,
  ":": 189, ";": 195, "-": 351, "&": 740, "(": 274, ")": 274, "/": 315,
};
/** Unknown glyphs count as wide, so a surprise character can only add slack. */
const FALLBACK = 760;

/** The photo chip (1.6em) plus its right margin (0.13em), see hero.module.css. */
const CHIP = 1.73;
/** Room for words to swell toward the pointer, on top of the estimator's own. */
const SLACK = 0.12;
/** Phones: about five em per line keeps the type poster-sized but legible. */
const NARROW_MIN = 5.15;

function width(text: string) {
  let total = 0;
  for (const char of text) {
    // Accented letters (ë, ç, é) share the advance of their base letter.
    total += ADVANCE[char] ?? ADVANCE[char.normalize("NFD")[0]] ?? FALLBACK;
  }
  return total / 1000;
}

const round = (value: number) => Math.ceil(value * 100) / 100;

/**
 * Divisors for the headline's font size (font-size = column width / divisor):
 * `wide` for desktop, where each line stays on one line next to the chip;
 * `narrow` for phones and tablets, where the longest word (or the chip with
 * the word glued to it) must fit a line.
 */
export function heroFit(lead: string, tail: string) {
  const leadWords = lead.trim().split(/\s+/);
  const tailWords = tail.trim().split(/\s+/);
  const longest = Math.max(
    ...leadWords.map(width),
    ...tailWords.map(width),
    CHIP + width(tailWords[0] ?? ""),
  );
  return {
    wide: round(Math.max(width(lead.trim()), CHIP + width(tail.trim())) + SLACK),
    narrow: round(Math.max(longest + SLACK, NARROW_MIN)),
  };
}
