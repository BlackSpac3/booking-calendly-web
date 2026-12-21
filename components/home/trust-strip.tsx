import { IconClock, IconRosetteDiscountCheck } from "@tabler/icons-react"

import { RevealGroup, RevealItem } from "@/components/motion/reveal"
import { credentials, credentialsCopy as copy } from "@/content"

/**
 * Verified credentials only. Unverified ones appear as pending in development,
 * so the team can see the slot, and never reach the live site.
 */
export function TrustStrip() {
  const showPending = process.env.NODE_ENV === "development"
  const items = credentials.filter((item) => item.isVerified || showPending)
  if (items.length === 0) return null
  return (
    <section aria-label={copy.label} className="border-b">
      <RevealGroup
        as="ul"
        className="mx-auto flex max-w-6xl flex-col gap-x-10 gap-y-4 px-5 py-8 md:flex-row md:justify-between lg:px-8"
      >
        {items.map((item) => (
          <RevealItem
            as="li"
            key={item.label}
            className="flex items-center gap-3 data-pending:text-muted-foreground"
            data-pending={item.isVerified ? undefined : ""}
          >
            {item.isVerified ? (
              <IconRosetteDiscountCheck
                aria-hidden
                className="size-6 shrink-0 text-brand"
              />
            ) : (
              <IconClock aria-hidden className="size-6 shrink-0" />
            )}
            <span>
              {item.label}
              {!item.isVerified && copy.pendingSuffix}
            </span>
            {item.isVerified && item.verifyHref && (
              <a
                href={item.verifyHref}
                className="font-medium text-brand underline underline-offset-4"
              >
                {copy.verify}
              </a>
            )}
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  )
}
