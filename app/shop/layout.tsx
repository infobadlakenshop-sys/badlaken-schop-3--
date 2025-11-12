import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Shop Badlakens | Alle Badlakens van 100% Katoen | Badlakenshop.nl',
  description: 'Bekijk onze complete collectie luxe badlakens van 100% katoen uit Portugal. Extra absorberend en zacht. Gratis verzending vanaf €100. Bestel nu online!',
  keywords: 'badlakens shop, badlaken kopen, katoenen badlakens, luxe badlakens collectie, Portugese badlakens',
  openGraph: {
    title: 'Shop Badlakens | Alle Badlakens van 100% Katoen',
    description: 'Bekijk onze complete collectie luxe badlakens van 100% katoen uit Portugal. Extra absorberend en zacht. Gratis verzending vanaf €100.',
    url: 'https://badlakenshop.nl/shop',
    type: 'website'
  },
  alternates: {
    canonical: 'https://badlakenshop.nl/shop'
  }
}

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
