import type { Metadata } from "next"
import { Inter, Montserrat } from "next/font/google"

import "./globals.css"
import { BookingProvider } from "@/components/booking/booking-provider"
import { MobileCta } from "@/components/site/mobile-cta"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { QueryProvider } from "@/components/query-provider"
import { MotionProvider } from "@/components/motion/motion-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { seo, site } from "@/content"
import { siteUrl } from "@/lib/site-url"
import { businessJsonLd, toJsonLd } from "@/lib/structured-data"
import { cn } from "@/lib/utils"

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-heading",
})

const inter = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: site.title(), template: site.title("%s") },
  description: site.description,
  // Defaults for pages without their own, such as the 404 page.
  openGraph: {
    siteName: site.name,
    locale: seo.locale,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en-CA"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={cn("antialiased", inter.variable, montserrat.variable)}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toJsonLd(businessJsonLd()) }}
        />
        <ThemeProvider>
          <MotionProvider>
            <QueryProvider>
              <BookingProvider>
                <SiteHeader />
                {children}
                <SiteFooter />
                <MobileCta />
              </BookingProvider>
            </QueryProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
