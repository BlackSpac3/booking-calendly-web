"use client"

import type { Dialog } from "@base-ui/react/dialog"
import type { Drawer } from "@base-ui/react/drawer"
import { IconArrowLeft, IconChevronRight, IconX } from "@tabler/icons-react"
import { useEffect, useRef } from "react"

import { ErrorNote } from "@/components/forms/form-notices"
import { PhoneButton } from "@/components/site/live-details"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { actions, booking, bookingModal as copy, visit } from "@/content"
import { cn } from "@/lib/utils"

/** The dialog's or the drawer's own title and close button. */
export type ModalParts = Pick<
  typeof Dialog | typeof Drawer,
  "Title" | "Description" | "Close"
>

/** The top of every screen in the modal. Focus moves here when the screen changes. */
export function PanelHeader({
  parts: { Title, Description, Close },
  title,
  description,
  progress,
  onBack,
}: {
  parts: ModalParts
  title: string
  description?: string
  progress?: string
  onBack?: () => void
}) {
  const titleRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => titleRef.current?.focus(), [title])
  return (
    <header className="flex items-start gap-3 px-5 pt-5 pb-5 md:px-8 md:pt-7">
      {onBack && (
        <Button
          variant="ghost"
          size="icon"
          aria-label={copy.back}
          onClick={onBack}
          className="-mt-1 -ml-2"
        >
          <IconArrowLeft className="size-5" />
        </Button>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        {progress && (
          <p className="text-sm text-muted-foreground">{progress}</p>
        )}
        <Title
          ref={titleRef}
          tabIndex={-1}
          className="text-2xl font-medium tracking-tight outline-none"
        >
          {title}
        </Title>
        {description && (
          <Description className="leading-relaxed text-pretty text-muted-foreground">
            {description}
          </Description>
        )}
      </div>
      <Close
        render={<Button variant="secondary" size="icon" />}
        aria-label={actions.close}
        className="-mt-1 -mr-1"
      >
        <IconX className="size-5" />
      </Close>
    </header>
  )
}

export function PanelBody({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("px-5 pb-6 md:px-8 md:pb-8", className)} {...props} />
  )
}

export const panelLinkClass =
  "flex items-center gap-1.5 py-1 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"

/** One answer in a list where picking it moves on to the next screen. */
export function PanelChoice({
  title,
  isCurrent,
  onClick,
}: {
  title: string
  isCurrent: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={isCurrent || undefined}
      className="group/choice flex h-full w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-colors outline-none hover:border-foreground/30 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring aria-current:border-tint-border aria-current:bg-tint"
    >
      <span className="font-medium">{title}</span>
      <IconChevronRight
        aria-hidden
        className="size-4.5 shrink-0 text-muted-foreground transition-transform group-hover/choice:translate-x-0.5"
      />
    </button>
  )
}

/** One answer in a list where several can be picked. */
export function PanelCheck({
  title,
  detail,
  isChecked,
  onChange,
}: {
  title: string
  detail?: string
  isChecked: boolean
  onChange: (isChecked: boolean) => void
}) {
  return (
    <label className="flex h-full cursor-pointer items-center gap-3.5 rounded-2xl border px-4 py-3.5 transition-colors hover:border-foreground/30 hover:bg-muted has-checked:border-tint-border has-checked:bg-tint has-focus-visible:ring-2 has-focus-visible:ring-ring">
      <Checkbox
        checked={isChecked}
        onCheckedChange={onChange}
        className="rounded-sm focus-visible:ring-0"
      />
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="font-medium">{title}</span>
        {detail && (
          <span className="text-sm text-muted-foreground">{detail}</span>
        )}
      </span>
    </label>
  )
}

/** What went wrong with the last try, and whether calling is the way on. */
export type Notice = { message: string; canCall?: boolean }

export function FlowNotice({ notice }: { notice?: Notice }) {
  if (!notice) return null
  return (
    <div className="flex flex-col items-start gap-3">
      <ErrorNote>{notice.message}</ErrorNote>
      {notice.canCall && <PhoneButton variant="outline" />}
    </div>
  )
}

/** The bar with a screen's main button. Stays in view while the rest scrolls. */
export function PanelFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "sticky bottom-0 z-10 flex items-center justify-between gap-4 border-t bg-popover px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:px-8",
        className
      )}
      {...props}
    />
  )
}

/** Shown once a request is in, with what to have ready. */
export function Received({
  parts,
  title,
  body,
  children,
  onClose,
}: {
  parts: ModalParts
  title: string
  body: string
  /** About this request, such as its reference. */
  children?: React.ReactNode
  onClose: () => void
}) {
  return (
    <>
      <PanelHeader parts={parts} title={title} description={body} />
      <PanelBody className="flex flex-col gap-6">
        {children}
        <section className="flex flex-col gap-3">
          <h3 className="font-medium">{visit.bring.title}</h3>
          <ul className="flex flex-col gap-2.5 text-sm leading-relaxed text-muted-foreground">
            {visit.bring.items.map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                />
                {item}
              </li>
            ))}
          </ul>
        </section>
        <p className="text-sm text-muted-foreground">
          {booking.cancellationPolicy}
        </p>
      </PanelBody>
      <PanelFooter className="justify-end">
        <Button size="lg" onClick={onClose}>
          {copy.done}
        </Button>
      </PanelFooter>
    </>
  )
}
