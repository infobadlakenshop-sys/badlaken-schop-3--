import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'

export const metadata = {
  title: 'Privacybeleid | Badlakenshop.nl',
  description: 'Lees ons privacybeleid over hoe wij omgaan met uw persoonsgegevens bij Badlakenshop.nl. AVG-compliant en transparant.',
}

export default function PrivacyPolicyPage() {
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
              <span className="font-medium" style={{ color: 'rgb(139 116 102)' }}>Privacybeleid</span>
            </nav>
          </div>
        </div>

        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-12">
            <h1 className="text-3xl md:text-4xl loro-heading text-primary mb-6">
              Privacyverklaring badlakenshop.nl
            </h1>
            <p className="text-lg loro-body text-primary">
              Laatst bijgewerkt: mei 2025
            </p>
          </div>

          <div className="space-y-8">
            {/* Introductie */}
            <Card>
              <CardContent className="p-8">
                <p className="text-primary loro-body text-lg">
                  Persoonsgegevens worden alleen opgeslagen als je een product of dienst afneemt van badlakenshop.nl, 
                  of wanneer je hier expliciet toestemming voor hebt gegeven.
                </p>
              </CardContent>
            </Card>

            {/* Contactgegevens */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">Contactgegevens</h2>
                <div className="space-y-2 text-primary loro-body">
                  <p><strong>Website:</strong> https://badlakenshop.nl</p>
                  <p><strong>E-mail:</strong> info.badlakenshop@gmail.nl</p>
                  <p><strong>KvK-nummer:</strong> 90290798</p>
                  <p><strong>BTW-nummer:</strong> NL004803728B03</p>
                </div>
              </CardContent>
            </Card>

            {/* 1. Verantwoordelijkheid */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">1. Verantwoordelijkheid</h2>
                <p className="text-primary loro-body">
                  Badlakenshop.nl is verantwoordelijk voor de verwerking van jouw persoonsgegevens volgens de AVG 
                  (Algemene Verordening Gegevensbescherming). De gegevens worden verwerkt voor het afhandelen van 
                  bestellingen, klantcommunicatie, administratie en het voldoen aan wettelijke verplichtingen.
                </p>
              </CardContent>
            </Card>

            {/* 2. Welke gegevens */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">2. Welke gegevens worden verzameld?</h2>
                <p className="text-primary loro-body mb-4">
                  Wij kunnen de volgende gegevens van je verwerken:
                </p>
                <ul className="space-y-2 text-primary loro-body">
                  <li>• Naam, adres, postcode, woonplaats</li>
                  <li>• E-mailadres en telefoonnummer</li>
                  <li>• Betaalinformatie (voor facturatie)</li>
                </ul>
              </CardContent>
            </Card>

            {/* 3. Waarom verzamelen */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">3. Waarom verzamelen wij deze gegevens?</h2>
                <p className="text-primary loro-body mb-4">
                  Deze gegevens worden verzameld voor:
                </p>
                <ul className="space-y-2 text-primary loro-body">
                  <li>• Het uitvoeren van je bestelling</li>
                  <li>• Het beantwoorden van vragen of klachten</li>
                  <li>• Het versturen van updates of aanbiedingen (alleen met toestemming)</li>
                  <li>• Het voldoen aan fiscale en administratieve verplichtingen</li>
                </ul>
              </CardContent>
            </Card>

            {/* 4. Bewaartermijn */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">4. Bewaartermijn</h2>
                <p className="text-primary loro-body mb-4">
                  Persoonsgegevens worden niet langer bewaard dan nodig is:
                </p>
                <ul className="space-y-2 text-primary loro-body">
                  <li>• <strong>Factuurgegevens:</strong> 7 jaar (belastingwetgeving)</li>
                  <li>• <strong>Offerteaanvragen:</strong> 90 dagen</li>
                  <li>• <strong>Klachtgegevens:</strong> tot afhandeling van de klacht</li>
                </ul>
              </CardContent>
            </Card>

            {/* 5. Jouw rechten */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">5. Jouw rechten</h2>
                <p className="text-primary loro-body mb-4">
                  Je hebt het recht om:
                </p>
                <ul className="space-y-2 text-primary loro-body mb-4">
                  <li>• Je gegevens in te zien</li>
                  <li>• Je gegevens te laten wijzigen of verwijderen</li>
                  <li>• Bezwaar te maken tegen gebruik</li>
                  <li>• Je gegevens over te laten dragen naar een andere partij</li>
                </ul>
                <p className="text-primary loro-body">
                  Stuur je verzoek naar: <a href="mailto:info.badlakenshop@gmail.nl" className="text-primary underline hover:no-underline">info.badlakenshop@gmail.nl</a>
                </p>
              </CardContent>
            </Card>

            {/* 6. Beveiliging */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">6. Beveiliging</h2>
                <p className="text-primary loro-body">
                  Badlakenshop.nl neemt passende beveiligingsmaatregelen om jouw gegevens te beschermen tegen verlies, 
                  misbruik of onbevoegde toegang. In geval van een datalek melden wij dit bij de Autoriteit Persoonsgegevens.
                </p>
              </CardContent>
            </Card>

            {/* 7. Delen met derden */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">7. Delen met derden</h2>
                <p className="text-primary loro-body">
                  In sommige gevallen delen wij gegevens met derden (zoals een boekhouder). Zij ontvangen alleen gegevens 
                  die nodig zijn voor hun dienstverlening en hebben een verwerkersovereenkomst met ons.
                </p>
              </CardContent>
            </Card>

            {/* 8. Klachten */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">8. Klachten</h2>
                <p className="text-primary loro-body">
                  Als je vindt dat wij niet zorgvuldig met jouw gegevens omgaan, kun je een klacht indienen bij de 
                  Autoriteit Persoonsgegevens.
                </p>
              </CardContent>
            </Card>

            {/* Contact voor vragen */}
            <Card className="bg-primary">
              <CardContent className="p-8 text-white">
                <h2 className="text-xl font-semibold mb-4">Vragen over privacy?</h2>
                <p className="loro-body mb-4">
                  Heb je vragen over hoe wij omgaan met jouw persoonsgegevens? 
                  Neem dan contact met ons op.
                </p>
                <p className="loro-body">
                  <strong>E-mail:</strong> info.badlakenshop@gmail.nl
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}