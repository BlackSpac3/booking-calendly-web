import { cn } from "@/lib/utils"

/** Traced from the business card. Replace with the client's vector file. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 250 270" aria-hidden className={className}>
      <g fill="var(--primary)">
        <path d="M40 14A10 10 0 0 1 50 4H155A111 111 0 0 1 135 225Q122 226 112 233L70 264Q62 268 65 260L122 152A48 48 0 1 0 92 129L12 206Q3 212 6 203L40 127Z" />
        <circle cx="134" cy="103" r="20" />
      </g>
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <LogoMark className="h-9 w-auto" />
      <span className="flex flex-col gap-1 font-heading leading-none">
        <span className="text-lg leading-none font-extrabold tracking-wide">
          DOORZY
        </span>
        <span className="text-[0.625rem] leading-none font-semibold tracking-[0.22em] text-brand">
          BOOKING BC
        </span>
      </span>
    </span>
  )
}
