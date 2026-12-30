"use client"

import { IconAlertCircle, IconCircleCheck } from "@tabler/icons-react"
import { motion } from "motion/react"
import type { ReactNode } from "react"

import { EASE_ENTER } from "@/components/motion/reveal"
import { Button } from "@/components/ui/button"
import { forms } from "@/content"
import { bringIntoView, moveFocusTo } from "@/lib/bring-into-view"
import { HONEYPOT } from "@/lib/spam"

/** Something went wrong. Scrolls into view, and screen readers say it. */
export function ErrorNote({ children }: { children: ReactNode }) {
  return (
    <motion.p
      ref={bringIntoView}
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: EASE_ENTER }}
      role="alert"
      className="flex scroll-my-28 gap-2 rounded-2xl bg-destructive/10 p-4 text-sm text-destructive"
    >
      <IconAlertCircle aria-hidden className="size-5 shrink-0" />
      {children}
    </motion.p>
  )
}

/** The hidden spam trap, plus what went wrong with the last try. */
export function FormNotices({ error }: { error?: string }) {
  return (
    <>
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          {HONEYPOT}
          <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {error && <ErrorNote>{error}</ErrorNote>}
    </>
  )
}

/** Replaces a form once it's sent. Scrolls into view, as the form was taller. */
export function SentPanel({
  title,
  body,
  onReset,
}: {
  title: string
  body: string
  onReset: () => void
}) {
  return (
    <motion.div
      ref={moveFocusTo}
      tabIndex={-1}
      initial={{ opacity: 0, scale: 0.97, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE_ENTER }}
      role="status"
      className="flex scroll-my-28 flex-col items-start gap-4 rounded-3xl surface p-8 outline-none sm:p-10"
    >
      <motion.span
        className="grid size-12 place-items-center rounded-full panel-gold"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", duration: 0.5, bounce: 0.35, delay: 0.1 }}
      >
        <IconCircleCheck aria-hidden className="size-6" />
      </motion.span>
      <h2 className="text-2xl font-medium tracking-tight">{title}</h2>
      <p className="max-w-md leading-relaxed text-muted-foreground">{body}</p>
      <Button variant="outline" onClick={onReset}>
        {forms.sendAnother}
      </Button>
    </motion.div>
  )
}
