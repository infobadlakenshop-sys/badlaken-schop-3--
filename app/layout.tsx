import './globals.css'
import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { CartProvider } from '@/lib/cart-context'
import { Toaster } from 'sonner'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  preload: true
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  preload: true
})

export const metadata: Metadata = {
  metadataBase: new URL('https://badlakenshop.nl'),
  title: 'Badlakens Kopen | 100% Katoen uit Portugal | Badlakenshop.nl',
  description: 'Luxe badlakens van 100% katoen, handgemaakt in Portugal. Extra absorberend en zacht. Gratis verzending vanaf €100. Bestel nu jouw badlaken online.',
  keywords: 'badlakens kopen, badlaken, katoenen badlakens, luxe badlakens, Portugese badlakens, zachte badlakens, absorberend badlaken, badkamertextiel',
  authors: [{ name: 'Badlakenshop.nl' }],
  openGraph: {
    title: 'Badlakens Kopen | 100% Katoen uit Portugal',
    description: 'Luxe badlakens van 100% katoen, handgemaakt in Portugal. Extra absorberend en zacht. Gratis verzending vanaf €100.',
    type: 'website',
    locale: 'nl_NL',
    siteName: 'Badlakenshop.nl',
    url: 'https://badlakenshop.nl'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large'
    }
  },
  alternates: {
    canonical: 'https://badlakenshop.nl'
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#8b7466" />
        <script
          async
          defer
          src="//assets.pinterest.com/js/pinit.js"
        ></script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'Badlakenshop.nl',
              description: 'Luxe badlakens van 100% katoen uit Portugal',
              url: 'https://badlakenshop.nl',
              potentialAction: {
                '@type': 'SearchAction',
                target: 'https://badlakenshop.nl/shop?q={search_term_string}',
                'query-input': 'required name=search_term_string'
              }
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Store',
              name: 'Badlakenshop.nl',
              description: 'Luxe badlakens van 100% katoen, handgemaakt in Portugal',
              url: 'https://badlakenshop.nl',
              logo: 'https://badlakenshop.nl/images/logo.png',
              address: {
                '@type': 'PostalAddress',
                addressCountry: 'NL'
              },
              priceRange: '€40-€70',
              paymentAccepted: 'Credit Card, iDEAL, PayPal',
              currenciesAccepted: 'EUR'
            })
          }}
        />
      </head>
      <body>
        <CartProvider>
          {children}
          <Toaster position="bottom-right" />
        </CartProvider>
      </body>
    </html>
  )
}