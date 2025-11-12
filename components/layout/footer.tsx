'use client'

import Link from 'next/link'

export function Footer() {

  return (
    <footer className="bg-white border-t border-border text-primary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-2xl font-light text-primary tracking-tight mb-6 block">
              BADLAKENSHOP
            </Link>
            <p className="loro-body text-primary mb-6 max-w-md">
              Geniet van de kwaliteit en de elegantie van badlakenshop.
            </p>
            <div className="space-y-2 text-sm text-primary">
              <div>Nederland</div>
              <div>info.badlakenshop@gmail.com</div>
            </div>
          </div>

          {/* Klantenservice */}
          <div>
            <h3 className="font-medium mb-6 text-primary tracking-wide uppercase text-xs" style={{ letterSpacing: '0.1em' }}>
              Service
            </h3>
            <ul className="space-y-3 text-sm text-primary">
              <li><Link href="/verzending" className="hover:text-primary transition-colors">Verzending & Retour</Link></li>
              <li><Link href="/faq" className="hover:text-primary transition-colors">Veelgestelde Vragen</Link></li>
              <li><Link href="/wasvoorschriften" className="hover:text-primary transition-colors">Wasvoorschriften</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Over ons */}
          <div>
            <h3 className="font-medium mb-6 text-primary tracking-wide uppercase text-xs" style={{ letterSpacing: '0.1em' }}>
              Bedrijf
            </h3>
            <ul className="space-y-3 text-sm text-primary">
              <li><Link href="/over-ons" className="hover:text-primary transition-colors">Ons Verhaal</Link></li>
              <li><Link href="/portugal-duurzaamheid" className="hover:text-primary transition-colors">Portugal & Duurzaamheid</Link></li>
              <li><Link href="/algemene-voorwaarden" className="hover:text-primary transition-colors">Algemene Voorwaarden</Link></li>
              <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacybeleid</Link></li>
            </ul>
          </div>
        </div>

        {/* Trust badges */}
        <div className="border-t border-border pt-8 mb-8">
          <div className="flex justify-center items-center space-x-12 text-primary">
            <div className="text-sm font-medium tracking-wide">iDEAL</div>
            <div className="text-sm font-medium tracking-wide">PayPal</div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 text-center text-xs text-primary tracking-wide">
          <p>
            © 2024 Badlakenshop.nl — KvK: 12345678 — BTW: NL123456789B01
          </p>
        </div>
      </div>
    </footer>
  )
}