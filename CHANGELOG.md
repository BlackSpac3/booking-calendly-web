# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versions: [SemVer](https://semver.org/).

## [Unreleased]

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
