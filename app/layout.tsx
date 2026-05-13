import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const space = Space_Grotesk({ subsets: ['latin'], variable: '--font-space' })

export const metadata: Metadata = {
  title: 'Ahmet Kutay Ural | Smart CV',
  description: 'AI-powered Smart CV for Ahmet Kutay Ural, Backend Engineer and Applied AI Engineer in London.',
  manifest: '/manifest.json',
  metadataBase: new URL('https://kutayural.com'),
  openGraph: {
    title: 'Ahmet Kutay Ural | Smart CV',
    description: 'AI-powered Smart CV for Ahmet Kutay Ural, Backend Engineer and Applied AI Engineer in London.',
    url: 'https://kutayural.com',
    siteName: 'Ahmet Kutay Ural Smart CV',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ahmet Kutay Ural | Smart CV',
    description: 'AI-powered Smart CV for Ahmet Kutay Ural.',
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon0.svg', type: 'image/svg+xml' },
      { url: '/icon.png', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png', type: 'image/png' },
    ],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${space.variable} font-body`}>
        {children}
      </body>
    </html>
  )
}
