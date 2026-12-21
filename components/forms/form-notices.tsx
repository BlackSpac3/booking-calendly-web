"use client"

import {
  IconAlertCircle,
  IconCircleCheck,
  IconInfoCircle,
} from "@tabler/icons-react"
import { motion } from "motion/react"

import { EASE_ENTER } from "@/components/motion/reveal"
import { Button } from "@/components/ui/button"
import { forms, routes } from "@/content"
import { HONEYPOT, type FormState } from "@/lib/forms"

/** The hidden spam trap, plus the error summary when something is missing. */
export function FormNotices({ state }: { state: FormState }) {
  return (
    <>
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          {HONEYPOT}
          <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {process.env.NODE_ENV === "development" && (
        <p className="flex gap-2 rounded-2xl border border-dashed p-4 text-sm text-muted-foreground">
          <IconInfoCircle aria-hidden className="size-5 shrink-0" />
          <span>
            {forms.mockNote}{" "}
            <a
              href={routes.admin}
              className="font-medium text-foreground underline underline-offset-4"
            >
              {forms.mockAdminLink}
            </a>
          </span>
        </p>
      )}
      {state.status === "error" && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: EASE_ENTER }}
          role="alert"
          className="flex gap-2 rounded-2xl bg-destructive/10 p-4 text-sm text-destructive"
        >
          <IconAlertCircle aria-hidden className="size-5 shrink-0" />
          {state.errors?.form ?? forms.errors.summary}
        </motion.p>
      )}
    </>
  )
}

/** Replaces a form once it's sent. */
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
      initial={{ opacity: 0, scale: 0.97, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE_ENTER }}
      role="status"
      className="flex flex-col items-start gap-4 rounded-3xl surface p-8 sm:p-10"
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
