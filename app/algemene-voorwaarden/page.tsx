import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'

export const metadata = {
  title: 'Algemene Voorwaarden | Badlakenshop.nl',
  description: 'Lees onze algemene voorwaarden voor het bestellen bij Badlakenshop.nl. Informatie over verzending, retourneren, garantie en meer.',
}

export default function TermsConditionsPage() {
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
              <span className="font-medium" style={{ color: 'rgb(139 116 102)' }}>Algemene Voorwaarden</span>
            </nav>
          </div>
        </div>

        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-12">
            <h1 className="text-3xl md:text-4xl loro-heading text-primary mb-6">
              Algemene Voorwaarden
            </h1>
            <p className="text-lg loro-body text-primary">
              Laatst bijgewerkt: 15 januari 2025
            </p>
          </div>

          <div className="space-y-8">
            {/* Artikel 1 */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">1. Definities</h2>
                <div className="space-y-3 text-primary loro-body">
                  <p><strong>Badlakenshop.nl:</strong> De onderneming Badlakenshop B.V., gevestigd te Amsterdam, Nederland, KvK-nummer: 90290798.</p>
                  <p><strong>Klant:</strong> De natuurlijke of rechtspersoon die een overeenkomst aangaat met Badlakenshop.nl.</p>
                  <p><strong>Producten:</strong> De door Badlakenshop.nl aangeboden badtextiel en gerelateerde artikelen.</p>
                  <p><strong>Website:</strong> De online winkel bereikbaar via www.badlakenshop.nl.</p>
                </div>
              </CardContent>
            </Card>

            {/* Artikel 2 */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">2. Toepasselijkheid</h2>
                <div className="space-y-3 text-primary loro-body">
                  <p>Deze algemene voorwaarden zijn van toepassing op alle aanbiedingen, overeenkomsten en leveringen van Badlakenshop.nl.</p>
                  <p>Door het plaatsen van een bestelling accepteert de klant deze voorwaarden volledig.</p>
                  <p>Afwijkingen van deze voorwaarden zijn alleen geldig indien schriftelijk overeengekomen.</p>
                </div>
              </CardContent>
            </Card>

            {/* Artikel 3 */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">3. Aanbiedingen en Prijzen</h2>
                <div className="space-y-3 text-primary loro-body">
                  <p>Alle prijzen op onze website zijn inclusief BTW en exclusief verzendkosten, tenzij anders vermeld.</p>
                  <p>Aanbiedingen zijn geldig zolang de voorraad strekt of tot de aangegeven einddatum.</p>
                  <p>Badlakenshop.nl behoudt zich het recht voor om prijzen te wijzigen zonder voorafgaande kennisgeving.</p>
                  <p>Kennelijke fouten in prijzen of productinformatie binden Badlakenshop.nl niet.</p>
                </div>
              </CardContent>
            </Card>

            {/* Artikel 4 */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">4. Bestelling en Overeenkomst</h2>
                <div className="space-y-3 text-primary loro-body">
                  <p>Een overeenkomst komt tot stand na bevestiging van de bestelling door Badlakenshop.nl via e-mail.</p>
                  <p>Badlakenshop.nl behoudt zich het recht voor om bestellingen te weigeren of te annuleren.</p>
                  <p>Bij onjuiste of onvolledige gegevens kan de verwerking van de bestelling worden uitgesteld.</p>
                  <p>De klant is verantwoordelijk voor het verstrekken van juiste en volledige gegevens.</p>
                </div>
              </CardContent>
            </Card>

            {/* Artikel 5 */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">5. Betaling</h2>
                <div className="space-y-3 text-primary loro-body">
                  <p>Betaling dient te geschieden via de op de website aangeboden betaalmethoden.</p>
                  <p>Betaling geschiedt vooraf, tenzij schriftelijk anders overeengekomen.</p>
                  <p>Bij niet-betaling behoudt Badlakenshop.nl zich het recht voor om de bestelling te annuleren.</p>
                  <p>Eventuele kosten voor betalingstransacties komen voor rekening van de klant.</p>
                </div>
              </CardContent>
            </Card>

            {/* Artikel 6 */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">6. Levering en Verzending</h2>
                <div className="space-y-3 text-primary loro-body">
                  <p>Levering vindt plaats binnen Nederland en België, tenzij anders overeengekomen.</p>
                  <p>Verzendkosten bedragen €5,95. Gratis verzending vanaf €100 binnen Nederland en België.</p>
                  <p>Levertijd is 2-5 werkdagen na bevestiging van betaling.</p>
                  <p>Het risico van verlies of beschadiging gaat over op de klant bij aflevering.</p>
                  <p>Bij afwezigheid wordt het pakket aangeboden bij een afhaalpunt of buurman.</p>
                </div>
              </CardContent>
            </Card>

            {/* Artikel 7 */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">7. Herroepingsrecht</h2>
                <div className="space-y-3 text-primary loro-body">
                  <p>De klant heeft het recht om binnen 14 dagen na ontvangst de overeenkomst te herroepen.</p>
                  <p>Herroeping dient schriftelijk te worden gemeld via info.badlakenshop@gmail.com.</p>
                  <p>Producten dienen in originele staat en verpakking te worden geretourneerd.</p>
                  <p>Retourkosten komen voor rekening van de klant.</p>
                  <p>Terugbetaling vindt plaats binnen 14 dagen na ontvangst van de retourzending.</p>
                </div>
              </CardContent>
            </Card>

            {/* Artikel 8 */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">8. Conformiteit</h2>
                <div className="space-y-3 text-primary loro-body">
                  <p>Alle producten voldoen aan de gebruikelijke eisen en normen die daaraan gesteld mogen worden.</p>
                  <p>Badlakenshop.nl garandeert de kwaliteit van de producten conform de productbeschrijvingen.</p>
                  <p>Bij gebreken bij levering heeft de klant recht op reparatie, vervanging of terugbetaling volgens de wettelijke garantie.</p>
                  <p>Badlakenshop.nl verleent geen aanvullende garantie bovenop de wettelijke rechten.</p>
                </div>
              </CardContent>
            </Card>

            {/* Artikel 9 */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">9. Aansprakelijkheid</h2>
                <div className="space-y-3 text-primary loro-body">
                  <p>Badlakenshop.nl is niet aansprakelijk voor indirecte schade of gevolgschade.</p>
                  <p>De aansprakelijkheid is beperkt tot het bedrag van de betreffende bestelling.</p>
                  <p>Badlakenshop.nl is niet aansprakelijk voor schade door onjuist gebruik van producten.</p>
                  <p>Aansprakelijkheid voor opzet of grove schuld blijft onverminderd bestaan.</p>
                </div>
              </CardContent>
            </Card>

            {/* Artikel 10 */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">10. Privacy en Gegevensbescherming</h2>
                <div className="space-y-3 text-primary loro-body">
                  <p>Badlakenshop.nl respecteert de privacy van klanten en handelt conform de AVG.</p>
                  <p>Persoonsgegevens worden alleen gebruikt voor orderverwerking en klantenservice.</p>
                  <p>Gegevens worden niet aan derden verstrekt zonder toestemming van de klant.</p>
                  <p>Voor meer informatie, zie ons <Link href="/privacy" className="text-primary underline hover:no-underline">privacybeleid</Link>.</p>
                </div>
              </CardContent>
            </Card>

            {/* Artikel 11 */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">11. Intellectueel Eigendom</h2>
                <div className="space-y-3 text-primary loro-body">
                  <p>Alle intellectuele eigendomsrechten berusten bij Badlakenshop.nl of haar licentiegevers.</p>
                  <p>Het is verboden om inhoud van de website te kopiëren zonder schriftelijke toestemming.</p>
                  <p>Productfoto's en beschrijvingen mogen niet worden gebruikt voor commerciële doeleinden.</p>
                </div>
              </CardContent>
            </Card>

            {/* Artikel 12 */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">12. Klachten en Geschillen</h2>
                <div className="space-y-3 text-primary loro-body">
                  <p>Klachten kunnen worden ingediend via info.badlakenshop@gmail.com.</p>
                  <p>Badlakenshop.nl streeft ernaar klachten binnen 7 werkdagen af te handelen.</p>
                  <p>Bij geschillen is Nederlands recht van toepassing.</p>
                  <p>Geschillen worden voorgelegd aan de bevoegde rechter in Amsterdam.</p>
                </div>
              </CardContent>
            </Card>

            {/* Artikel 13 */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-4">13. Wijzigingen</h2>
                <div className="space-y-3 text-primary loro-body">
                  <p>Badlakenshop.nl behoudt zich het recht voor deze voorwaarden te wijzigen.</p>
                  <p>Wijzigingen worden bekendgemaakt op de website en zijn van toepassing op nieuwe bestellingen.</p>
                  <p>Bij substantiële wijzigingen worden bestaande klanten per e-mail geïnformeerd.</p>
                </div>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card className="bg-primary">
              <CardContent className="p-8 text-white">
                <h2 className="text-xl font-semibold mb-4">Contact</h2>
                <div className="space-y-2 loro-body">
                  <p><strong>Badlakenshop B.V.</strong></p>
                  <p>Amsterdam, Nederland</p>
                  <p>KvK-nummer: 90290798</p>
                  <p>BTW-nummer: NL004803728B03</p>
                  <p>E-mail: info.badlakenshop@gmail.com</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}