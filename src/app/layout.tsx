import type { Metadata } from 'next'
import { Inter, JetBrains_Mono, Quicksand } from 'next/font/google'
import { profile } from '@/data/profile'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

const quicksand = Quicksand({
  subsets: ['latin'],
  variable: '--font-neon',
  weight: ['700'],
})

export const metadata: Metadata = {
  title: profile.meta.title,
  description: profile.meta.description,
  keywords: profile.meta.keywords,
  authors: [{ name: profile.name }],
  openGraph: {
    title: profile.meta.title,
    description: profile.meta.description,
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} ${quicksand.variable}`}>
      <body className="font-sans antialiased night">
        {children}
      </body>
    </html>
  )
}
