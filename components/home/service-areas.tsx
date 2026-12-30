import { home } from "@/app/(home)/content"
import { Reveal } from "@/components/motion/reveal"
import { CityPicker } from "@/components/home/city-picker"
import { SectionHeading } from "@/components/sections/section-heading"

export function ServiceAreas() {
  return (
    <section
      id="areas"
      aria-labelledby="areas-title"
      className="mx-auto max-w-6xl px-5 pb-24 lg:px-8 lg:pb-32"
    >
      <SectionHeading id="areas-title" description={home.areas.description}>
        {home.areas.title}
      </SectionHeading>
      <Reveal variant="scale" delay={0.08} className="mx-auto mt-12 max-w-272">
        <CityPicker />
      </Reveal>
    </section>
  )
}
