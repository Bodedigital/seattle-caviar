import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
})

const sans = Jost({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jost',
})

export const metadata: Metadata = {
  title: 'Seattle Caviar Co. — Sustainable Caviar, Delivered Overnight',
  description:
    'Sustainable caviar, truffles and hosting essentials from Seattle Caviar Co. Overnight delivery anywhere in the US, or visit the shop on Eastlake.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
