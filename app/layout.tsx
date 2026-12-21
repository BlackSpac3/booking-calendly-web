import type { Metadata } from "next"
import { Inter, Montserrat } from "next/font/google"

import "./globals.css"
import { MobileCta } from "@/components/site/mobile-cta"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { MotionProvider } from "@/components/motion/motion-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { site } from "@/content"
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
  title: { default: site.title(), template: site.title("%s") },
  description: site.description,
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
        <ThemeProvider>
          <MotionProvider>
            <SiteHeader />
            {children}
            <SiteFooter />
            <MobileCta />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
