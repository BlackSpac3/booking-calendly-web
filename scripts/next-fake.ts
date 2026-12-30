/**
 * Runs a Next.js command against the fake API, such as `next-fake.ts dev`.
 * Next.js can't be started with `--env-file`. Values loaded here win over the
 * ones in `.env.local`.
 */
import { createRequire } from "node:module"

process.loadEnvFile(".env.fake")
createRequire(import.meta.url)("next/dist/bin/next")
