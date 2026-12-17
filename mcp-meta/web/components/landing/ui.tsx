"use client";

/* Small shared pieces for the landing, the public pages and the app. */

import { useEffect, useRef, useState, type ReactNode } from "react";

/* ─── Pixel icons ─────────────────────────────────────────────────────────
   7×7 cells, "#" filled. The idea and the first set come from the 21st
   "AI Prompt Input Box" (Mosaic Kit); the rest are drawn for Brújula. Same
   dot language as the globe, and no icon library to install. */
const ICONS = {
  spark: "...#.../...#.../..###../#######/..###../...#.../...#...",
  check: "......./......#/.....#./#...#../.#.#.../..#..../.......",
  cross: "#.....#/.#...#./..#.#../...#.../..#.#../.#...#./#.....#",
  up: "...#.../..###../.#.#.#./#..#..#/...#.../...#.../...#...",
  right: "...#.../....#../.....#./#######/.....#./....#../...#...",
  plus: "...#.../...#.../...#.../#######/...#.../...#.../...#...",
  menu: "......./#######/......./#######/......./#######/.......",
  lock: "..###../.#...#./.#...#./#######/###.###/###.###/#######",
  shield: "#######/#.....#/#..#..#/#.###.#/.#.#.#./..#.#../...#...",
  back: "..#..../.##..../#######/.##...#/..#...#/......#/..#####",
  doc: "#####../#...##./#.....#/#.###.#/#.....#/#.###.#/#######",
  search: ".###.../#...#../#...#../#...#../.####../....##./.....##",
  pen: ".....##/....###/...###./..###../.###.../##...../#......",
  list: "#.#####/......./#.#####/......./#.#####/......./#.#####",
  bars: "......#/....#.#/....#.#/..#.#.#/..#.#.#/#.#.#.#/#######",
  eye: "......./..###../.#...#./#..#..#/.#...#./..###../.......",
  chat: "#######/#.....#/#.#.#.#/#.....#/#######/.##..../.#.....",
  scale: "...#.../#######/#..#..#/#..#..#/##.#.##/...#.../.#####.",
  brain: ".##.##./#..#..#/#.#.#.#/#..#..#/#.#.#.#/#..#..#/.##.##.",
  globe: ".#####./#.#.#.#/#######/#.#.#.#/#######/#.#.#.#/.#####.",
  bolt: "....##./...##../..##.../.######/...##../..##.../.##....",
  coin: ".#####./#.....#/#..#..#/#.###.#/#..#..#/#.....#/.#####.",
  code: ".##.##./.#...#./#.....#/#.....#/#.....#/.#...#./.##.##.",
  user: "..###../..###../..###../......./.#####./#######/#######",
} as const;

export type IconName = keyof typeof ICONS;

export function Px({ name, size = 14, className }: { name: IconName; size?: number; className?: string }) {
  const cells: [number, number][] = [];
  ICONS[name].split("/").forEach((row, y) => {
    for (let x = 0; x < row.length; x++) if (row[x] === "#") cells.push([x, y]);
  });
  return (
    <svg width={size} height={size} viewBox="0 0 7 7" fill="currentColor" aria-hidden="true" className={className} style={{ flex: "none" }}>
      {cells.map(([x, y]) => (
        <rect key={x + "-" + y} x={x + 0.08} y={y + 0.08} width={0.84} height={0.84} />
      ))}
    </svg>
  );
}

/* ─── Section label: "[01] CÓMO FUNCIONA" ─────────────────────────────── */
export function Label({ n, children, tone = "dark" }: { n: string; children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <p className={"lb-mono text-[11px] uppercase tracking-[0.16em] " + (tone === "dark" ? "text-white/45" : "text-black/45")}>
      <span className={tone === "dark" ? "text-white" : "text-[var(--lb-ink)]"}>[{n}]</span> {children}
    </p>
  );
}

/* A two-tone heading: first line bright, second line muted. */
export function Heading({ a, b, tone = "dark", className = "" }: { a: string; b?: string; tone?: "dark" | "light"; className?: string }) {
  return (
    <h2
      className={"text-[30px] leading-[1.08] tracking-[-0.025em] md:text-[44px] " + className}
      style={{ fontFamily: "var(--lb-sans)", fontWeight: 400, textWrap: "balance" }}
    >
      <span className={tone === "dark" ? "text-white" : "text-[var(--lb-ink)]"}>{a}</span>
      {b && (
        <>
          {" "}
          <span className={tone === "dark" ? "text-white/40" : "text-black/40"}>{b}</span>
        </>
      )}
    </h2>
  );
}

/* ─── Seeded random, so the server and the browser draw the same dots ─── */
export function seeded(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ─── Dither edge: the pixel seam between a dark band and a light one ─────
   Drawn as one path of squares. No gradient: each
   cell is either on or off, and more of them are on near the light side. */
export function Dither({ color, toward = "bottom", seed = 7, className = "" }: { color: string; toward?: "top" | "bottom"; seed?: number; className?: string }) {
  const cols = 144;
  const rows = 10;
  const rand = seeded(seed);
  let d = "";
  for (let r = 0; r < rows; r++) {
    const k = toward === "bottom" ? (r + 1) / rows : (rows - r) / rows;
    const p = Math.pow(k, 1.7);
    for (let c = 0; c < cols; c++) if (rand() < p) d += `M${c} ${r}h1v1h-1z`;
  }
  return (
    <svg viewBox={`0 0 ${cols} ${rows}`} preserveAspectRatio="none" className={"block h-[44px] w-full " + className} aria-hidden="true" shapeRendering="crispEdges">
      <path d={d} fill={color} />
    </svg>
  );
}

/* ─── Halftone globe ──────────────────────────────────────────────────────
   Every dot is sized by how much light that point of the sphere gets, so
   the shading comes from dot size, not from a gradient. Static on purpose:
   nothing in the background moves. */
export function HalftoneGlobe({ className = "", dots = 25 }: { className?: string; dots?: number }) {
  const step = 2 / dots;
  const L = { x: -0.5, y: 0.62, z: 0.6 };
  const len = Math.hypot(L.x, L.y, L.z);
  const circles: { x: number; y: number; r: number; o: number }[] = [];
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
  const rx = 1.32;
  const ry = 0.3;
  const sat = { x: rx * Math.cos(0.42), y: ry * Math.sin(0.42) };
  return (
    <svg viewBox="-1.45 -1.12 2.9 2.24" className={className} aria-hidden="true">
      <g transform="rotate(-9)">
        {/* back half of the orbit, behind the sphere */}
        <path d={`M${rx} 0A${rx} ${ry} 0 0 0 ${-rx} 0`} fill="none" stroke="currentColor" strokeOpacity={0.35} strokeWidth={0.012} strokeDasharray="0.004 0.035" strokeLinecap="round" />
      </g>
      {circles.map((c, k) => (
        <circle key={k} cx={c.x} cy={c.y} r={c.r} fill="currentColor" opacity={c.o} />
      ))}
      <g transform="rotate(-9)">
        {/* front half, over the sphere, and the one dot travelling on it */}
        <path d={`M${rx} 0A${rx} ${ry} 0 0 1 ${-rx} 0`} fill="none" stroke="currentColor" strokeOpacity={0.6} strokeWidth={0.012} strokeDasharray="0.004 0.035" strokeLinecap="round" />
        <circle cx={sat.x} cy={sat.y} r={0.045} fill="currentColor" />
      </g>
    </svg>
  );
}

/* Columns of terminal noise at the sides of the globe. Static text. */
export function Noise({ seed, lines = 14, className = "" }: { seed: number; lines?: number; className?: string }) {
  const rand = seeded(seed);
  const glyphs = ["0", ":", "#", ".", " ", " ", "0", "·"];
  const rows: string[] = [];
  for (let i = 0; i < lines; i++) {
    let s = "";
    for (let k = 0; k < 6; k++) s += glyphs[Math.floor(rand() * glyphs.length)];
    rows.push(s);
  }
  return (
    <pre aria-hidden="true" className={"lb-mono pointer-events-none select-none text-[11px] leading-[1.45] text-white/20 " + className}>
      {rows.join("\n")}
    </pre>
  );
}

/* ─── In view + count up (from the 21st "Bento Features", Caliper UI) ─── */
export function useInView<T extends HTMLElement>(threshold = 0.35) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

export function Count({ to, seen, suffix = "" }: { to: number; seen: boolean; suffix?: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(to);
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1200);
      setN(Math.round(to * (1 - (1 - p) ** 4)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return (
    <>
      {n}
      {suffix}
    </>
  );
}
