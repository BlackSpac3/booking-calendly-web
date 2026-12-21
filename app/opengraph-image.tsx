import { ImageResponse } from "next/og"

import { home } from "@/app/(home)/content"
import { doorArt } from "@/components/brand/open-door"
import { seo } from "@/content"

export const alt = seo.shareImage.alt
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

/** The dark theme's colours, as hex: the image can't read CSS variables. */
const color = {
  background: "#0B0C0F",
  text: "#F4F1EA",
  muted: "#A19C92",
  gold: "#D1A24A",
  ridgeNear: "#EED38A",
  ridgeFar: "#54421C",
  doorLight: "#FBF3D5",
  doorFrom: "#463519",
  doorTo: "#1E1A14",
}

const LOGO_PATH =
  "M40 14A10 10 0 0 1 50 4H155A111 111 0 0 1 135 225Q122 226 112 233L70 264Q62 268 65 260L122 152A48 48 0 1 0 92 129L12 206Q3 212 6 203L40 127Z"

/** Fractions of a ridge's length (as the site draws them) turned into lengths. */
const dashes = (dashArray: string | undefined, length: number) =>
  dashArray
    ?.split(" ")
    .map((part) => (Number(part) * length).toFixed(1))
    .join(" ")

/** Plain elements: the image renderer can't run components inside <svg>. */
function ridges(stroke: string) {
  return (
    <g fill="none" stroke={stroke} strokeWidth="7.5">
      {doorArt.ridges.map((ridge) => (
        <path
          key={ridge.d}
          d={ridge.d}
          strokeDasharray={dashes(ridge.dashArray, ridge.length)}
        />
      ))}
    </g>
  )
}

/** The share card: the lit doorway print beside the headline and logo. */
export default function OpengraphImage() {
  const { left, right, floorY, centerX } = doorArt
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: color.background,
        color: color.text,
      }}
    >
      <svg
        viewBox={doorArt.viewBox}
        width={560}
        height={648}
        style={{ position: "absolute", right: 70, top: -40 }}
      >
        <defs>
          <radialGradient
            id="lit"
            gradientUnits="userSpaceOnUse"
            cx={centerX}
            cy="430"
            r="400"
          >
            <stop offset="0.15" stopColor={color.ridgeNear} />
            <stop offset="0.5" stopColor={color.gold} />
            <stop offset="1" stopColor={color.ridgeFar} />
          </radialGradient>
          <linearGradient id="light" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={color.doorLight} />
            <stop offset="1" stopColor={color.gold} />
          </linearGradient>
          <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={color.doorFrom} />
            <stop offset="1" stopColor={color.doorTo} />
          </linearGradient>
          <radialGradient id="halo">
            <stop offset="0" stopColor={color.gold} stopOpacity="0.42" />
            <stop offset="0.5" stopColor={color.gold} stopOpacity="0.12" />
            <stop offset="1" stopColor={color.gold} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="spill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={color.gold} stopOpacity="0.7" />
            <stop offset="1" stopColor={color.gold} stopOpacity="0" />
          </linearGradient>
        </defs>
        <ellipse cx={centerX} cy="450" rx="250" ry="270" fill="url(#halo)" />
        {ridges("url(#lit)")}
        <path
          d={`M${left} ${floorY}H${right}L${right + 120} 740H${left - 70}Z`}
          fill="url(#spill)"
        />
        <path d={doorArt.doorway} fill="url(#light)" />
        <path d={doorArt.doorLeaf} fill="url(#leaf)" />
        <circle
          cx={doorArt.knob.x}
          cy={doorArt.knob.y}
          r="4.5"
          fill={color.gold}
        />
      </svg>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          width: 680,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg viewBox="0 0 260 270" width={52} height={54}>
            <g fill={color.gold}>
              <path d={LOGO_PATH} />
              <circle cx="134" cy="103" r="20" />
            </g>
          </svg>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ fontSize: 30, letterSpacing: 3, lineHeight: 1 }}>
              {seo.shareImage.wordmark.name}
            </div>
            <div
              style={{
                fontSize: 14,
                letterSpacing: 5,
                lineHeight: 1,
                color: color.gold,
              }}
            >
              {seo.shareImage.wordmark.line}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 92,
              lineHeight: 1.02,
              letterSpacing: -3,
            }}
          >
            {home.hero.titleLines.map((line, index) => (
              <div
                key={line}
                style={{ color: index === 0 ? color.text : color.gold }}
              >
                {line}
              </div>
            ))}
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.35,
              color: color.muted,
              maxWidth: 520,
            }}
          >
            {seo.shareImage.tagline}
          </div>
        </div>
      </div>
    </div>,
    size
  )
}
