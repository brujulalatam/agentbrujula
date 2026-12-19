/** `{n}` in a count template: `count('{n} agentes', 4)` → `4 agentes`. */
export function count(template: string, n: number): string {
  return template.replace('{n}', String(n));
}
