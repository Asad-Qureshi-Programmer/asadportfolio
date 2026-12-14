import { Geist } from 'next/font/google'
import { Unbounded } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { profile, siteUrl } from '@/data/profile'
import './globals.css'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
})

const unbounded = Unbounded({
  subsets: ['latin'],
  variable: '--font-unbounded',
  display: 'swap',
})

const title = `${profile.name} | Full Stack Engineer`

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${profile.name}`,
  },
  description: profile.description,
  authors: [{ name: profile.name, url: profile.github }],
  keywords: ['Full Stack Developer', 'MERN Stack', 'React', 'Node.js', 'MongoDB', 'Express', 'Portfolio'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: profile.name,
    title,
    description: profile.description,
    url: siteUrl,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: profile.description,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: '/icon.svg',
  },
}

export const viewport = {
  themeColor: '#0b0d17',
  colorScheme: 'dark',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${unbounded.variable} bg-canvas`} data-scroll-behavior="smooth">
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-canvas"
        >
          Skip to content
        </a>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
