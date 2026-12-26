import { useId } from "react"

import { buildRidges } from "@/lib/ridges"
import { cn } from "@/lib/utils"

const CENTER_X = 320
const ARCH_Y = 330
const FLOOR_Y = 596
const DOOR_RADIUS = 66
const LEFT = CENTER_X - DOOR_RADIUS
const RIGHT = CENTER_X + DOOR_RADIUS
const VIEW_BOX = "0 0 640 740"

const ridges = buildRidges({
  centerX: CENTER_X,
  archY: ARCH_Y,
  doorRadius: DOOR_RADIUS,
  step: 20,
  legLength: 262,
})

const doorway = `M${LEFT} ${FLOOR_Y}V${ARCH_Y}A${DOOR_RADIUS} ${DOOR_RADIUS} 0 0 1 ${RIGHT} ${ARCH_Y}V${FLOOR_Y}Z`

/** Places a point of the closed door on the door as it stands, swung inward. */
function swing(across: number, y: number) {
  const depth = 1 + 0.2 * across
  const horizon = 450
  const x = LEFT + (DOOR_RADIUS * 2 * across * 0.52) / depth
  return `${x.toFixed(1)} ${(horizon + (y - horizon) / depth).toFixed(1)}`
}

const arch = Array.from({ length: 25 }, (_, index) => {
  const across = index / 24
  const offset = (across * 2 - 1) * DOOR_RADIUS
  return swing(across, ARCH_Y - Math.sqrt(DOOR_RADIUS ** 2 - offset ** 2))
})
const doorLeaf = `M${swing(0, FLOOR_Y)}L${arch.join("L")}L${swing(1, FLOOR_Y)}Z`
const [knobX, knobY] = swing(0.84, 470).split(" ")

/** The drawing as plain shapes, for places that can't use CSS variables (the share image). */
export const doorArt = {
  viewBox: VIEW_BOX,
  centerX: CENTER_X,
  floorY: FLOOR_Y,
  left: LEFT,
  right: RIGHT,
  ridges,
  doorway,
  doorLeaf,
  knob: { x: knobX, y: knobY },
}

function Ridges({ stroke }: { stroke: string }) {
  return (
    <g fill="none" stroke={stroke} strokeWidth="7.5">
      {ridges.map((ridge) => (
        <path
          key={ridge.d}
          d={ridge.d}
          pathLength={1}
          strokeDasharray={ridge.dashArray}
        />
      ))}
    </g>
  )
}

const scanLineClass =
  "absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary to-transparent shadow-[0_0_18px_2px_color-mix(in_oklab,var(--primary)_70%,transparent)]"

/**
 * The hero image: a fingerprint that is also the way to an open, lit door.
 * On load a scan passes down the print and the door lights up. Then a much
 * fainter scan passes now and then. Still for people who prefer less motion.
 */
export function OpenDoor({ className }: { className?: string }) {
  const id = useId()
  const url = (name: string) => `url(#${id}${name})`
  return (
    <div
      role="img"
      aria-label="A gold fingerprint whose ridges form an archway around an open, lit door"
      className={cn("relative aspect-[640/740]", className)}
    >
      <svg viewBox={VIEW_BOX} className="absolute inset-0 size-full">
        <defs>
          <linearGradient id={`${id}light`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--door-light)" />
            <stop offset="1" stopColor="var(--primary)" />
          </linearGradient>
          <linearGradient id={`${id}leaf`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--door-from)" />
            <stop offset="1" stopColor="var(--door-to)" />
          </linearGradient>
          <linearGradient id={`${id}spill`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--primary)" stopOpacity="0.75" />
            <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={`${id}halo`}>
            <stop offset="0" stopColor="var(--primary)" stopOpacity="0.42" />
            <stop offset="0.5" stopColor="var(--primary)" stopOpacity="0.12" />
            <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
          </radialGradient>
          <filter id={`${id}soft`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>
        <Ridges stroke="var(--ridge-dim)" />
        <path d={doorway} fill="var(--door-to)" />
        <g className="motion-safe:animate-door-light">
          <ellipse
            cx={CENTER_X}
            cy="450"
            rx="250"
            ry="270"
            fill={url("halo")}
          />
          <path
            d={`M${LEFT} ${FLOOR_Y}H${RIGHT}L${RIGHT + 120} 740H${LEFT - 70}Z`}
            fill={url("spill")}
            filter={url("soft")}
          />
          <path d={doorway} fill={url("light")} />
        </g>
        <path d={doorLeaf} fill={url("leaf")} />
        <circle cx={knobX} cy={knobY} r="4.5" fill="var(--primary)" />
      </svg>
      <svg
        viewBox={VIEW_BOX}
        className="absolute inset-0 size-full motion-safe:animate-scan-reveal"
      >
        <defs>
          <radialGradient
            id={`${id}lit`}
            gradientUnits="userSpaceOnUse"
            cx={CENTER_X}
            cy="430"
            r="400"
          >
            <stop offset="0.15" stopColor="var(--ridge-near)" />
            <stop offset="0.5" stopColor="var(--primary)" />
            <stop offset="1" stopColor="var(--ridge-far)" />
          </radialGradient>
        </defs>
        <Ridges stroke={url("lit")} />
      </svg>
      {/* The tracks move, not the line, so the scan runs on transforms only. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 motion-safe:animate-scan-line"
      >
        <span className={scanLineClass} />
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 motion-safe:animate-scan-idle"
      >
        <span className={scanLineClass} />
      </span>
    </div>
  )
}
