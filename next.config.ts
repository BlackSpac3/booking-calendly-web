import type { NextConfig } from "next"

import { checkHostEnv } from "./config/env.ts"

checkHostEnv({
  isVercel: Boolean(process.env.VERCEL),
  vercelEnv: process.env.NEXT_PUBLIC_VERCEL_ENV,
})

const nextConfig: NextConfig = {
  // The Book page is now a modal. Old links open it on the home page, and keep
  // their `city`, `date`, `service` and `request` values.
  redirects: () => [
    { source: "/book", destination: "/?book=1", permanent: true },
  ],
}

export default nextConfig
