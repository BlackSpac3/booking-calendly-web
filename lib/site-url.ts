import { isPlaceholder, site } from "@/content"

/**
 * The site's public address, for canonical links, Open Graph tags, the
 * sitemap and structured data.
 * TODO(client): set `site.url` to the live domain. Until then it falls back to
 * `NEXT_PUBLIC_SITE_URL` (set it on the host), then to the local dev server.
 */
export const siteUrl = new URL(
  isPlaceholder(site.url)
    ? (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000")
    : site.url
)

/** An absolute URL on this site. */
export const absoluteUrl = (path: string) => new URL(path, siteUrl).href
