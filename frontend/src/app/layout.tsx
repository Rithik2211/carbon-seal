import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'CarbonSeal',
  description: 'A no-code web app to issue, tokenize, trade, and monitor carbon credits with encrypted ESG compliance proofs on Avalanche.',
  keywords: ['carbon credits', 'ESG', 'blockchain', 'avalanche', 'compliance', 'sustainability'],
  authors: [{ name: 'CarbonSeal Team' }],
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
