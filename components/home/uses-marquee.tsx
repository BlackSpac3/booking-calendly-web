import { home } from "@/app/(home)/content"
import { services } from "@/content"

/** Every reason people book prints or an ID check, from the services list. */
const uses = services
  .filter((service) => service.isBookable)
  .flatMap((service) => service.details.uses)

function Row({ isCopy = false }: { isCopy?: boolean }) {
  return (
    <ul
      aria-hidden={isCopy || undefined}
      className="flex shrink-0 items-center motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-3 data-copy:motion-reduce:hidden"
      data-copy={isCopy ? "" : undefined}
    >
      {uses.map((use) => (
        <li
          key={use}
          className="flex items-center gap-8 pr-8 text-sm whitespace-nowrap text-muted-foreground sm:text-base"
        >
          <span
            aria-hidden
            className="size-1.5 shrink-0 rounded-full bg-primary"
          />
          {use}
        </li>
      ))}
    </ul>
  )
}

/**
 * A slow strip of what Doorzy is booked for. The list is written twice and
 * moved by half its width, so the loop has no seam. It stops under the
 * pointer, and wraps as a still list for reduced motion.
 */
export function UsesMarquee() {
  return (
    <section
      aria-label={home.uses.label}
      className="group/marquee overflow-hidden mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] py-6 motion-reduce:mask-none"
    >
      <div className="flex w-max motion-safe:animate-marquee motion-safe:group-hover/marquee:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:px-5">
        <Row />
        <Row isCopy />
      </div>
    </section>
  )
}
