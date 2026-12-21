import { home } from "@/app/(home)/content"
import { SectionHeading } from "@/components/sections/section-heading"

export function WhyDoorzy() {
  const { reasons } = home
  return (
    <section
      aria-labelledby="why-title"
      className="relative isolate overflow-hidden border-y bg-muted px-5 py-24 lg:px-8 lg:py-32"
    >
      <SectionHeading id="why-title">{reasons.title}</SectionHeading>
      <dl className="mx-auto mt-14 grid max-w-5xl gap-x-16 gap-y-10 sm:grid-cols-2">
        {reasons.items.map((reason) => (
          <div key={reason.title} className="flex flex-col gap-2 border-t pt-6">
            <dt className="text-xl font-medium tracking-tight">
              {reason.title}
            </dt>
            <dd className="leading-relaxed text-muted-foreground">
              {reason.description}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
