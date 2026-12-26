import { useId } from "react"

import { cn } from "@/lib/utils"

const CELL = 60

/**
 * A faint grid with a few filled tiles. Tiles are [column, row], counted from
 * the centre line, so the pattern holds its shape at any width.
 */
export function GridBackdrop({
  tiles,
  className,
}: {
  tiles: [number, number][]
  className?: string
}) {
  const id = useId()
  return (
    <svg
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 size-full",
        className
      )}
    >
      <defs>
        <pattern
          id={id}
          x="50%"
          width={CELL}
          height={CELL}
          patternUnits="userSpaceOnUse"
        >
          <path
            d={`M0.5 0V${CELL}M0 0.5H${CELL}`}
            fill="none"
            stroke="var(--grid-line)"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
      <svg x="50%" overflow="visible">
        {tiles.map(([column, row]) => (
          <rect
            key={`${column},${row}`}
            x={column * CELL}
            y={row * CELL}
            width={CELL}
            height={CELL}
            fill="var(--grid-tile)"
          />
        ))}
      </svg>
    </svg>
  )
}
