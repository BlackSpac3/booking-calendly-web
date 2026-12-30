"use client"

import { IconArrowUpRight, IconCalendarEvent } from "@tabler/icons-react"

import { Logo } from "@/components/brand/logo"
import { ButtonLink } from "@/components/site/button-link"
import { MobileNav } from "@/components/site/mobile-nav"
import { NavLink } from "@/components/site/nav-link"
import { SiteLink } from "@/components/site/site-link"
import { ThemeToggle } from "@/components/site/theme-toggle"
import { actions, routes } from "@/content"
import { useMainNav, useSiteDetails } from "@/hooks/use-site-details"

export function SiteHeader() {
  const mainNav = useMainNav()
  const { otherServicesUrl } = useSiteDetails()
  return (
    <header className="sticky top-0 z-40 header-glass">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-6 px-5 lg:px-8">
        <SiteLink href={routes.home} aria-label={actions.homeLink}>
          <Logo />
        </SiteLink>
        <nav aria-label={actions.mainNav} className="hidden gap-9 lg:flex">
          {mainNav.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              className="py-2 text-sm text-foreground/75 transition-colors hover:text-foreground aria-[current=page]:text-foreground aria-[current=page]:underline aria-[current=page]:decoration-primary aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
            >
              {item.label}
            </NavLink>
          ))}
          {otherServicesUrl && (
            <SiteLink
              href={otherServicesUrl}
              className="flex items-center gap-1 py-2 text-sm text-foreground/75 transition-colors hover:text-foreground"
            >
              {actions.otherServices}
              <IconArrowUpRight aria-hidden className="size-3.5" />
              <span className="sr-only">{actions.newTab}</span>
            </SiteLink>
          )}
        </nav>
        <div className="flex items-center gap-2 lg:gap-3">
          <ThemeToggle />
          <ButtonLink
            href={routes.book}
            variant="tint"
            size="default"
            className="hidden lg:inline-flex"
          >
            <IconCalendarEvent className="size-4.5" />
            {actions.book}
          </ButtonLink>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
