import {
  MutationCache,
  QueryClient,
  type QueryKey,
} from "@tanstack/react-query"

import { isApiError } from "../lib/api/api-error.ts"

declare module "@tanstack/react-query" {
  interface Register {
    mutationMeta: { invalidates?: QueryKey[] }
  }
}

/** Asking again can bring back a lost connection or a busy server, not a 4xx. */
export function shouldRetry(failureCount: number, error: unknown) {
  if (isApiError(error, "network")) return failureCount < 2
  if (isApiError(error, "server")) return failureCount < 1
  return false
}

export function createQueryClient() {
  const queryClient: QueryClient = new QueryClient({
    defaultOptions: {
      // `always`: fail with a message when offline. The default would hold a
      // send and let it go out later without the customer knowing.
      queries: {
        retry: shouldRetry,
        networkMode: "always",
        staleTime: 30_000,
        refetchOnWindowFocus: true,
        refetchOnReconnect: true,
      },
      mutations: { retry: false, networkMode: "always" },
    },
    mutationCache: new MutationCache({
      onSuccess: (_data, _variables, _result, mutation) => {
        mutation.meta?.invalidates?.forEach((queryKey) => {
          void queryClient.invalidateQueries({ queryKey })
        })
      },
    }),
  })
  return queryClient
}
