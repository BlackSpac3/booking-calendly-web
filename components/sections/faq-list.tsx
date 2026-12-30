"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { RevealGroup, RevealItem } from "@/components/motion/reveal"
import { SectionHeading } from "@/components/sections/section-heading"
import { pickQuestions } from "@/content"
import { useSiteDetails } from "@/hooks/use-site-details"

/** A titled list of common questions, picked from the shared FAQ by id. */
export function FaqList({ title, ids }: { title: string; ids: string[] }) {
  const { cityList } = useSiteDetails()
  return (
    <section
      id="questions"
      aria-labelledby="questions-title"
      className="mx-auto max-w-3xl px-5 py-24 lg:py-32"
    >
      <SectionHeading id="questions-title">{title}</SectionHeading>
      <RevealGroup stagger={0.04} className="mt-12">
        <Accordion multiple className="gap-3">
          {pickQuestions(ids, cityList).map((item) => (
            <RevealItem key={item.id}>
              <AccordionItem className="rounded-2xl surface">
                <AccordionTrigger className="items-center rounded-2xl px-5 py-5 text-base font-medium hover:no-underline **:data-[slot=accordion-trigger-icon]:size-7 **:data-[slot=accordion-trigger-icon]:rounded-full **:data-[slot=accordion-trigger-icon]:bg-tint **:data-[slot=accordion-trigger-icon]:p-1.5 **:data-[slot=accordion-trigger-icon]:text-brand sm:px-6">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-6 text-base leading-relaxed text-muted-foreground sm:px-6 sm:pr-16">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            </RevealItem>
          ))}
        </Accordion>
      </RevealGroup>
    </section>
  )
}
