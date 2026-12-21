import { Reveal } from "@/components/motion/reveal"

export function SectionHeading({
  id,
  children,
  description,
}: {
  id: string
  children: React.ReactNode
  description?: string
}) {
  return (
    <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
      <h2
        id={id}
        className="text-3xl leading-tight font-medium tracking-[-0.022em] text-balance sm:text-4xl"
      >
        {children}
      </h2>
      {description && (
        <p className="max-w-[60ch] leading-relaxed text-pretty text-muted-foreground">
          {description}
        </p>
      )}
    </Reveal>
  )
}
