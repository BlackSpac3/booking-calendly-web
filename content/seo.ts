import { site } from "@/content/site"

/** Search and sharing details. Page titles and descriptions sit in each page's `meta`. */
export const seo = {
  locale: "en_CA",
  /** The share card shown when a link is posted. */
  shareImage: {
    alt: `${site.name}: professional mobile fingerprinting and verification services in ${site.mainCity}, Surrey and the ${site.region}.`,
    tagline: `We come to you in ${site.mainCity}, Surrey and the ${site.region}`,
    /** As drawn in the header logo. */
    wordmark: "DOORZY",
  },
}
