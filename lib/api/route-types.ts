import type { QueryKey } from "@tanstack/react-query"

type HttpMethod = "GET" | "POST"

export type RouteRequest<TMethod extends HttpMethod = HttpMethod> = {
  method: TMethod
  url: string
  params?: Record<string, string | number | undefined>
  data?: object
}

/** Every successful response uses this envelope. */
export type ApiSuccessBody<T> = { status_code: "00"; status: string; data: T }

type Transform<TResponse, TResult> = (
  body: ApiSuccessBody<TResponse>
) => TResult

/** A transform is required whenever the result differs from the response. */
type TransformOption<TResponse, TResult> = [TResponse] extends [TResult]
  ? { transformResponse?: Transform<TResponse, TResult> }
  : { transformResponse: Transform<TResponse, TResult> }

type Route<TKind, TMethod extends HttpMethod, TParams, TResponse, TResult> = {
  kind: TKind
  request: (params: TParams) => RouteRequest<TMethod>
  transformResponse: Transform<TResponse, TResult>
}

export type QueryRoute<TParams, TResponse, TResult> = Route<
  "query",
  "GET",
  TParams,
  TResponse,
  TResult
>

export type MutationRoute<TParams, TResponse, TResult> = Route<
  "mutation",
  "POST",
  TParams,
  TResponse,
  TResult
> & {
  /** Query keys to refresh after a success. Nothing else is refetched. */
  invalidates?: QueryKey[]
}

type Definition<TRoute, TResponse, TResult> = Omit<
  TRoute,
  "kind" | "transformResponse"
> &
  TransformOption<TResponse, TResult>

const unwrapData = (body: ApiSuccessBody<unknown>) => body.data

/** Describes a GET endpoint for `createQueryOptions`. */
export function defineQuery<TParams, TResponse, TResult = TResponse>(
  route: Definition<QueryRoute<TParams, TResponse, TResult>, TResponse, TResult>
) {
  return {
    transformResponse: unwrapData,
    ...route,
    kind: "query",
  } as QueryRoute<TParams, TResponse, TResult>
}

/** Describes a sending endpoint for `createMutationOptions`. */
export function defineMutation<TParams, TResponse, TResult = TResponse>(
  route: Definition<
    MutationRoute<TParams, TResponse, TResult>,
    TResponse,
    TResult
  >
) {
  return {
    transformResponse: unwrapData,
    ...route,
    kind: "mutation",
  } as MutationRoute<TParams, TResponse, TResult>
}

export type ParamsOf<TRoute> = TRoute extends {
  request: (params: infer TParams) => unknown
}
  ? TParams
  : never

export type ResultOf<TRoute> = TRoute extends {
  transformResponse: (body: never) => infer TResult
}
  ? TResult
  : never
