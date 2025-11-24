import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/contexts/LanguageContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Taib ABROUG | Front End Engineer & Fullstack Developer',
    template: '%s | Taib ABROUG',
  },
  description:
    'Front End Engineer & Fullstack JS Developer with 5+ years of experience. Specialized in React.js, Node.js, Angular, Next.js, and TypeScript. Building accessible, pixel-perfect digital experiences for the web. Based in Monastir, Tunisia.',
  keywords: [
    'Taib ABROUG',
    'Front End Engineer',
    'Fullstack Developer',
    'React.js Developer',
    'Node.js Developer',
    'Angular Developer',
    'Next.js Developer',
    'TypeScript Developer',
    'Web Developer Tunisia',
    'Software Engineer',
    'JavaScript Developer',
    'React Native Developer',
    'Web Integration',
    'Pixel Perfect',
    'Portfolio',
  ],
  authors: [{ name: 'Taib ABROUG' }],
  creator: 'Taib ABROUG',
  publisher: 'Taib ABROUG',
  metadataBase: new URL('https://taibabro.com'),
  alternates: {
    canonical: '/',
    languages: {
      'en': '/en',
      'fr': '/fr',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: 'fr_FR',
    url: 'https://taibabro.com',
    siteName: 'Taib ABROUG - Portfolio',
    title: 'Taib ABROUG | Front End Engineer & Fullstack Developer',
    description:
      'Front End Engineer & Fullstack JS Developer with 5+ years of experience. Specialized in React.js, Node.js, Angular, Next.js, and TypeScript. Building accessible, pixel-perfect digital experiences.',
    images: [
      {
        url: '/portfolio-image.jpeg',
        width: 1200,
        height: 630,
        alt: 'Taib ABROUG - Front End Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Taib ABROUG | Front End Engineer & Fullstack Developer',
    description:
      'Front End Engineer & Fullstack JS Developer with 5+ years of experience. Specialized in React.js, Node.js, Angular, Next.js, and TypeScript.',
    images: ['/portfolio-image.jpeg'],
    creator: '@TaibABROUG',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
  verification: {
    // Add your verification codes here if needed
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}

