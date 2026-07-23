import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import './globals.css'

/* ─────────────────────────────────────────────
   FONTS
───────────────────────────────────────────── */

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-body',
  display: 'swap',
})

/* ─────────────────────────────────────────────
   SITE CONFIG
───────────────────────────────────────────── */

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://stancybeautyglam.com'
const siteName = "STANCY's Beauty Glam"
const siteDescription = 'Your destination for beauty, fashion, fragrance and lifestyle. Look good. Smell good. Feel unstoppable.'

/* ─────────────────────────────────────────────
   METADATA
───────────────────────────────────────────── */

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — Your Glow. Your Story.`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    'beauty',
    'fashion',
    'fragrance',
    'skincare',
    'lifestyle',
    'perfume',
    'diffuser',
    'gift sets',
    'Nigeria',
    'STANCY',
    'Arabian perfume',
    'luxury beauty Nigeria',
    'affordable luxury',
    'STANCY Beauty Glam',
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  formatDetection: {
    telephone: true,
    email: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: siteUrl,
    siteName: siteName,
    title: `${siteName} — Your Glow. Your Story.`,
    description: siteDescription,
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: `${siteName} — Look Good. Smell Good. Feel Unstoppable.`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteName,
    description: siteDescription,
    images: [`${siteUrl}/og-image.png`],
  },
  icons: {
    icon: [
      { url: '/logo.png', type: 'image/png' },
    ],
    apple: [
      { url: '/logo.png', type: 'image/png' },
    ],
    shortcut: '/logo.png',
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
  verification: {
    google: '',
  },
  alternates: {
    canonical: siteUrl,
  },
}

/* ─────────────────────────────────────────────
   ROOT LAYOUT
───────────────────────────────────────────── */

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable}`}
    >
      <body className="font-body antialiased bg-[#FAF6F1] text-[#2C2C2C]">
        {children}

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#3D1F5E',
              color: '#FAF6F1',
              fontFamily: 'var(--font-body)',
              fontSize: '14px',
              borderRadius: '8px',
            },
            success: {
              iconTheme: {
                primary: '#C9A84C',
                secondary: '#FAF6F1',
              },
            },
          }}
        />
      </body>
    </html>
  )
}