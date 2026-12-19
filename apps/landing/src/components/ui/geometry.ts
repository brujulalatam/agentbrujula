/* Pure geometry for the landing's static drawings: the halftone globe, the
   dither seams and the terminal noise. Computed at build time; nothing in
   the background moves. */

/** Seeded random, so every build draws the same dots. */
export function seeded(seed: number): () => number {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * The pixel seam between a dark band and a light one, as one path of
 * squares. No gradient: each cell is on or off, and more of them are on near
 * the light side.
 */
export function ditherPath(toward: "top" | "bottom", seed: number, cols = 144, rows = 10): string {
  const rand = seeded(seed);
  let d = "";
  for (let r = 0; r < rows; r++) {
    const k = toward === "bottom" ? (r + 1) / rows : (rows - r) / rows;
    const p = Math.pow(k, 1.7);
    for (let c = 0; c < cols; c++) if (rand() < p) d += `M${c} ${r}h1v1h-1z`;
  }
  return d;
}

export type GlobeDot = { x: number; y: number; r: number; o: number };

/**
 * Halftone globe: every dot is sized by how much light that point of the
 * sphere gets, so the shading comes from dot size, not from a gradient.
 */
export function globeDots(dots: number): GlobeDot[] {
  const step = 2 / dots;
  const L = { x: -0.5, y: 0.62, z: 0.6 };
  const len = Math.hypot(L.x, L.y, L.z);
  const circles: GlobeDot[] = [];
  for (let i = 0; i <= dots; i++) {
    for (let j = 0; j <= dots; j++) {
      const x = -1 + i * step;
      const y = -1 + j * step;
      const r2 = x * x + y * y;
      if (r2 > 1) continue;
      const z = Math.sqrt(1 - r2);
      const lit = Math.max(0, (x * L.x - y * L.y + z * L.z) / len);
      let r = step * 0.42 * Math.pow(lit, 0.7);
      let o = 1;
      if (lit < 0.12) {
        // the dark side: only a sparse rim of fine dots
        if (r2 < 0.78 && (i + j) % 2 === 1) continue;
        r = step * 0.13;
        o = r2 > 0.78 ? 0.9 : 0.55;
      }
      if (r < step * 0.1) r = step * 0.12;
      circles.push({ x, y, r, o });
    }
  }
  return circles;
}

/** Columns of terminal noise at the sides of the globe. Static text. */
export function noiseRows(seed: number, lines: number): string[] {
  const rand = seeded(seed);
  const glyphs = ["0", ":", "#", ".", " ", " ", "0", "·"];
  const rows: string[] = [];
  for (let i = 0; i < lines; i++) {
    let s = "";
    for (let k = 0; k < 6; k++) s += glyphs[Math.floor(rand() * glyphs.length)] ?? " ";
    rows.push(s);
  }
  return rows;
}

let counter = 0;

/** A document-unique id for SVG gradients and form controls. */
export function uid(prefix: string): string {
  counter += 1;
  return `${prefix}${counter}`;
}
