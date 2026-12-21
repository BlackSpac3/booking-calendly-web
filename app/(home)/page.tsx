import type { Metadata } from "next"

import { home } from "@/app/(home)/content"
import { HowItWorks } from "@/components/home/how-it-works"
import { Hero } from "@/components/home/hero"
import { ServiceAreas } from "@/components/home/service-areas"
import { Services } from "@/components/home/services"
import { TrustStrip } from "@/components/home/trust-strip"
import { UsesMarquee } from "@/components/home/uses-marquee"
import { WhyDoorzy } from "@/components/home/why-doorzy"
import { ClosingCta } from "@/components/sections/closing-cta"
import { FaqList } from "@/components/sections/faq-list"
import { VisitInfo } from "@/components/sections/visit-info"
import { routes } from "@/content"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  ...home.meta,
  path: routes.home,
})

export default function Page() {
  return (
    <main>
      <Hero />
      <UsesMarquee />
      <ServiceAreas />
      <Services />
      <HowItWorks />
      <WhyDoorzy />
      <TrustStrip />
      <VisitInfo />
      <FaqList title={home.questions.title} ids={home.questions.ids} />
      <ClosingCta
        title={home.closing.title}
        description={home.closing.description}
      />
    </main>
  )
}
