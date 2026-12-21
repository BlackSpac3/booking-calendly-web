import type { Metadata } from "next"

import { PageHeader } from "@/components/sections/page-header"
import { ButtonLink } from "@/components/site/button-link"
import { pageStates, routes } from "@/content"

const page = pageStates.notFound

export const metadata: Metadata = page.meta

/** Shown for any address that isn't a page. */
export default function NotFound() {
  return (
    <main>
      <PageHeader title={page.title} description={page.description}>
        <nav className="mt-4 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <ButtonLink href={routes.home} size="xl">
            {page.links.home}
          </ButtonLink>
          <ButtonLink href={routes.services} variant="outline" size="xl">
            {page.links.services}
          </ButtonLink>
          <ButtonLink href={routes.book} variant="outline" size="xl">
            {page.links.book}
          </ButtonLink>
        </nav>
      </PageHeader>
      <div className="pb-24 lg:pb-32" />
    </main>
  )
}
