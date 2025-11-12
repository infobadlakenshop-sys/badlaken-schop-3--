import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Hero } from '@/components/home/hero'
import { FeaturedProducts } from '@/components/home/featured-products'
import { USPSection } from '@/components/home/usp-section'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Badlakens Kopen Online | Luxe Badlakens 100% Katoen | Badlakenshop.nl',
  description: 'Koop luxe badlakens van 100% katoen uit Portugal. Extra absorberend, zacht en duurzaam. Gratis verzending vanaf €100. 14 dagen retourrecht. Bestel vandaag!',
  keywords: 'badlakens kopen, badlaken online, luxe badlakens, katoenen badlakens, Portugese badlakens, zachte badlakens, badkamertextiel',
  openGraph: {
    title: 'Badlakens Kopen Online | Luxe Badlakens 100% Katoen',
    description: 'Koop luxe badlakens van 100% katoen uit Portugal. Extra absorberend, zacht en duurzaam. Gratis verzending vanaf €100.',
    url: 'https://badlakenshop.nl',
    type: 'website'
  },
  alternates: {
    canonical: 'https://badlakenshop.nl'
  }
}

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <Hero />
        <FeaturedProducts />
        <USPSection />
      </main>
      <Footer />
    </>
  )
}