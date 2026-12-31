# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versions: [SemVer](https://semver.org/).

## [Unreleased]

## [0.6.0] - 2026-12-31

### Added

- Bookings go to the real backend (F-005): live cities, services and open times, a review before sending, and a reference once the time is held.
- Several services in one visit, the number of people, the visit address, and times in the customer's own timezone.
- If no answer comes back after sending, the site keeps the request and offers to send it again without booking twice, even after the window is closed.
- Contact and urgent forms send real messages.
- Phone, email, address and cities on every page come from the backend. The About page can be switched off there too.
- `npm run fake-api` and `npm run dev:fake`, to work without the backend.

### Changed

- The home page's weekly schedule is now a simple list of cities that opens the calendar, because the backend has no weekly days.
- "Not sure yet" in the booking window is now a link to the contact form.
- Booking works by keyboard from start to finish: focus no longer jumps away when a button switches off or disappears, and the outline on buttons is clear.

### Removed

- The mock database, its emails and the `/admin` page. The backend has its own dashboard.

## [0.5.0] - 2026-12-26

### Added

- New service: background checks and clearances, bookable online and in the contact form's topics (F-004).
- A page for each service at `/services/<name>`, plus one for corporate and group appointments, all in the sitemap. The structured data links each service to its page.
- Service pages list what to have ready and how to book.
- "Contact us" section at the end of the home page with phone, email, hours and cities.
- First test script: `npm test`.

### Changed

- Light is now the default look, in off-white, black, gold and beige. Dark is still in the header switch.
- The home page opens with what Doorzy does and where, a "Book an appointment" button, the phone number and the services. New section order, and "How to book" has four steps.
- Booking starts with the service, then city, day and time, and details. The last step shows the price, travel fee and visit length once they're filled in, and says that it's a request until we confirm.
- Services page is now an overview of cards. Old links such as `/services#security` still work.
- Clearer names: "Identity verification" (was "ID verification") and "Security guard services" (was "Security guards").
- The hero artwork is smaller, with two labels instead of four, fainter background arches and a slower, softer scan.
- Greyed-out weekdays in the city picker are easier to read.
- New share image and page descriptions to match.

### Removed

- The scrolling strip, the pulsing glow behind the hero artwork, the drifting of its labels, and the arches behind inner page headers.
- "Licensed" from the security guards copy, until the licence number is confirmed.

## [0.4.0] - 2026-12-23

### Added

- "Other services" link to doorzycorp.com in the header, mobile menu, footer and Services page. Opens in a new tab.
- Booking modal (F-003): a dialog on desktop, a drawer from the bottom on phones. Pick a city, then a day and time on a month calendar, then leave your details.
- Bookable times: one-hour slots within each city's hours, 9 am to 5 pm until the hours are set. A time stops being offered once a booking for it is confirmed, and the server checks it again when the request is sent.

### Changed

- Every dropdown, in the customer forms and admin, now uses the site's own styled select instead of the browser's.
- Every booking button opens the modal. Urgent requests and the paused message are in it too.
- Request emails and the admin inbox show the time as well as the day, and the copy says customers pick a time.
- The site's name is now "Doorzy™" (was "Doorzy BC"), with the ™ in the logo, page titles, share image, emails and copy.
- New hero headline: "Knock, knock. You're verified."
- Hero image: two more tags, "Appointment confirmed" and "Fingerprints taken". "We come to you" now reads "At your doorstep", and the headings that used it on the home and About pages are reworded.
- The business is described as based in BC instead of Langley. Langley stays in the list of cities served.
- The contact person's name is a placeholder, "[Contact Person]".

### Fixed

- Button hover states: buttons on gold cards no longer turn see-through in dark mode, and the header's Book now fills with gold.
- Admin: after a request is updated, its status menu shows the new status instead of the first one.
- The glow behind the home page's services heading no longer ends in a hard line.

### Removed

- The Book page. Old `/book` links open the modal on the home page with the same choices.

## [0.3.0] - 2026-12-21

### Added

- SEO and sharing (F-002): canonical links, Open Graph and Twitter tags on every public page, and a branded 1200×630 share image (the lit doorway print, "Verified. At your door." and the logo).
- Business details as JSON-LD (`ProfessionalService`) for search results, built from the content files. Values still in brackets are left out.
- `robots.txt` (keeps `/admin` out) and `sitemap.xml` with the five public pages.
- Branded 404 page with links to home, services and booking.
- Loading state (the mark fades in and breathes) and an error page with a retry button.
- Apple touch icon on a dark tile.

### Changed

- Favicon is now the gold mark alone, without the black square. It uses a deeper gold on light browser themes.
- Page descriptions rewritten to name the services and cities.
- `metadataBase` comes from `site.url`, falling back to `NEXT_PUBLIC_SITE_URL`, then `http://localhost:3000`, until the live domain is known.

## [0.2.0] - 2026-12-21

### Added

- Motion on the public pages (F-001): scroll reveals, a live hero scanner, a scrolling strip of what people book for, city and form cross-fades, a sliding tab on the book page, and press feedback on buttons. Reduced motion is respected.

### Changed

- Hero background is now a field of faint gold ridges spreading out from the fingerprint, in place of the dot grid.
- Inner page headers use evenly spaced doorway arches in place of the dot grid.
- More space between the page header and the content on About, Book and Contact.

## [0.1.0] - 2026-12-21

First working version of the Doorzy BC booking site.

### Added

- Pages: home, services, about, contact and book, plus an admin page for development.
- Booking by city and weekday, with set days for Langley and rotating days for other cities.
- Urgent requests, a Book now on/off switch with a custom message, and closed dates.
- Requests confirmed by hand, with "request received" and follow-up emails.
- Contact form with a topic picked from the link.
- Black and gold theme in light and dark mode.
- Mock data store in `.mock-data/` until a real backend is chosen.
- All site copy in content files, with placeholders for details the client hasn't supplied.
- README describing the product, tech stack, setup and versioning.
