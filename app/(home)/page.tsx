import type { Metadata } from "next"

import { home } from "@/app/(home)/content"
import { ContactInfo } from "@/components/home/contact-info"
import { Hero } from "@/components/home/hero"
import { HowItWorks } from "@/components/home/how-it-works"
import { ServiceAreas } from "@/components/home/service-areas"
import { Services } from "@/components/home/services"
import { TrustStrip } from "@/components/home/trust-strip"
import { WhyDoorzy } from "@/components/home/why-doorzy"
import { FaqList } from "@/components/sections/faq-list"
import { VisitInfo } from "@/components/sections/visit-info"
import { routes } from "@/content"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  ...home.meta,
  path: routes.home,
})

/** The order the client asked for. Reviews go after `TrustStrip` once there are real ones. */
export default function Page() {
  return (
    <main>
      <Hero />
      <Services />
      <HowItWorks />
      <ServiceAreas />
      <WhyDoorzy />
      <TrustStrip />
      <VisitInfo />
      <FaqList title={home.questions.title} ids={home.questions.ids} />
      <ContactInfo />
    </main>
  )
}
