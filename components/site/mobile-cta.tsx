import { ButtonLink } from "@/components/site/button-link"
import { PhoneButton } from "@/components/site/live-details"
import { actions, routes } from "@/content"

/** Phones only: booking and calling stay one tap away. */
export function MobileCta() {
  return (
    <div className="sticky bottom-0 z-30 grid reveal-after-hero grid-cols-[1fr_auto] gap-3 border-t bg-background px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <ButtonLink href={routes.book} size="lg">
        {actions.book}
      </ButtonLink>
      <PhoneButton label="call" variant="outline" size="lg" />
    </div>
  )
}
