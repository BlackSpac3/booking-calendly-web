import Link from "next/link"

import { BookingLink } from "@/components/booking/booking-link"
import { routes } from "@/content"

/**
 * Routes use next/link. Section anchors and tel: links use a plain anchor, so
 * the browser scrolls every time, even when the hash is already in the URL.
 * Other sites open in a new tab, and booking links open the booking modal.
 */
export function SiteLink({
  href,
  ...props
}: Omit<React.ComponentProps<"a">, "href"> & { href: string }) {
  if (href.split("?")[0] === routes.book) {
    return <BookingLink href={href} {...props} />
  }
  if (href.startsWith("/")) return <Link href={href} {...props} />
  if (href.startsWith("http")) {
    return <a href={href} target="_blank" rel="noopener" {...props} />
  }
  return <a href={href} {...props} />
}
