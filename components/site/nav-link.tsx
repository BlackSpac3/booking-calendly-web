"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

/** A route link that marks itself as the current page. */
export function NavLink({
  href,
  ...props
}: React.ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname()
  return (
    <Link
      href={href}
      aria-current={pathname === href ? "page" : undefined}
      {...props}
    />
  )
}
