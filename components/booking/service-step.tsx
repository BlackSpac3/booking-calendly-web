import { IconArrowRight, IconBolt } from "@tabler/icons-react"

import {
  PanelBody,
  PanelCheck,
  PanelFooter,
  panelLinkClass,
} from "@/components/booking/panel-parts"
import { ButtonLink } from "@/components/site/button-link"
import { PhoneButton } from "@/components/site/live-details"
import { SiteLink } from "@/components/site/site-link"
import { Button } from "@/components/ui/button"
import {
  bookingModal as copy,
  contactAbout,
  routes,
  servicePages,
} from "@/content"
import type { SiteDetails } from "@/lib/api/site-details"

/** The first screen: what the visit is for. */
export function ServiceStep({
  site,
  value,
  onChange,
  onNext,
  onUrgent,
  onClose,
}: {
  site: SiteDetails
  /** The ids of the picked services. */
  value: number[]
  onChange: (serviceIds: number[]) => void
  onNext: () => void
  onUrgent: () => void
  onClose: () => void
}) {
  const bookable = site.services.filter(({ canBook }) => canBook)
  const arranged = servicePages.filter(
    ({ id }) => !site.bookableIds.includes(id)
  )
  return (
    <>
      <PanelBody className="flex flex-col gap-6 motion-safe:animate-rise">
        {bookable.length > 0 ? (
          <ul className="grid gap-3 sm:grid-cols-2">
            {bookable.map((service) => (
              <li key={service.id}>
                <PanelCheck
                  title={service.name}
                  detail={service.description}
                  isChecked={value.includes(service.id)}
                  onChange={(isChecked) =>
                    onChange(
                      isChecked
                        ? [...value, service.id]
                        : value.filter((id) => id !== service.id)
                    )
                  }
                />
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-start gap-5">
            <p className="text-muted-foreground">{copy.noServices}</p>
            <div className="flex flex-wrap gap-3">
              <PhoneButton variant="outline" size="lg" />
              <ButtonLink
                href={routes.contact}
                onClick={onClose}
                variant="outline"
                size="lg"
              >
                {copy.contact}
              </ButtonLink>
            </div>
          </div>
        )}
        <SiteLink
          href={routes.contact}
          onClick={onClose}
          className={`${panelLinkClass} self-start`}
        >
          {copy.notSure}
        </SiteLink>
        <div className="flex flex-col gap-1 border-t pt-5">
          <h3 className="text-sm font-medium">{copy.arranged}</h3>
          <ul className="flex flex-wrap gap-x-6">
            {arranged.map((service) => (
              <li key={service.id}>
                <SiteLink
                  href={contactAbout(service.id)}
                  onClick={onClose}
                  className={panelLinkClass}
                >
                  {service.name}
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          onClick={onUrgent}
          className={`${panelLinkClass} cursor-pointer self-start`}
        >
          <IconBolt aria-hidden className="size-4 text-brand" />
          {copy.goUrgent}
        </button>
      </PanelBody>
      {bookable.length > 0 && (
        <PanelFooter className="justify-end">
          <Button size="lg" disabled={value.length === 0} onClick={onNext}>
            {copy.next}
            <IconArrowRight data-icon="inline-end" className="size-4" />
          </Button>
        </PanelFooter>
      )}
    </>
  )
}
