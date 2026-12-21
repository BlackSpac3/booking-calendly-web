import { RidgeField } from "@/components/brand/ridge-field"

/** The top of every inner page: one heading and a short intro. */
export function PageHeader({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children?: React.ReactNode
}) {
  return (
    // Pulled up so the arches run behind the clear header.
    <header className="relative isolate -mt-19 overflow-hidden px-5 pt-36 pb-16 text-center lg:px-8 lg:pt-44 lg:pb-20">
      {/* Doorway arches rising from the glow at the bottom edge. */}
      <RidgeField
        variant="doorway"
        className="top-[calc(100%-3rem)] left-1/2 -z-10 w-[112rem]"
      />
      <div
        aria-hidden
        className="glow absolute inset-x-0 -bottom-48 -z-10 mx-auto h-96 max-w-4xl motion-safe:animate-breathe"
      />
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-5">
        <h1 className="text-fade text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.05] font-medium tracking-[-0.03em] text-balance motion-safe:animate-rise">
          {title}
        </h1>
        {description && (
          <p className="max-w-[60ch] text-lg leading-relaxed text-pretty text-muted-foreground motion-safe:animate-rise motion-safe:[animation-delay:70ms]">
            {description}
          </p>
        )}
        {children && (
          <div className="flex flex-col items-center motion-safe:animate-rise motion-safe:[animation-delay:140ms]">
            {children}
          </div>
        )}
      </div>
    </header>
  )
}
