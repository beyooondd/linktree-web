import type { Metadata } from 'next'
import { Cinzel, EB_Garamond, Cormorant_Garamond } from 'next/font/google'
import './globals.css'

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cinzel',
  display: 'swap',
})

const ebGaramond = EB_Garamond({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-eb-garamond',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Luna Marrow — Tattoo Artist · Illustrator · Storyteller',
  description:
    'I create timeless tattoos and illustrations inspired by symbolism, mythology and the unseen.',
  openGraph: {
    title: 'Luna Marrow',
    description: 'Tattoo Artist · Illustrator · Storyteller',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${ebGaramond.variable} ${cormorant.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
