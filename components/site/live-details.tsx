"use client"

import { IconPhone } from "@tabler/icons-react"
import type { ComponentProps, ReactNode } from "react"

import { BulletList } from "@/components/sections/bullet-list"
import { ButtonLink } from "@/components/site/button-link"
import {
  actions,
  askAboutService,
  bookService,
  contact,
  contactAbout,
  servicePages,
} from "@/content"
import { useSiteDetails } from "@/hooks/use-site-details"

/**
 * Small pieces that show what the backend says, so pages around them can stay
 * server components. Each one disappears when its detail isn't available.
 */

type LinkProps = Omit<ComponentProps<typeof ButtonLink>, "href" | "children">

const phoneLabels = {
  /** "Call 1 (672) 472-5666" */
  callNumber: actions.callNumber,
  number: (display: string) => display,
  call: () => actions.call,
}

export function PhoneButton({
  label = "callNumber",
  ...props
}: LinkProps & { label?: keyof typeof phoneLabels }) {
  const { phone } = useSiteDetails()
  if (!phone) return null
  return (
    <ButtonLink href={phone.href} {...props}>
      <IconPhone aria-hidden className="size-4.5" />
      {phoneLabels[label](phone.display)}
    </ButtonLink>
  )
}

/** "Surrey, Langley and Delta" */
export function CityList() {
  return useSiteDetails().cityList
}

const linkClass = "text-brand underline-offset-4 hover:underline"

/** How to reach Doorzy. The place and address only show where they have a label. */
export function ContactDetails({
  labels,
  className,
}: {
  labels: {
    phoneLabel: string
    emailLabel: string
    hoursLabel: string
    areaLabel: string
    locationLabel?: string
    addressLabel?: string
  }
  className?: string
}) {
  const { phone, email, address, cityList } = useSiteDetails()
  const details = [
    {
      label: labels.phoneLabel,
      value: phone && (
        <a href={phone.href} className={linkClass}>
          {phone.display}
        </a>
      ),
    },
    {
      label: labels.emailLabel,
      value: email && (
        <a href={`mailto:${email}`} className={linkClass}>
          {email}
        </a>
      ),
    },
    { label: labels.hoursLabel, value: contact.hours },
    { label: labels.locationLabel, value: contact.location },
    { label: labels.addressLabel, value: address },
    { label: labels.areaLabel, value: cityList },
  ].filter(({ label, value }) => label && value)
  return (
    <dl className={className}>
      {details.map(({ label, value }) => (
        <div key={label} className="flex min-w-0 flex-col gap-1">
          <dt className="text-sm text-muted-foreground">{label}</dt>
          <dd className="leading-relaxed font-medium wrap-break-word">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

/** Books the service if it can be booked online, or opens the contact form on it. */
export function ServiceButton({
  serviceId,
  ...props
}: LinkProps & { serviceId: string }) {
  const { bookableIds } = useSiteDetails()
  const service = servicePages.find(({ id }) => id === serviceId)
  if (!service) return null
  const canBook = bookableIds.includes(serviceId)
  return (
    <ButtonLink
      href={canBook ? bookService(serviceId) : contactAbout(serviceId)}
      {...props}
    >
      {service.isBookable && !canBook ? askAboutService : service.action}
    </ButtonLink>
  )
}

/** How to get the service: the booking steps, or how it's arranged with us. */
export function ServiceSteps({
  serviceId,
  bookable,
  arranged,
}: {
  serviceId: string
  bookable: string[]
  arranged: string[]
}) {
  const { bookableIds } = useSiteDetails()
  return (
    <BulletList items={bookableIds.includes(serviceId) ? bookable : arranged} />
  )
}

/** Shows the not found page instead while the backend hides About. */
export function AboutGate({
  notFound,
  children,
}: {
  notFound: ReactNode
  children: ReactNode
}) {
  return useSiteDetails().isAboutVisible ? children : notFound
}
