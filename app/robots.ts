import type { MetadataRoute } from "next"

import { routes } from "@/content"
import { absoluteUrl } from "@/lib/site-url"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: routes.admin },
    sitemap: absoluteUrl("/sitemap.xml"),
  }
}
