import { IconPhone } from "@tabler/icons-react"

import { ButtonLink } from "@/components/site/button-link"
import { actions, contact, routes } from "@/content"

/** Phones only: booking and calling stay one tap away. */
export function MobileCta() {
  return (
    <div className="sticky bottom-0 z-30 grid reveal-after-hero grid-cols-[1fr_auto] gap-3 border-t bg-background px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <ButtonLink href={routes.book} size="lg">
        {actions.book}
      </ButtonLink>
      <ButtonLink href={contact.phone.href} variant="outline" size="lg">
        <IconPhone className="size-4" />
        {actions.call}
      </ButtonLink>
    </div>
  )
}
