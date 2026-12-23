# Content

Every word on the site lives in one of two places, so copy changes in one spot and shows everywhere it is used.

| Where                    | What goes there                                                                                                                       |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| `content/*.ts`           | Shared across pages: business details, contact, routes and navigation, services, cities and days, booking status, FAQ, button labels. |
| `app/<route>/content.ts` | Copy used only on that page: headings, intros, section text.                                                                          |

Components never hold copy. They import it from these files.

## Placeholders

Anything the client hasn't supplied yet is written in square brackets, for example `"[Email]"` or `"[Price]"`. Placeholders show on the page as written, so they're easy to spot. Find them all with:

```
grep -rn '"\[' content app
```

Links built from a placeholder (an email or phone link) are shown as plain text until the real value is in. See `isPlaceholder` in `content/placeholder.ts`.

Items marked `TODO(client)` need a decision or legal check, not just a value.

## Mock mode

Forms, emails and the admin page run on a mock store (`lib/mock-db.ts`), saved to `.mock-data/db.json` on this computer. Nothing is really sent: the emails appear in the outbox on `/admin`.

- `/admin` controls the Book now switch and its message, closed dates, each city's days and hours, and the request inbox.
- The admin page is hidden in production builds. Build with `ENABLE_MOCK_ADMIN=true` to show it.
- To go live, swap the functions in `lib/mock-db.ts` for a real database and email service, and put `/admin` behind a sign-in.
