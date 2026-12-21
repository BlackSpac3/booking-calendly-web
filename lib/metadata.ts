import type { Metadata } from "next"

import { seo, site } from "@/content"

/**
 * The card from `app/opengraph-image.tsx`. A page that sets its own `openGraph`
 * loses the inherited image, so each page names it again.
 */
const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: seo.shareImage.alt,
  type: "image/png",
}

/**
 * Title, description, canonical link, Open Graph and Twitter tags for a public
 * page. Next merges metadata shallowly, so each page sets `openGraph` and
 * `twitter` whole.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  /** The page's name. Leave out for the home page, which uses the full title. */
  title?: string
  description: string
  path: string
}): Metadata {
  const fullTitle = site.title(title)
  return {
    title: title ?? { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      locale: seo.locale,
      type: "website",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareImage],
    },
  }
}
