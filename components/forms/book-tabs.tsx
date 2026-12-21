"use client"

import { motion } from "motion/react"
import Link from "next/link"

import { cn } from "@/lib/utils"

/** Switches between the visit and urgent forms. The white pill slides to the chosen tab. */
export function BookTabs({
  label,
  tabs,
}: {
  label: string
  tabs: { label: string; href: string; isCurrent: boolean }[]
}) {
  return (
    <nav
      aria-label={label}
      className="grid grid-cols-2 gap-1 self-start rounded-full border bg-muted p-1"
    >
      {tabs.map((tab) => (
        <Link
          key={tab.href}
          href={tab.href}
          scroll={false}
          aria-current={tab.isCurrent ? "page" : undefined}
          className={cn(
            "relative rounded-full px-5 py-2.5 text-center text-sm font-medium transition-colors duration-200",
            tab.isCurrent
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {tab.isCurrent && (
            <motion.span
              layoutId="book-tab"
              aria-hidden
              className="absolute inset-0 -z-0 rounded-full bg-background shadow-sm"
              transition={{ type: "spring", duration: 0.35, bounce: 0.12 }}
            />
          )}
          <span className="relative">{tab.label}</span>
        </Link>
      ))}
    </nav>
  )
}
