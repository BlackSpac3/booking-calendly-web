import type { VariantProps } from "class-variance-authority"

import { SiteLink } from "@/components/site/site-link"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** A real link that looks like a Button, so it keeps link semantics. */
export function ButtonLink({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof SiteLink> &
  VariantProps<typeof buttonVariants>) {
  return (
    <SiteLink
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}
