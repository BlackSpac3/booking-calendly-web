import { useId } from "react"

import { cn } from "@/lib/utils"

/*
 * Units: the field is 2000 across with the arches' centre at 0,0, and lines end
 * at FLOOR. Placed at four times the width of the hero image, the print's outer
 * ridge sits at about 240, so the field starts just outside it. Ridges spread
 * wider apart outward, like a ripple, with fingerprint breaks.
 */
const FIRST = 262
const STEP = 21
const SPREAD = 0.9
const FLOOR = 330

/** One or two short breaks per ridge, placed by a fixed hash so renders match. */
function breaksFor(index: number) {
  const at = ((index * 0.618) % 0.8) + 0.1
  const gap = 0.012 + (index % 3) * 0.006
  const second = index % 2 === 0 ? ((at + 0.43) % 0.8) + 0.1 : null
  const breaks = [at, ...(second === null ? [] : [second])].sort(
    (a, b) => a - b
  )
  const pattern: number[] = []
  let position = 0
  for (const start of breaks) {
    pattern.push(start - position, gap)
    position = start + gap
  }
  pattern.push(1 - position, 0)
  return pattern.map((value) => value.toFixed(3)).join(" ")
}

function buildField() {
  const list: { d: string; dashArray: string }[] = []
  for (let index = 0; ; index++) {
    const radius = FIRST + index * STEP + index ** 2 * SPREAD
    if (radius > 1000) return list
    list.push({
      d: `M${-radius} ${FLOOR}V0A${radius} ${radius} 0 0 1 ${radius} 0V${FLOOR}`,
      dashArray: breaksFor(index),
    })
  }
}

const field = buildField()

/**
 * Faint gold arches behind the hero image, fading out from their centre.
 * Position it with `top`/`left` (and a width) at the point they grow from.
 */
export function RidgeField({ className }: { className?: string }) {
  const id = useId()
  return (
    <svg
      aria-hidden
      viewBox="-1000 -1000 2000 2000"
      className={cn(
        "pointer-events-none absolute aspect-square max-w-none -translate-x-1/2 -translate-y-1/2 mask-[radial-gradient(closest-side,black_25%,transparent)]",
        className
      )}
    >
      <defs>
        {/* Legs fade out toward the floor. */}
        <linearGradient
          id={id}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="-1000"
          x2="0"
          y2={FLOOR}
        >
          <stop offset="0" stopColor="var(--field-line)" />
          <stop offset="0.78" stopColor="var(--field-line)" />
          <stop offset="1" stopColor="var(--field-line)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#${id})`} strokeWidth="1.6">
        {field.map((ridge) => (
          <path
            key={ridge.d}
            d={ridge.d}
            pathLength={1}
            strokeDasharray={ridge.dashArray}
          />
        ))}
      </g>
    </svg>
  )
}
