"use client"

import { IconArrowUpRight, IconMenu2, IconX } from "@tabler/icons-react"
import { useState } from "react"

import { Logo } from "@/components/brand/logo"
import { ButtonLink } from "@/components/site/button-link"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { actions, routes } from "@/content"
import { useMainNav, useSiteDetails } from "@/hooks/use-site-details"

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false)
  const close = () => setIsOpen(false)
  const mainNav = useMainNav()
  const { otherServicesUrl } = useSiteDetails()
  return (
    // "trap-focus" skips the page scroll lock, which would cancel the jump to
    // a section when a menu link is tapped.
    <Sheet open={isOpen} onOpenChange={setIsOpen} modal="trap-focus">
      <SheetTrigger
        render={<Button variant="ghost" size="lg" className="px-3 lg:hidden" />}
      >
        {actions.menu}
        <IconMenu2 className="size-5" />
      </SheetTrigger>
      <SheetContent side="top" showCloseButton={false}>
        <SheetTitle className="sr-only">{actions.menu}</SheetTitle>
        <div className="flex h-18 items-center justify-between border-b px-5">
          <Logo />
          <SheetClose
            render={<Button variant="ghost" size="lg" className="px-3" />}
          >
            {actions.close}
            <IconX className="size-5" />
          </SheetClose>
        </div>
        <nav aria-label={actions.mainNav} className="flex flex-col px-5 pt-4">
          {mainNav.map((item) => (
            <ButtonLink
              key={item.href}
              href={item.href}
              variant="ghost"
              onClick={close}
              className="h-16 justify-start rounded-none border-b-border px-0 text-lg"
            >
              {item.label}
            </ButtonLink>
          ))}
          {otherServicesUrl && (
            <ButtonLink
              href={otherServicesUrl}
              variant="ghost"
              onClick={close}
              className="h-16 justify-start rounded-none border-b-border px-0 text-lg"
            >
              {actions.otherServices}
              <IconArrowUpRight aria-hidden className="size-4.5" />
              <span className="sr-only">{actions.newTab}</span>
            </ButtonLink>
          )}
        </nav>
        <div className="flex justify-center px-5 py-8">
          <ButtonLink
            href={routes.book}
            size="xl"
            onClick={close}
            className="w-full max-w-xs"
          >
            {actions.book}
          </ButtonLink>
        </div>
      </SheetContent>
    </Sheet>
  )
}
