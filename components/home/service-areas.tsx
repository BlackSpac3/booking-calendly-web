import { home } from "@/app/(home)/content"
import { Reveal } from "@/components/motion/reveal"
import { SchedulePicker } from "@/components/sections/schedule-picker"
import { SectionHeading } from "@/components/sections/section-heading"
import { serviceAreas } from "@/content"
import { getLiveBooking } from "@/lib/live-booking"

export async function ServiceAreas() {
  const live = await getLiveBooking()
  return (
    <section
      id="areas"
      aria-labelledby="areas-title"
      className="mx-auto max-w-6xl px-5 pt-10 pb-24 lg:px-8 lg:pt-12 lg:pb-32"
    >
      <SectionHeading id="areas-title" description={home.areas.description}>
        {home.areas.title}
      </SectionHeading>
      <Reveal variant="scale" delay={0.08} className="mx-auto mt-12 max-w-272">
        <SchedulePicker areas={live.areas} blocked={live.blocked} />
        {serviceAreas.isSample && (
          <p className="mt-4 text-center text-sm text-muted-foreground">
            {serviceAreas.sampleNote}
          </p>
        )}
      </Reveal>
    </section>
  )
}
