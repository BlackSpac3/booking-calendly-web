import { mutationOptions, type QueryKey } from "@tanstack/react-query"

import { request } from "../../lib/api/client.ts"
import type {
  MutationRoute,
  ParamsOf,
  ResultOf,
} from "../../lib/api/route-types.ts"

const toMutationOptions = <TParams, TResult>(
  mutationKey: QueryKey,
  mutationFn: (params: TParams) => Promise<TResult>,
  invalidates: QueryKey[] = []
) => mutationOptions({ mutationKey, mutationFn, meta: { invalidates } })

type MutationOptionsMap<TRoutes> = {
  [K in keyof TRoutes]: () => ReturnType<
    typeof toMutationOptions<ParamsOf<TRoutes[K]>, ResultOf<TRoutes[K]>>
  >
}

/**
 * Turns mutation routes into TanStack Query options under the same names.
 * The query client reads `meta.invalidates` after a success, so a component's
 * own `onSuccess` can't switch the refresh off.
 */
export function createMutationOptions<
  TRoutes extends Record<string, MutationRoute<never, never, unknown>>,
>(routes: TRoutes, baseKey: string[]) {
  const entries = Object.entries(routes).map(([name, route]) => [
    name,
    () =>
      toMutationOptions(
        [...baseKey, name],
        async (params: unknown) =>
          route.transformResponse(
            await request<never>(route.request(params as never))
          ),
        route.invalidates
      ),
  ])
  return Object.fromEntries(entries) as unknown as MutationOptionsMap<TRoutes>
}
