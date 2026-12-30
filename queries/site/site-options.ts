import { SITE_QUERIES } from "../../lib/api/routes/site/site-routes.ts"
import { createQueryOptions } from "../factories/query-options-factory.ts"

export const siteQueries = createQueryOptions(SITE_QUERIES, ["site"])
