import { IconAlertTriangle, IconBolt } from "@tabler/icons-react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import {
  resetDemo,
  updateBooking,
  updateRequest,
  updateSchedule,
} from "@/app/admin/actions"
import { adminPage as page } from "@/app/admin/content"
import { controlClass } from "@/components/forms/text-field"
import { ButtonLink } from "@/components/site/button-link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Textarea } from "@/components/ui/textarea"
import { contactTopics, findService, forms, routes } from "@/content"
import { getLiveBooking } from "@/lib/live-booking"
import { getDb, type RequestStatus } from "@/lib/mock-db"
import { WEEKDAYS } from "@/lib/schedule"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: page.meta.title,
  robots: { index: false, follow: false },
}

const card = "flex flex-col gap-6 rounded-3xl surface p-6 sm:p-8"
const checkboxClass = "size-4 accent-(--primary)"
const statuses = Object.keys(page.requests.statuses) as RequestStatus[]

const when = new Intl.DateTimeFormat("en-CA", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "America/Vancouver",
})

/** Field names shown on a request card, in order. */
const requestFields: [string, string][] = [
  ["dateLabel", forms.fields.date],
  ["city", forms.fields.city],
  ["service", forms.fields.service],
  ["partySize", forms.fields.partySize],
  ["deadline", forms.fields.deadline],
  ["phone", forms.fields.phone],
  ["email", forms.fields.email],
  ["address", forms.fields.address],
  ["topic", forms.fields.topic],
  ["notes", forms.fields.notes],
  ["need", forms.fields.need],
  ["message", forms.fields.message],
]

export default async function AdminPage() {
  // Mock only: never reachable on a live site unless deliberately turned on.
  if (
    process.env.NODE_ENV === "production" &&
    process.env.ENABLE_MOCK_ADMIN !== "true"
  ) {
    notFound()
  }
  const [db, live] = await Promise.all([getDb(), getLiveBooking()])
  const requests = [...db.requests].sort(
    (a, b) =>
      Number(b.kind === "urgent" && b.status === "pending") -
        Number(a.kind === "urgent" && a.status === "pending") ||
      b.createdAt.localeCompare(a.createdAt)
  )

  return (
    <main className="mx-auto flex max-w-272 flex-col gap-4 px-5 pt-12 pb-24 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-4">
        <h1 className="text-4xl font-medium tracking-[-0.03em]">
          {page.title}
        </h1>
        <ButtonLink href={routes.home} variant="outline">
          {page.viewSite}
        </ButtonLink>
      </div>
      <p className="flex gap-2 rounded-2xl border border-dashed p-4 text-sm text-muted-foreground">
        <IconAlertTriangle aria-hidden className="size-5 shrink-0" />
        {page.mockNote}
      </p>

      <section aria-labelledby="booking-title" className={card}>
        <div className="flex flex-col gap-2">
          <h2
            id="booking-title"
            className="text-2xl font-medium tracking-tight"
          >
            {page.booking.title}
          </h2>
          <p className="max-w-[60ch] text-muted-foreground">
            {page.booking.description}
          </p>
          <p
            className={cn(
              "mt-2 self-start rounded-full px-3 py-1 text-sm font-medium",
              live.isOpen
                ? "bg-tint text-brand"
                : "bg-destructive/10 text-destructive"
            )}
          >
            {live.isOpen ? page.booking.statusOpen : page.booking.statusClosed}
          </p>
        </div>
        <form action={updateBooking} className="flex flex-col gap-6">
          <Label className="gap-3 text-base">
            <input
              type="checkbox"
              name="isOpen"
              defaultChecked={db.settings.isOpen}
              className={checkboxClass}
            />
            {page.booking.openLabel}
          </Label>
          <div className="flex flex-col gap-2">
            <Label htmlFor="pausedMessage">{page.booking.messageLabel}</Label>
            <Textarea
              id="pausedMessage"
              name="pausedMessage"
              defaultValue={db.settings.pausedMessage}
              className={cn(controlClass, "h-auto min-h-20")}
            />
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="pausedFrom">{page.booking.fromLabel}</Label>
              <Input
                id="pausedFrom"
                type="date"
                name="pausedFrom"
                defaultValue={db.settings.pausedFrom}
                aria-describedby="dates-hint"
                className={controlClass}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="pausedTo">{page.booking.toLabel}</Label>
              <Input
                id="pausedTo"
                type="date"
                name="pausedTo"
                defaultValue={db.settings.pausedTo}
                aria-describedby="dates-hint"
                className={controlClass}
              />
            </div>
            <p
              id="dates-hint"
              className="text-sm text-muted-foreground sm:col-span-2"
            >
              {page.booking.datesHint}
            </p>
          </div>
          <Button type="submit" size="lg" className="self-start">
            {page.booking.save}
          </Button>
        </form>
      </section>

      <section aria-labelledby="schedule-title" className={card}>
        <div className="flex flex-col gap-2">
          <h2
            id="schedule-title"
            className="text-2xl font-medium tracking-tight"
          >
            {page.schedule.title}
          </h2>
          <p className="max-w-[60ch] text-muted-foreground">
            {page.schedule.description}
          </p>
        </div>
        <form action={updateSchedule} className="flex flex-col gap-6">
          <div className="overflow-x-auto">
            <table className="w-full min-w-176 text-left text-sm">
              <thead className="text-muted-foreground">
                <tr className="border-b">
                  <th scope="col" className="py-3 pr-4 font-normal">
                    {page.schedule.cityColumn}
                  </th>
                  {WEEKDAYS.map((day) => (
                    <th
                      key={day.day}
                      scope="col"
                      className="px-1 py-3 text-center font-normal"
                    >
                      <abbr title={day.name} className="no-underline">
                        {day.short}
                      </abbr>
                    </th>
                  ))}
                  <th scope="col" className="px-3 py-3 text-center font-normal">
                    {page.schedule.fixedLabel}
                  </th>
                  <th scope="col" className="px-2 py-3 font-normal">
                    {page.schedule.startLabel}
                  </th>
                  <th scope="col" className="px-2 py-3 font-normal">
                    {page.schedule.endLabel}
                  </th>
                </tr>
              </thead>
              <tbody>
                {db.areas.map((area, index) => (
                  <tr key={area.city} className="border-b last:border-b-0">
                    <th scope="row" className="py-3 pr-4 font-medium">
                      {area.city}
                    </th>
                    {WEEKDAYS.map((day) => (
                      <td key={day.day} className="px-1 py-3 text-center">
                        <input
                          type="checkbox"
                          name={`${index}-day-${day.day}`}
                          defaultChecked={area.weekdays.includes(day.day)}
                          aria-label={`${area.city}, ${day.name}`}
                          className={checkboxClass}
                        />
                      </td>
                    ))}
                    <td className="px-3 py-3 text-center">
                      <input
                        type="checkbox"
                        name={`${index}-fixed`}
                        defaultChecked={area.isFixed}
                        aria-label={`${area.city}, ${page.schedule.fixedLabel}`}
                        className={checkboxClass}
                      />
                    </td>
                    <td className="px-2 py-3">
                      <Input
                        type="time"
                        name={`${index}-start`}
                        defaultValue={area.start}
                        aria-label={`${area.city}, ${page.schedule.startLabel}`}
                        className={cn(controlClass, "w-32")}
                      />
                    </td>
                    <td className="px-2 py-3">
                      <Input
                        type="time"
                        name={`${index}-end`}
                        defaultValue={area.end}
                        aria-label={`${area.city}, ${page.schedule.endLabel}`}
                        className={cn(controlClass, "w-32")}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Button type="submit" size="lg" className="self-start">
            {page.schedule.save}
          </Button>
        </form>
      </section>

      <section aria-labelledby="requests-title" className={card}>
        <div className="flex flex-col gap-2">
          <h2
            id="requests-title"
            className="text-2xl font-medium tracking-tight"
          >
            {page.requests.title}
          </h2>
          <p className="text-muted-foreground">{page.requests.emailNote}</p>
        </div>
        {requests.length === 0 && (
          <p className="text-muted-foreground">{page.requests.empty}</p>
        )}
        <ul className="flex flex-col gap-3">
          {requests.map((request) => {
            const { fields } = request
            return (
              <li
                key={request.id}
                className="flex flex-col gap-4 rounded-2xl border bg-background/50 p-5"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={cn(
                      "flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
                      request.kind === "urgent"
                        ? "bg-destructive/10 text-destructive"
                        : "bg-tint text-brand"
                    )}
                  >
                    {request.kind === "urgent" && (
                      <IconBolt aria-hidden className="size-3.5" />
                    )}
                    {page.requests.kinds[request.kind]}
                  </span>
                  <span className="rounded-full border px-2.5 py-0.5 text-xs">
                    {page.requests.statuses[request.status]}
                  </span>
                  <span className="text-sm font-medium">
                    {fields.firstName} {fields.lastName}
                  </span>
                  <span className="ml-auto text-xs text-muted-foreground">
                    {page.requests.received}{" "}
                    {when.format(new Date(request.createdAt))}
                  </span>
                </div>
                <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
                  {requestFields
                    .filter(([key]) => fields[key])
                    .map(([key, label]) => (
                      <div key={key} className="flex flex-col">
                        <dt className="text-muted-foreground">{label}</dt>
                        <dd className="break-words">
                          {key === "service"
                            ? (findService(fields[key])?.name ?? fields[key])
                            : key === "topic"
                              ? (contactTopics.find((t) => t.id === fields[key])
                                  ?.label ?? fields[key])
                              : fields[key]}
                        </dd>
                      </div>
                    ))}
                </dl>
                <form action={updateRequest} className="flex items-end gap-3">
                  <input type="hidden" name="id" value={request.id} />
                  <div className="flex flex-col gap-1">
                    <Label htmlFor={`status-${request.id}`} className="text-xs">
                      {page.requests.statusLabel}
                    </Label>
                    <NativeSelect
                      id={`status-${request.id}`}
                      name="status"
                      defaultValue={request.status}
                      className="h-9"
                    >
                      {statuses.map((status) => (
                        <NativeSelectOption key={status} value={status}>
                          {page.requests.statuses[status]}
                        </NativeSelectOption>
                      ))}
                    </NativeSelect>
                  </div>
                  <Button type="submit" variant="outline">
                    {page.requests.update}
                  </Button>
                </form>
              </li>
            )
          })}
        </ul>
      </section>

      <section aria-labelledby="outbox-title" className={card}>
        <div className="flex flex-col gap-2">
          <h2 id="outbox-title" className="text-2xl font-medium tracking-tight">
            {page.outbox.title}
          </h2>
          <p className="text-muted-foreground">{page.outbox.description}</p>
        </div>
        {db.emails.length === 0 && (
          <p className="text-muted-foreground">{page.outbox.empty}</p>
        )}
        <ul className="flex flex-col gap-2">
          {db.emails.map((email) => (
            <li key={email.id}>
              <details className="rounded-2xl border bg-background/50 p-4 [&_summary]:cursor-pointer">
                <summary className="flex flex-wrap gap-x-3 text-sm">
                  <span className="font-medium">{email.subject}</span>
                  <span className="text-muted-foreground">
                    {page.outbox.to} {email.to}
                  </span>
                </summary>
                <pre className="mt-4 font-sans text-sm leading-relaxed whitespace-pre-wrap text-muted-foreground">
                  {email.body}
                </pre>
              </details>
            </li>
          ))}
        </ul>
      </section>

      <form
        action={resetDemo}
        className="flex flex-wrap items-center gap-3 pt-4"
      >
        <Button type="submit" variant="ghost">
          {page.reset.label}
        </Button>
        <p className="text-sm text-muted-foreground">
          {page.reset.description}
        </p>
      </form>
    </main>
  )
}
