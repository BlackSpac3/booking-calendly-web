import { site } from "@/content/site"

/** Search and sharing details. Page titles and descriptions sit in each page's `meta`. */
export const seo = {
  locale: "en_CA",
  /** The share card shown when a link is posted. */
  shareImage: {
    alt: `${site.name}: verified, at your door. Mobile fingerprinting and ID verification in ${site.baseCity} and the ${site.region}.`,
    tagline: `Mobile fingerprinting and ID verification in ${site.baseCity} and the ${site.region}`,
    /** As drawn in the header logo. */
    wordmark: { name: "DOORZY", line: "BOOKING BC" },
  },
}
