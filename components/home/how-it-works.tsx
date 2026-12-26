import { home } from "@/app/(home)/content"
import { RevealGroup, RevealItem } from "@/components/motion/reveal"
import { SectionHeading } from "@/components/sections/section-heading"

export function HowItWorks() {
  const { howItWorks } = home
  return (
    <section
      aria-labelledby="how-title"
      className="mx-auto max-w-6xl px-5 pb-24 lg:px-8 lg:pb-32"
    >
      <SectionHeading id="how-title">{howItWorks.title}</SectionHeading>
      {/* Steps arrive in reading order, a beat apart, to show the sequence. */}
      <RevealGroup
        as="ol"
        stagger={0.09}
        className="mt-12 grid rounded-3xl surface p-2 sm:grid-cols-2 lg:grid-cols-4"
      >
        {howItWorks.steps.map((step, index) => (
          <RevealItem
            as="li"
            key={step.title}
            className="flex flex-col gap-2.5 p-5 sm:p-6"
          >
            <span
              aria-hidden
              className="mb-4 grid size-12 place-items-center rounded-full panel-gold text-lg font-medium"
            >
              {index + 1}
            </span>
            <h3 className="text-lg font-medium tracking-tight">{step.title}</h3>
            <p className="max-w-sm leading-relaxed text-muted-foreground">
              {step.description}
            </p>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  )
}
