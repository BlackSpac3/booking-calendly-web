import { useId } from "react"

import { buildRidges } from "@/lib/ridges"

const CENTER_X = 270
const ARCH_Y = 300
const FLOOR_Y = 580
const DOOR_RADIUS = 46

const ridges = buildRidges({
  centerX: CENTER_X,
  archY: ARCH_Y,
  doorRadius: DOOR_RADIUS,
  step: 17,
  legLength: 272,
})

/** The Doorzy image: a fingerprint whose ridges are the arches of a doorway. */
export function PrintDoor({ className }: { className?: string }) {
  const id = useId()
  const left = CENTER_X - DOOR_RADIUS
  const right = CENTER_X + DOOR_RADIUS
  return (
    <svg
      viewBox="0 30 540 570"
      role="img"
      aria-label="A gold fingerprint with a doorway at its centre"
      className={className}
    >
      <defs>
        <linearGradient
          id={id}
          gradientUnits="userSpaceOnUse"
          x1="40"
          y1="60"
          x2="500"
          y2="560"
        >
          <stop offset="0" stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--art-end)" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#${id})`} strokeWidth="7">
        {ridges.map((ridge) => (
          <path
            key={ridge.d}
            d={ridge.d}
            pathLength={1}
            strokeDasharray={ridge.dashArray}
          />
        ))}
      </g>
      <path
        fill={`url(#${id})`}
        d={`M${left} ${FLOOR_Y}V${ARCH_Y}A${DOOR_RADIUS} ${DOOR_RADIUS} 0 0 1 ${right} ${ARCH_Y}V${FLOOR_Y}Z`}
      />
      <path
        className="fill-card"
        d={`M${CENTER_X - 7} 474L${CENTER_X - 5} 448A13 13 0 1 1 ${CENTER_X + 5} 448L${CENTER_X + 7} 474Z`}
      />
      <path
        fill={`url(#${id})`}
        d={`M20 ${FLOOR_Y + 3}L270 ${FLOOR_Y}L520 ${FLOOR_Y + 3}L270 ${FLOOR_Y + 6}Z`}
      />
    </svg>
  )
}
