import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://vaishnavidesaiportfolio.vercel.app'),
  title: 'Vaishnavi Desai — Editorial Strategy, Research & Audio Storytelling',
  description: 'Vaishnavi Desai is an editorial-minded content strategist working across research, non-fiction audio storytelling, writing and content development.',
  openGraph: {
    title: 'Vaishnavi Desai — Stories & Strategies',
    description: 'Editorial strategy, research, audio storytelling and writing.',
    url: 'https://vaishnavidesaiportfolio.vercel.app',
    siteName: 'Vaishnavi Desai Portfolio',
    images: [{ url: '/images/vaishnavi-desai-hero-2026.jpg', alt: 'Vaishnavi Desai' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vaishnavi Desai — Stories & Strategies',
    description: 'Editorial strategy, research, audio storytelling and writing.',
    images: ['/images/vaishnavi-desai-hero-2026.jpg'],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}
