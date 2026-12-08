// FORME brand geometry: the single source of truth for the logo.
// Used by the React <Logo> component and by scripts/generate-brand.mjs.
// The idea: the "O" of FORME is a ring made of three arcs. One ecosystem, three solutions.

const f = (n) => Number(n.toFixed(3));

/**
 * Three arcs that together form a ring with three gaps.
 * The arcs are centred at 12, 4 and 8 o'clock (AutomateHQ, MarketLoop, RouteX).
 * @param {number} cx centre x
 * @param {number} cy centre y
 * @param {number} r radius of the stroke centre line
 * @param {number} gap gap length measured along the centre line
 * @returns {string[]} three SVG path strings
 */
export function ringArcPaths(cx, cy, r, gap) {
  const gapAngle = gap / r;
  const span = (Math.PI * 2) / 3 - gapAngle;
  return [0, 1, 2].map((i) => {
    const centre = -Math.PI / 2 + (i * Math.PI * 2) / 3;
    const a0 = centre - span / 2;
    const a1 = centre + span / 2;
    const x0 = f(cx + r * Math.cos(a0));
    const y0 = f(cy + r * Math.sin(a0));
    const x1 = f(cx + r * Math.cos(a1));
    const y1 = f(cy + r * Math.sin(a1));
    return `M${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y1}`;
  });
}

// ---- Wordmark: monoline geometric letters, cap height 36, stroke 4 ----
const GAP = 8;
const STROKE = 4;

const LETTER_F = (x) => `M${x + 2} 2V38M${x} 4H${x + 22}M${x + 2} 20H${x + 18}`;
const LETTER_R = (x) =>
  `M${x + 2} 2V38M${x} 4H${x + 12}A9 9 0 0 1 ${x + 12} 22H${x + 2}M${x + 10} 22L${x + 24.25} 41`;
const LETTER_M = (x) => `M${x + 2} 2V38M${x + 32} 2V38M${x + 1.2} 0L${x + 17} 28L${x + 32.8} 0`;
const LETTER_E = (x) => `M${x + 2} 2V38M${x} 4H${x + 22}M${x + 2} 20H${x + 18}M${x} 36H${x + 22}`;

const xF = 0;
const xO = xF + 22 + 6; // ring, 36 wide (tighter: F is open on the right)
const xR = xO + 36 + GAP;
const xM = xR + 24 + GAP;
const xE = xM + 34 + GAP;
const WORDMARK_WIDTH = xE + 22;

export const WORDMARK = {
  width: WORDMARK_WIDTH,
  height: 40,
  stroke: STROKE,
  letters: [LETTER_F(xF), LETTER_R(xR), LETTER_M(xM), LETTER_E(xE)].join(""),
  ring: ringArcPaths(xO + 18, 20, 16, 6.5),
  clip: { x: -4, y: 2, width: WORDMARK_WIDTH + 8, height: 36 },
};

// ---- Icon: the ring on its own ----
export const ICON = {
  box: 48,
  stroke: 7,
  arcs: ringArcPaths(24, 24, 16, 6),
};

// ---- Favicon / app icon: white ring on a black rounded square ----
export const APP_ICON = {
  box: 48,
  radius: 11,
  stroke: 6,
  arcs: ringArcPaths(24, 24, 12.5, 5),
};
