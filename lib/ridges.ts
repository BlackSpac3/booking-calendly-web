/** One entry per ridge, from the door out: [where it breaks, gap size]. */
const BREAKS: [number, number][][] = [
  [],
  [[0.22, 0.03]],
  [[0.7, 0.03]],
  [
    [0.12, 0.025],
    [0.55, 0.025],
  ],
  [[0.36, 0.025]],
  [[0.82, 0.03]],
  [
    [0.28, 0.02],
    [0.64, 0.04],
  ],
  [[0.46, 0.02]],
  [
    [0.15, 0.03],
    [0.77, 0.02],
  ],
  [[0.6, 0.02]],
  [
    [0.33, 0.04],
    [0.86, 0.02],
  ],
  [[0.5, 0.03]],
]

function toDashArray(breaks: [number, number][]) {
  if (breaks.length === 0) return undefined
  const pattern: number[] = []
  let position = 0
  for (const [at, gap] of breaks) {
    pattern.push(at - position, gap)
    position = at + gap
  }
  pattern.push(1 - position, 0)
  return pattern.map((value) => Number(value.toFixed(3))).join(" ")
}

/**
 * Fingerprint ridges drawn as arches around a doorway. Legs shorten toward the
 * edge so the outline reads as a thumbprint. Draw each with `pathLength={1}`.
 */
export function buildRidges({
  centerX,
  archY,
  doorRadius,
  step,
  legLength,
}: {
  centerX: number
  archY: number
  doorRadius: number
  step: number
  legLength: number
}) {
  const edge = doorRadius + step * (BREAKS.length + 0.7)
  return BREAKS.map((breaks, index) => {
    const radius = doorRadius + step * (index + 1)
    const legEnd = (
      archY +
      legLength * Math.sqrt(1 - (radius / edge) ** 2)
    ).toFixed(1)
    return {
      d: `M${centerX - radius} ${legEnd}V${archY}A${radius} ${radius} 0 0 1 ${centerX + radius} ${archY}V${legEnd}`,
      dashArray: toDashArray(breaks),
      /** Drawn length, for renderers that ignore `pathLength`. */
      length: 2 * (Number(legEnd) - archY) + Math.PI * radius,
    }
  })
}
