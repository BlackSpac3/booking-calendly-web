import { contact, isPlaceholder, servicePage, services, site } from "@/content"
import { absoluteUrl, siteUrl } from "@/lib/site-url"

/**
 * The business as schema.org JSON-LD, for search results. Built from
 * `content/`, so it changes with the copy. Placeholders ("[Email]" and the
 * like) are left out.
 * TODO(client): add `openingHours` and `priceRange` once they're known.
 */
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": absoluteUrl("/#business"),
    name: site.name,
    description: site.description,
    url: siteUrl.href,
    image: absoluteUrl("/opengraph-image"),
    logo: absoluteUrl("/apple-icon.png"),
    telephone: contact.phone.href.replace("tel:", ""),
    ...(!isPlaceholder(contact.email) && { email: contact.email }),
    address: {
      "@type": "PostalAddress",
      addressRegion: site.base,
      addressCountry: "CA",
    },
    // Search engines read this before the backend's list of cities loads.
    areaServed: [
      { "@type": "City", name: site.mainCity },
      { "@type": "AdministrativeArea", name: site.region },
    ],
    parentOrganization: { "@type": "Organization", ...site.parentCompany },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.summary,
          url: absoluteUrl(servicePage(service.slug)),
        },
      })),
    },
  }
}

/** JSON-LD as a string that is safe inside a <script> tag. */
export const toJsonLd = (data: object) =>
  JSON.stringify(data).replace(/</g, "\\u003c")
