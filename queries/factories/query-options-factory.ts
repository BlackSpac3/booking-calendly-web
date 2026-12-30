import {
  queryOptions,
  type QueryFunctionContext,
  type QueryKey,
} from "@tanstack/react-query"

import { request } from "../../lib/api/client.ts"
import type {
  ParamsOf,
  QueryRoute,
  ResultOf,
} from "../../lib/api/route-types.ts"

const toQueryOptions = <TResult>(
  queryKey: QueryKey,
  queryFn: (context: QueryFunctionContext) => Promise<TResult>
) => queryOptions({ queryKey, queryFn })

type QueryOptionsMap<TRoutes> = {
  [K in keyof TRoutes]: (
    ...args: [ParamsOf<TRoutes[K]>] extends [void]
      ? []
      : [params: ParamsOf<TRoutes[K]>]
  ) => ReturnType<typeof toQueryOptions<ResultOf<TRoutes[K]>>>
}

/**
 * Turns query routes into TanStack Query options under the same names, for
 * `useQuery`, `prefetchQuery`, `fetchQuery` and cache updates alike.
 */
export function createQueryOptions<
  TRoutes extends Record<string, QueryRoute<never, never, unknown>>,
>(routes: TRoutes, baseKey: string[]) {
  const entries = Object.entries(routes).map(([name, route]) => [
    name,
    (params?: unknown) =>
      toQueryOptions(
        [...baseKey, name, ...(params === undefined ? [] : [params])],
        async ({ signal }) =>
          route.transformResponse(
            await request<never>(route.request(params as never), { signal })
          )
      ),
  ])
  return Object.fromEntries(entries) as unknown as QueryOptionsMap<TRoutes>
}
