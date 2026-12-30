# Content

Every word on the site lives in one of two places, so copy changes in one spot and shows everywhere it is used.

| Where                    | What goes there                                                                                                                 |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| `content/*.ts`           | Shared across pages: business details, contact, routes and navigation, services, booking and form messages, FAQ, button labels. |
| `app/<route>/content.ts` | Copy used only on that page: headings, intros, section text.                                                                    |

Components never hold copy. They import it from these files.

## Placeholders

Anything the client hasn't supplied yet is written in square brackets, for example `"[Email]"` or `"[Price]"`. Placeholders show on the page as written, so they're easy to spot. Find them all with:

```
grep -rn '"\[' content app
```

Links built from a placeholder (an email or phone link) are shown as plain text until the real value is in. See `isPlaceholder` in `content/placeholder.ts`.

Items marked `TODO(client)` need a decision or legal check, not just a value.

## What comes from the backend instead

The phone number, email, address, cities, bookable services, open times and whether booking is open come from the backend's own dashboard. The values here are used until it answers, and when it can't be reached. See "Data" in the [main README](../README.md).
