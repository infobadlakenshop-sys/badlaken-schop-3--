import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ContactForm } from '@/components/contact/contact-form'
import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'

export const metadata = {
  title: 'Contact | Badlakenshop.nl',
  description: 'Neem contact op met Badlakenshop.nl voor vragen over onze Portugese badlakens, bestellingen of klantenservice.',
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50">
        {/* Breadcrumb */}
        <div className="bg-white border-b">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
            <nav className="text-sm" style={{ color: 'rgb(139 116 102)' }}>
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <span className="mx-2" style={{ color: 'rgb(139 116 102)', opacity: 0.8 }}>/</span>
              <span className="font-medium" style={{ color: 'rgb(139 116 102)' }}>Contact</span>
            </nav>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-12">
            <h1 className="text-3xl md:text-4xl loro-heading text-primary mb-6">
              Contact
            </h1>
            <p className="text-lg loro-body text-primary">
              Heb je vragen over onze Portugese badlakens? We helpen je graag verder.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-6">
                  Stuur ons een bericht
                </h2>

                <ContactForm />
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8">
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-xl font-semibold text-primary mb-6">
                    Contactgegevens
                  </h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <Mail className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-primary mb-1">E-mail</h3>
                        <p className="loro-body text-primary">info.badlakenshop@gmail.com</p>
                        <p className="text-sm text-muted-foreground">
                          We reageren binnen 24 uur
                        </p>
                      </div>
                    </div>


                  </div>
                </CardContent>
              </Card>

              {/* FAQ Link */}
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-lg font-semibold text-primary mb-4">
                    Veelgestelde vragen
                  </h3>
                  <p className="loro-body text-primary mb-6">
                    Misschien staat je vraag al beantwoord in onze FAQ sectie.
                  </p>
                  <Button variant="outline" asChild className="loro-button-outline">
                    <Link href="/faq">
                      Bekijk FAQ
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Customer Service */}
              <Card className="bg-primary">
                <CardContent className="p-8 text-white">
                  <h3 className="text-lg font-semibold mb-4">
                    Klantenservice
                  </h3>
                  <p className="loro-body mb-6">
                    Onze klantenservice staat klaar om je te helpen met vragen 
                    over bestellingen, verzending, retourneren en productadvies.
                  </p>
                  <div className="space-y-2 text-sm">
                    <p><strong>Reactietijd:</strong> Binnen 24 uur</p>
                    <p><strong>Talen:</strong> Nederlands, Engels</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}