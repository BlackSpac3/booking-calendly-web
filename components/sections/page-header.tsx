import { GridBackdrop } from "@/components/brand/grid-backdrop"

const tiles: [number, number][] = [
  [-9, 1],
  [-8, 1],
  [-5, 3],
  [-1, 0],
  [3, 2],
  [7, 1],
  [8, 3],
]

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
    // Pulled up so the grid runs behind the clear header.
    <header className="relative isolate -mt-19 overflow-hidden px-5 pt-36 pb-16 text-center lg:px-8 lg:pt-44 lg:pb-20">
      <GridBackdrop
        tiles={tiles}
        className="-z-10 mask-[linear-gradient(black_30%,transparent_95%)]"
      />
      <div
        aria-hidden
        className="glow absolute inset-x-0 -bottom-48 -z-10 mx-auto h-96 max-w-4xl"
      />
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-5">
        <h1 className="text-fade text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.05] font-medium tracking-[-0.03em] text-balance">
          {title}
        </h1>
        {description && (
          <p className="max-w-[60ch] text-lg leading-relaxed text-pretty text-muted-foreground">
            {description}
          </p>
        )}
        {children}
      </div>
    </header>
  )
}
