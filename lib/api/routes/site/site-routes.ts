import { defineQuery } from "../../route-types.ts"
import type { PublicConfig } from "./site-routes.types.ts"

export const SITE_QUERIES = {
  config: defineQuery<void, PublicConfig>({
    request: () => ({ method: "GET", url: "/public/config" }),
  }),
  timezones: defineQuery<void, string[]>({
    request: () => ({ method: "GET", url: "/public/timezones" }),
  }),
}
