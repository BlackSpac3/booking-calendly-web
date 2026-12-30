import { IconBolt } from "@tabler/icons-react"

import {
  PanelBody,
  PanelChoice,
  panelLinkClass,
} from "@/components/booking/panel-parts"
import { SiteLink } from "@/components/site/site-link"
import {
  bookingModal as copy,
  contactAbout,
  servicePages,
  services,
} from "@/content"

const bookable = services.filter((service) => service.isBookable)
const arranged = servicePages.filter((service) => !service.isBookable)

/** The first screen: what the visit is for. "Not sure yet" picks "". */
export function ServiceStep({
  value,
  onPick,
  onUrgent,
  onClose,
}: {
  value: string | null
  onPick: (serviceId: string) => void
  onUrgent: () => void
  onClose: () => void
}) {
  return (
    <PanelBody className="flex flex-col gap-6 motion-safe:animate-rise">
      <ul className="grid gap-3 sm:grid-cols-2">
        {bookable.map((service) => (
          <li key={service.id}>
            <PanelChoice
              title={service.name}
              detail={service.price}
              isCurrent={service.id === value}
              onClick={() => onPick(service.id)}
            />
          </li>
        ))}
        <li>
          <PanelChoice
            title={copy.notSure.title}
            detail={copy.notSure.detail}
            isCurrent={value === ""}
            onClick={() => onPick("")}
          />
        </li>
      </ul>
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
        className={`${panelLinkClass} self-start`}
      >
        <IconBolt aria-hidden className="size-4 text-brand" />
        {copy.goUrgent}
      </button>
    </PanelBody>
  )
}
