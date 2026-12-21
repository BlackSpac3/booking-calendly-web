import { home } from "@/app/(home)/content"
import { SectionHeading } from "@/components/sections/section-heading"

export function HowItWorks() {
  const { howItWorks } = home
  return (
    <section
      aria-labelledby="how-title"
      className="mx-auto max-w-6xl px-5 pb-24 lg:px-8 lg:pb-32"
    >
      <SectionHeading id="how-title">{howItWorks.title}</SectionHeading>
      <ol className="mt-12 grid rounded-3xl surface md:grid-cols-3">
        {howItWorks.steps.map((step, index) => (
          <li
            key={step.title}
            className="flex flex-col gap-2.5 border-b p-7 last:border-b-0 sm:p-9 md:border-r md:border-b-0 md:last:border-r-0"
          >
            <span
              aria-hidden
              className="mb-6 grid size-12 place-items-center rounded-full panel-gold text-lg font-medium"
            >
              {index + 1}
            </span>
            <h3 className="text-xl font-medium tracking-tight">{step.title}</h3>
            <p className="max-w-sm leading-relaxed text-muted-foreground">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}
