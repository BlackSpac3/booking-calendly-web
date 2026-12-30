"use client"

import { IconArrowUpRight } from "@tabler/icons-react"

import { Logo } from "@/components/brand/logo"
import { SiteLink } from "@/components/site/site-link"
import { actions, contact, footer, routes } from "@/content"
import { useMainNav, useSiteDetails } from "@/hooks/use-site-details"

const linkClass =
  "self-start py-1 text-brand underline-offset-4 hover:underline"

export function SiteFooter() {
  const mainNav = useMainNav()
  const { phone, email, cities, cityList, otherServicesUrl } = useSiteDetails()
  return (
    <footer className="border-t">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1.3fr_0.7fr] lg:px-8">
        <div className="flex flex-col gap-5 sm:col-span-2 lg:col-span-1">
          <Logo />
          <p className="max-w-xs text-muted-foreground">{contact.location}</p>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="font-medium">{footer.contactTitle}</h2>
          <address className="flex flex-col gap-1.5 text-muted-foreground not-italic">
            <span className="text-foreground">{contact.person.name}</span>
            <span>{contact.person.role}</span>
            {phone && (
              <a href={phone.href} className={linkClass}>
                {phone.display}
              </a>
            )}
            {email && (
              <a href={`mailto:${email}`} className={linkClass}>
                {email}
              </a>
            )}
          </address>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="font-medium">{footer.areasTitle}</h2>
          {cities.length > 0 ? (
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-muted-foreground">
              {cities.map((city) => (
                <li key={city.id}>{city.name}</li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">{cityList}</p>
          )}
        </div>
        <nav aria-labelledby="footer-pages" className="flex flex-col gap-3">
          <h2 id="footer-pages" className="font-medium">
            {footer.pagesTitle}
          </h2>
          <ul className="flex flex-col gap-0.5 text-muted-foreground">
            {[...mainNav, { label: footer.bookLink, href: routes.book }].map(
              (item) => (
                <li key={item.href}>
                  <SiteLink
                    href={item.href}
                    className="inline-block py-1 underline-offset-4 hover:text-foreground hover:underline"
                  >
                    {item.label}
                  </SiteLink>
                </li>
              )
            )}
            {otherServicesUrl && (
              <li>
                <SiteLink
                  href={otherServicesUrl}
                  className="inline-flex items-center gap-1 py-1 underline-offset-4 hover:text-foreground hover:underline"
                >
                  {actions.otherServices}
                  <IconArrowUpRight aria-hidden className="size-3.5" />
                  <span className="sr-only">{actions.newTab}</span>
                </SiteLink>
              </li>
            )}
          </ul>
        </nav>
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-10 text-sm text-muted-foreground lg:px-8">
        {footer.copyright}
      </p>
    </footer>
  )
}
