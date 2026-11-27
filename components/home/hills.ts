// Small helpers that draw Rwanda-style hill silhouettes as SVG paths.
// Everything is calculated from numbers, so no images are needed.

type Wave = { amp: number; len: number; phase: number }

/** Rolling hills: a smooth line made from a few sine waves. */
export function hillPath(
  base: number,
  waves: Wave[],
  width = 1440,
  height = 600,
  step = 12,
): string {
  let d = `M0 ${height} L0 ${yAt(0)}`
  for (let x = step; x <= width; x += step) d += ` L${x} ${yAt(x).toFixed(1)}`
  return `${d} L${width} ${height} Z`

  function yAt(x: number) {
    return waves.reduce(
      (y, w) => y - w.amp * Math.sin((x / w.len) * Math.PI * 2 + w.phase),
      base,
    )
  }
}

/** Volcano cones (for Musanze): peaks at given x positions. */
export function volcanoPath(
  base: number,
  cones: { x: number; h: number; r: number }[],
  width = 1440,
  height = 600,
  step = 8,
): string {
  const y = (x: number) => {
    let lift = 6 * Math.sin(x / 90)
    for (const c of cones) {
      const t = Math.max(0, 1 - Math.abs(x - c.x) / c.r)
      lift += c.h * Math.pow(t, 1.35)
    }
    return base - lift
  }
  let d = `M0 ${height} L0 ${y(0)}`
  for (let x = step; x <= width; x += step) d += ` L${x} ${y(x).toFixed(1)}`
  return `${d} L${width} ${height} Z`
}

/** Height of a rolling hill line at position x (same maths as hillPath). */
export function hillY(x: number, base: number, waves: Wave[]): number {
  return waves.reduce((y, w) => y - w.amp * Math.sin((x / w.len) * Math.PI * 2 + w.phase), base)
}
