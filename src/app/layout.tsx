import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"
import { AppShell } from "@/components/layout/AppShell"

const neueHaasGrotesk = localFont({
  src: [
    { path: "../fonts/neue-haas-grotesk/neuehaasgrottext-55roman-trial.otf", weight: "400" },
    { path: "../fonts/neue-haas-grotesk/neuehaasgrottext-65medium-trial.otf", weight: "500" },
    { path: "../fonts/neue-haas-grotesk/neuehaasgrottext-75bold-trial.otf", weight: "700" },
  ],
  variable: "--font-neue-haas",
})

export const metadata: Metadata = {
  title: "TrackPath",
  description: "Acompanhe seus progressos.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${neueHaasGrotesk.variable} antialiased`}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}