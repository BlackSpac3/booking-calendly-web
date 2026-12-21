import Link from "next/link"

/**
 * Routes use next/link. Section anchors and tel: links use a plain anchor, so
 * the browser scrolls every time, even when the hash is already in the URL.
 */
export function SiteLink({
  href,
  ...props
}: Omit<React.ComponentProps<"a">, "href"> & { href: string }) {
  if (href.startsWith("/")) return <Link href={href} {...props} />
  return <a href={href} {...props} />
}
