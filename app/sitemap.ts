import type { MetadataRoute } from "next"

import { routes, servicePage, servicePages } from "@/content"
import { absoluteUrl } from "@/lib/site-url"

/** The public pages. `/admin` stays out. */
const pages = [
  { path: routes.home, priority: 1 },
  { path: routes.services, priority: 0.9 },
  ...servicePages.map(({ slug }) => ({
    path: servicePage(slug),
    priority: 0.8,
  })),
  { path: routes.about, priority: 0.6 },
  { path: routes.contact, priority: 0.6 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, priority }) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly",
    priority,
  }))
}
