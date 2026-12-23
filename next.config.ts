import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // The Book page is now a modal. Old links open it on the home page, and keep
  // their `city`, `date`, `service` and `request` values.
  redirects: () => [
    { source: "/book", destination: "/?book=1", permanent: true },
  ],
}

export default nextConfig
