import { useId } from "react"

import { cn } from "@/lib/utils"

/*
 * Units: the field is 2000 across with the arches' centre at 0,0, and lines
 * end at `floor`. Two looks from the same idea, fingerprint ridges as arches:
 *
 * - print: the hero. Placed at four times the width of the hero image, the
 *   print's outer ridge sits at about 240, so the field starts just outside it.
 *   Ridges spread wider apart outward, like a ripple, with fingerprint breaks.
 * - doorway: inner page headers. Evenly spaced, unbroken arches rising from
 *   the glow at the bottom of the header, every other one fainter.
 */
const variants = {
  print: { first: 262, step: 21, spread: 0.9, floor: 330, hasBreaks: true },
  doorway: { first: 150, step: 44, spread: 0, floor: 1000, hasBreaks: false },
}

type Variant = keyof typeof variants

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

function buildField(variant: Variant) {
  const { first, step, spread, floor, hasBreaks } = variants[variant]
  const list: { d: string; dashArray?: string; isFaint: boolean }[] = []
  for (let index = 0; ; index++) {
    const radius = first + index * step + index ** 2 * spread
    if (radius > 1000) break
    list.push({
      d: `M${-radius} ${floor}V0A${radius} ${radius} 0 0 1 ${radius} 0V${floor}`,
      dashArray: hasBreaks ? breaksFor(index) : undefined,
      isFaint: !hasBreaks && index % 2 === 1,
    })
  }
  return list
}

const fields = {
  print: buildField("print"),
  doorway: buildField("doorway"),
}

/**
 * Faint gold arches behind a section, fading out from their centre. Position
 * it with `top`/`left` (and a width) at the point the arches grow from.
 */
export function RidgeField({
  variant = "print",
  className,
}: {
  variant?: Variant
  className?: string
}) {
  const id = useId()
  const { floor } = variants[variant]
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
          y2={floor}
        >
          <stop offset="0" stopColor="var(--field-line)" />
          <stop offset="0.78" stopColor="var(--field-line)" />
          <stop offset="1" stopColor="var(--field-line)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#${id})`} strokeWidth="1.6">
        {fields[variant].map((ridge) => (
          <path
            key={ridge.d}
            d={ridge.d}
            pathLength={1}
            strokeDasharray={ridge.dashArray}
            opacity={ridge.isFaint ? 0.5 : undefined}
          />
        ))}
      </g>
    </svg>
  )
}
