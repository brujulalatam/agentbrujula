/* Pixel icons: 7×7 cells, "#" filled. The idea and the first set come from
   the 21st "AI Prompt Input Box" (Mosaic Kit); the rest are drawn for
   Brújula. Same dot language as the globe, and no icon library to install. */

export const ICONS = {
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

/** The filled cells of an icon, as [x, y] pairs. */
export function iconCells(name: IconName): [number, number][] {
  const cells: [number, number][] = [];
  ICONS[name].split("/").forEach((row, y) => {
    for (let x = 0; x < row.length; x++) if (row[x] === "#") cells.push([x, y]);
  });
  return cells;
}

/**
 * The SVG markup of an icon, for the browser scripts that build DOM nodes
 * (the pipeline's live states). Same output as `Px.astro`.
 */
export function iconSvg(name: IconName, size: number, className = ""): string {
  const rects = iconCells(name)
    .map(([x, y]) => `<rect x="${x + 0.08}" y="${y + 0.08}" width="0.84" height="0.84"></rect>`)
    .join("");
  const cls = className ? ` class="${className}"` : "";
  return `<svg width="${size}" height="${size}" viewBox="0 0 7 7" fill="currentColor" aria-hidden="true"${cls} style="flex:none">${rects}</svg>`;
}
