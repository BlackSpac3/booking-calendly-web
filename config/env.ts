type AppEnv = "staging" | "live"

type EnvVars = { vercelEnv?: string; stagingUrl?: string; liveUrl?: string }

/** The live site uses the live backend. Everything else uses staging. */
export function resolveEnv({ vercelEnv, stagingUrl, liveUrl }: EnvVars): {
  name: AppEnv
  apiBaseUrl: string
} {
  if (vercelEnv !== "production") {
    return { name: "staging", apiBaseUrl: stagingUrl ?? "" }
  }
  // Stops the build, so the live site can never fall back to staging.
  if (!liveUrl) throw new Error("NEXT_PUBLIC_API_URL_LIVE is not set")
  return { name: "live", apiBaseUrl: liveUrl }
}

export const env = resolveEnv({
  // Written out in full: Next.js only fills in names it can see in the code.
  vercelEnv: process.env.NEXT_PUBLIC_VERCEL_ENV,
  stagingUrl: process.env.NEXT_PUBLIC_API_URL_STAGING,
  liveUrl: process.env.NEXT_PUBLIC_API_URL_LIVE,
})
