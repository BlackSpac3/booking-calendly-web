# Doorzy™ — booking website

Doorzy™ is the booking website for a mobile service business based in British Columbia. It is separate from the parent company's site, [doorzycorp.com](https://www.doorzycorp.com/), which it links to as "Other services". Instead of customers travelling to a storefront, Doorzy comes to their home, office or job site.

This repo is the web client: the public site customers use to learn about the services and request a visit. Cities, services, hours and bookings are run from the backend's own dashboard.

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

1. **Book now** opens a modal on any page: a dialog on wide screens, a drawer from the bottom on phones. The customer picks one or more services, their city, how many people, and a day and time from the backend's open times. They can also see the times in their own timezone.
2. They fill in their details and look over a review the backend wrote. Nothing is booked until they press "Send request".
3. The backend holds the time and gives a reference, and Doorzy confirms by hand.
4. If no answer comes back, the site offers to send the identical request again, which can only be booked once.
5. An **urgent** request is sent as a contact message marked "Urgent request". It stays available while booking is paused.

**Pages**

| Route | Page |
|---|---|
| `/` | Home: hero, services, how to book, service areas, FAQ, contact details |
| `/services` | Overview of every service |
| `/services/<slug>` | One page per service, and one for group appointments. Slugs are in `content/services.ts` |
| `/about` | About Doorzy |
| `/contact` | Contact form, with a topic chosen from the link |
| `/book` | Redirects to the home page with the booking modal open. Takes `?city=`, `?date=`, `?service=<id>` and `?request=urgent` |

## Tech stack

| Layer | Choice |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, React Server Components, Turbopack dev server) |
| UI library | React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4, configured in CSS (`app/globals.css` `@theme`, no `tailwind.config.js`), `tw-animate-css` |
| Components | [shadcn/ui](https://ui.shadcn.com) (style `base-sera`) on [Base UI](https://base-ui.com) primitives, `class-variance-authority` for variants |
| Icons | Tabler Icons (`@tabler/icons-react`) |
| Theming | `next-themes`, light by default with a dark option (off-white, black and gold brand) |
| Code quality | ESLint 10 (`eslint-config-next`), Prettier 3 with the Tailwind plugin |
| Data | The booking backend, called from the browser with TanStack Query, axios and zod (see below) |

## Getting started

Requires Node.js 22.18 or later.

```bash
npm install
cp .env.example .env.local   # then fill in the backend addresses
npm run dev                  # http://localhost:3000
```

To work without the backend, run `npm run fake-api` in one terminal and `npm run dev:fake` in another. The top of `scripts/fake-api.ts` says how to try each error.

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check, no output |
| `npm test` | Unit tests in `lib/` and `queries/`, on Node's own test runner |
| `npm run fake-api` | A stand-in for the backend on port 4001 |
| `npm run dev:fake`, `npm run build:fake` | Dev server or build that uses the stand-in |
| `npm run format` | Prettier on all `.ts` and `.tsx` files |

## Project structure

```
app/                  routes; each has page.tsx and content.ts (its copy)
  (home)/             home page
  about/ contact/ services/
components/
  ui/                 shadcn/ui primitives
  site/               header, footer, navigation, theme toggle, and small pieces that show live details
  home/               home page sections
  services/           service card, used on the home and Services pages
  sections/           sections shared across pages (FAQ, paused notice…)
  booking/            booking modal: one file per step, calendar, urgent form
  forms/              shared form fields and the contact form
  brand/              logo and brand graphics
config/env.ts         picks the staging or live backend
content/              all shared copy: services, routes, FAQ, form and booking messages
hooks/                shared component logic, such as sending a booking or an enquiry
lib/                  logic without React: dates, open times, form rules
  api/                requests, errors and one folder of typed routes per feature
queries/              TanStack Query options and hooks, one folder per feature
scripts/              the stand-in backend
```

**Copy lives in content files, never in components.** Shared text is in `content/*.ts` and page-only text in `app/<route>/content.ts`. Text the client hasn't supplied yet is written in square brackets, for example `"[Email]"`. See [content/README.md](content/README.md).

## Data

The browser calls the booking backend directly. `config/env.ts` picks the address: live when `NEXT_PUBLIC_VERCEL_ENV` is `production`, staging everywhere else.

| Variable | What it is |
|---|---|
| `NEXT_PUBLIC_API_URL_STAGING` | Staging backend, for local work and previews |
| `NEXT_PUBLIC_API_URL_LIVE` | Live backend. A live build stops if it's missing |
| `NEXT_PUBLIC_VERCEL_ENV` | Set by Vercel. On another host, set it to `production` for the live site, or the live site will use staging |

They're read when the site is built, so build again after changing one. Anyone can see them in the browser, so never put a secret in one.

A request goes through these layers. Components only use the last one:

1. **Types** in `lib/api/routes/<feature>/<feature>-routes.types.ts`
2. **Route** in `<feature>-routes.ts` beside it, with `defineQuery` or `defineMutation`
3. **Options** in `queries/<feature>/<feature>-options.ts`, made by a factory
4. **Hook** in `queries/<feature>/use-<feature>-queries.ts` or `-mutations.ts`

To add an endpoint, add its types, its route and its hook. The options come from the factory. Every failure is an `ApiError` with a `kind`. Searches are tried again after a lost connection or a server error; sends never are, because a second enquiry would be a second message.

The booking's one-time key and the customer's details stay in memory. Never log or store them, or put them in an address.

## Versioning

[Semantic Versioning](https://semver.org): before 1.0.0, a batch of fixes bumps the patch number (0.1.0 → 0.1.1) and a finished feature bumps the minor number (0.1.1 → 0.2.0). Commits follow [Conventional Commits](https://www.conventionalcommits.org) (`feat:`, `fix:`, `docs:`…).
