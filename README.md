# Doorzy™ — booking website

Doorzy™ is the booking website for a mobile service business based in British Columbia. It is separate from the parent company's site, [doorzycorp.com](https://www.doorzycorp.com/), which it links to as "Other services". Instead of customers travelling to a storefront, Doorzy comes to their home, office or job site. Each city in the Fraser Valley is served on set days of the week.

This repo is the web client: the public site customers use to learn about the services and request a visit, plus an admin page for running the schedule.

## The product

**Services**

| Service | What it covers |
|---|---|
| Fingerprinting | Immigration, US waivers, FBI, security licences, record suspensions, ink cards |
| Background checks and clearances | Criminal record checks and police certificates for work, immigration and licensing |
| Identity verification | Identity checks done as agent for lawyers, notaries and realtors |
| Affidavits and declarations | Commissioning of affidavits and statutory declarations |
| Security guard services | Guard services on request |

**How booking works** (Calendly-style, confirmed by hand)

1. **Book now** opens a modal on any page: a dialog on wide screens, a drawer from the bottom on phones. The customer picks a service (or "Not sure yet"), then their city, then a day and time from a calendar of that city's open days. Langley has fixed days and the other cities rotate.
2. They send a request with their name, phone and email, and get an email saying it was received. A time stops being offered once a booking for it is confirmed.
3. Doorzy confirms or declines each request by hand, and the customer gets a follow-up email.
4. An **urgent** request goes in a separate queue, and the reply promises a quick call.
5. The owner can switch **Book now** off with a custom message, or close bookings between two dates.

**Pages**

| Route | Page |
|---|---|
| `/` | Home: hero, services, how to book, service areas, FAQ, contact details |
| `/services` | Overview of every service |
| `/services/<slug>` | One page per service, and one for group appointments. Slugs are in `content/services.ts` |
| `/about` | About Doorzy |
| `/contact` | Contact form, with a topic chosen from the link |
| `/book` | Redirects to the home page with the booking modal open. Takes `?city=`, `?date=`, `?service=<id>` and `?request=urgent` |
| `/admin` | Booking switch, closed dates, city days and hours, request inbox, email outbox (development only, see below) |

## Tech stack

| Layer | Choice |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, React Server Components, Server Actions, Turbopack dev server) |
| UI library | React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4, configured in CSS (`app/globals.css` `@theme`, no `tailwind.config.js`), `tw-animate-css` |
| Components | [shadcn/ui](https://ui.shadcn.com) (style `base-sera`) on [Base UI](https://base-ui.com) primitives, `class-variance-authority` for variants |
| Icons | Tabler Icons (`@tabler/icons-react`) |
| Theming | `next-themes`, light by default with a dark option (off-white, black and gold brand) |
| Code quality | ESLint 10 (`eslint-config-next`), Prettier 3 with the Tailwind plugin |
| Data | Mock store in a local JSON file for now (see below) |

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check, no output |
| `npm test` | Unit tests in `lib/`, on Node's own test runner (Node.js 22.18 or later) |
| `npm run format` | Prettier on all `.ts` and `.tsx` files |

## Project structure

```
app/                  routes; each has page.tsx, content.ts (its copy) and actions.ts (its server actions)
  (home)/             home page
  about/ contact/ services/ admin/
  actions/booking.ts  server actions for the booking modal
  api/availability/   booking status and open times, read when the modal opens
components/
  ui/                 shadcn/ui primitives
  site/               header, footer, navigation, theme toggle
  home/               home page sections
  services/           service card, used on the home and Services pages
  sections/           sections shared across pages (FAQ, availability, schedule picker…)
  booking/            booking modal: steps, calendar, urgent form
  forms/              shared form fields and the contact form
  brand/              logo and brand graphics
content/              all shared copy and data: services, cities, routes, FAQ, emails
lib/                  logic: schedule rules, form handling, mock database, live booking state
```

**Copy lives in content files, never in components.** Shared text is in `content/*.ts` and page-only text in `app/<route>/content.ts`. Text the client hasn't supplied yet is written in square brackets, for example `"[Email]"`. See [content/README.md](content/README.md).

## Data and the admin page

There's no backend yet. Requests, settings and "sent" emails are stored by `lib/mock-db.ts` in `.mock-data/db.json` (git-ignored). No email is really sent: emails show up in the outbox on `/admin`.

- `/admin` is hidden in production builds. Build with `ENABLE_MOCK_ADMIN=true` to show it.
- To go live, replace the functions in `lib/mock-db.ts` with a real database and email service, and put `/admin` behind a sign-in. Nothing else has to change.

## Versioning

[Semantic Versioning](https://semver.org): before 1.0.0, a batch of fixes bumps the patch number (0.1.0 → 0.1.1) and a finished feature bumps the minor number (0.1.1 → 0.2.0). Commits follow [Conventional Commits](https://www.conventionalcommits.org) (`feat:`, `fix:`, `docs:`…).
