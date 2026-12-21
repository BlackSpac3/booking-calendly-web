"use client"

import { IconPhone, IconRefresh } from "@tabler/icons-react"
import { useEffect } from "react"

import { PageHeader } from "@/components/sections/page-header"
import { ButtonLink } from "@/components/site/button-link"
import { Button } from "@/components/ui/button"
import { actions, contact, pageStates, routes } from "@/content"

const page = pageStates.error

/** Shown when a page fails to render. Retry fetches and renders it again. */
export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main>
      <PageHeader title={page.title} description={page.description}>
        <div className="mt-4 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Button size="xl" onClick={() => retry()}>
            <IconRefresh className="size-4.5" />
            {page.retry}
          </Button>
          <ButtonLink href={routes.home} variant="outline" size="xl">
            {page.home}
          </ButtonLink>
          <ButtonLink href={contact.phone.href} variant="ghost" size="xl">
            <IconPhone className="size-4.5" />
            {actions.callNumber}
          </ButtonLink>
        </div>
      </PageHeader>
      <div className="pb-24 lg:pb-32" />
    </main>
  )
}
