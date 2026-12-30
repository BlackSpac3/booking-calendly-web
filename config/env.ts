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
  // Stops the build, so the live site can't fall back to staging.
  if (!liveUrl) throw new Error("NEXT_PUBLIC_API_URL_LIVE is not set")
  return { name: "live", apiBaseUrl: liveUrl }
}

/**
 * Stops a Vercel build that wasn't told whether it's live. Without this the
 * live site would quietly send its bookings to staging.
 */
export function checkHostEnv({
  isVercel,
  vercelEnv,
}: {
  isVercel: boolean
  vercelEnv?: string
}) {
  if (isVercel && !vercelEnv) {
    throw new Error(
      "NEXT_PUBLIC_VERCEL_ENV is not set. Turn on system environment variables in the Vercel project."
    )
  }
}

export const env = resolveEnv({
  // Written out in full: Next.js only fills in names it can see in the code.
  vercelEnv: process.env.NEXT_PUBLIC_VERCEL_ENV,
  stagingUrl: process.env.NEXT_PUBLIC_API_URL_STAGING,
  liveUrl: process.env.NEXT_PUBLIC_API_URL_LIVE,
})
