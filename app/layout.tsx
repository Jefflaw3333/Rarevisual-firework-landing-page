import type { Metadata } from 'next'
import { Manrope, Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'
import { cn } from "@/lib/utils"
import { GoogleAnalytics } from '@next/third-parties/google'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant-garamond',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Rare Visual | Handcrafted Emotional Objects',
  description: 'Handcrafted doll charms and emotive accessories.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={cn(
        inter.variable,
        cormorantGaramond.variable,
        manrope.variable,
        "min-h-screen bg-background font-sans antialiased"
      )}>
        {children}
        <GoogleAnalytics gaId="G-XYZ" /> {/* TODO: Replace G-XYZ with your actual GA4 Measurement ID */}
      </body>
    </html >
  )
}
