import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { MapPin, Heart, Leaf, Award, Users, Recycle, Shield, Truck } from 'lucide-react'

export const metadata = {
  title: 'Gemaakt in Portugal & Duurzaamheid | Badlakenshop.nl',
  description: 'Ontdek hoe onze badlakens duurzaam worden geproduceerd in Portugal. Van biologisch katoen tot eerlijke arbeidsomstandigheden.',
}

export default function PortugalSustainabilityPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Breadcrumb */}
        <div className="bg-white border-b">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
            <nav className="text-sm" style={{ color: 'rgb(139 116 102)' }}>
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <span className="mx-2" style={{ color: 'rgb(139 116 102)', opacity: 0.8 }}>/</span>
              <span className="font-medium" style={{ color: 'rgb(139 116 102)' }}>Portugal & Duurzaamheid</span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl loro-heading text-primary mb-8">
                  Gemaakt in Portugal
                  <br />
                  <span className="text-3xl md:text-4xl">Met Respect voor Natuur</span>
                </h1>
                <p className="text-xl loro-body text-primary mb-8 leading-relaxed">
                  Onze badlakens worden met zorg geproduceerd in familiebedrijven 
                  in Portugal, waar traditie en duurzaamheid hand in hand gaan.
                </p>
                <div className="w-16 h-1 bg-primary mb-8"></div>
                <p className="loro-body text-primary leading-relaxed">
                  Van biologisch katoen tot eerlijke arbeidsomstandigheden - 
                  ontdek hoe we samen met onze Portugese partners werken aan 
                  een duurzame toekomst.
                </p>
              </div>
              <div className="relative">
                <div className="aspect-[4/5] overflow-hidden rounded-lg">
                  <Image
                    src="/images/img_0047.jpeg"
                    alt="Portugese textielproductie"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Portugal Story */}
        <section className="py-20 bg-slate-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl loro-heading text-primary mb-6">
                Portugese Vakmanschap
              </h2>
              <p className="text-lg loro-body text-primary max-w-2xl mx-auto">
                In de pittoreske regio's van Noord-Portugal werken we samen 
                met familiebedrijven die al generaties lang textiel produceren.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <Card>
                <CardContent className="p-8 text-center">
                  <Users className="h-12 w-12 text-primary mx-auto mb-6" />
                  <h3 className="text-xl font-semibold text-primary mb-4 loro-subheading">
                    Familiebedrijven
                  </h3>
                  <p className="loro-body text-primary leading-relaxed">
                    We werken uitsluitend samen met kleine, lokale familiebedrijven 
                    die hun ambacht van generatie op generatie doorgeven.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8 text-center">
                  <Award className="h-12 w-12 text-primary mx-auto mb-6" />
                  <h3 className="text-xl font-semibold text-primary mb-4 loro-subheading">
                    Traditionele Technieken
                  </h3>
                  <p className="loro-body text-primary leading-relaxed">
                    Eeuwenoude weeftechnieken gecombineerd met moderne 
                    kwaliteitscontrole voor het beste resultaat.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8 text-center">
                  <Heart className="h-12 w-12 text-primary mx-auto mb-6" />
                  <h3 className="text-xl font-semibold text-primary mb-4 loro-subheading">
                    Eerlijke Samenwerking
                  </h3>
                  <p className="loro-body text-primary leading-relaxed">
                    Langdurige partnerships gebaseerd op vertrouwen, 
                    eerlijke prijzen en wederzijds respect.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Sustainability Section */}
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl loro-heading text-primary mb-6">
                Onze Duurzame Aanpak
              </h2>
              <p className="text-lg loro-body text-primary max-w-2xl mx-auto">
                Duurzaamheid zit in ons DNA. Van de keuze van materialen 
                tot de manier waarop we verzenden - elke stap telt.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
                  <Leaf className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-primary mb-4 loro-subheading">
                  Biologisch Katoen
                </h3>
                <p className="loro-body text-primary leading-relaxed text-sm">
                  GOTS gecertificeerd biologisch katoen, geteeld zonder 
                  schadelijke pesticiden of kunstmest.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-blue-100 rounded-full flex items-center justify-center">
                  <Shield className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-primary mb-4 loro-subheading">
                  OEKO-TEX Standaard
                </h3>
                <p className="loro-body text-primary leading-relaxed text-sm">
                  Alle producten zijn getest op schadelijke stoffen 
                  en veilig voor mens en milieu.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-purple-100 rounded-full flex items-center justify-center">
                  <Recycle className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-primary mb-4 loro-subheading">
                  Circulaire Economie
                </h3>
                <p className="loro-body text-primary leading-relaxed text-sm">
                  Inleverprogramma voor oude badlakens en 
                  reparatieservice om levensduur te verlengen.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-orange-100 rounded-full flex items-center justify-center">
                  <Truck className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-lg font-semibold text-primary mb-4 loro-subheading">
                  CO2 Neutraal
                </h3>
                <p className="loro-body text-primary leading-relaxed text-sm">
                  Alle verzendingen zijn CO2 neutraal en we 
                  gebruiken plastic-vrije verpakkingen.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Environmental Impact */}
        <section className="py-20 bg-slate-50">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl loro-heading text-primary mb-6">
                Onze Impact in Cijfers
              </h2>
              <p className="text-lg loro-body text-primary">
                Transparantie is belangrijk voor ons. Hier zie je wat we bereiken.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <Card>
                <CardContent className="p-8 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">75%</div>
                  <div className="text-sm text-primary mb-4">Minder waterverbruik</div>
                  <p className="text-xs loro-body text-primary">
                    Door gebruik van biologisch katoen en efficiënte productieprocessen
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">100%</div>
                  <div className="text-sm text-primary mb-4">Hernieuwbare energie</div>
                  <p className="text-xs loro-body text-primary">
                    Onze Portugese partners gebruiken alleen groene stroom
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">0%</div>
                  <div className="text-sm text-primary mb-4">Plastic verpakking</div>
                  <p className="text-xs loro-body text-primary">
                    Alle verzendingen gebeuren in biologisch afbreekbare materialen
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl loro-heading text-primary mb-6">
                Onze Certificeringen
              </h2>
              <p className="text-lg loro-body text-primary max-w-2xl mx-auto">
                Kwaliteit en duurzaamheid worden bevestigd door onafhankelijke certificeringen.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold text-sm">GOTS</span>
                </div>
                <h4 className="font-semibold text-primary mb-2">Global Organic Textile Standard</h4>
                <p className="text-xs loro-body text-primary">Biologisch katoen certificering</p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold text-sm">OEKO</span>
                </div>
                <h4 className="font-semibold text-primary mb-2">OEKO-TEX Standard 100</h4>
                <p className="text-xs loro-body text-primary">Veilig voor mens en milieu</p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold text-sm">FSC</span>
                </div>
                <h4 className="font-semibold text-primary mb-2">Forest Stewardship Council</h4>
                <p className="text-xs loro-body text-primary">Duurzame verpakkingsmaterialen</p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold text-sm">CO2</span>
                </div>
                <h4 className="font-semibold text-primary mb-2">CO2 Neutraal</h4>
                <p className="text-xs loro-body text-primary">Gecompenseerde uitstoot</p>
              </div>
            </div>
          </div>
        </section>

        {/* Future Goals */}
        <section className="py-20 bg-primary">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl loro-heading text-white mb-6">
              Onze Doelen voor 2030
            </h2>
            <p className="text-lg loro-body text-white mb-12 max-w-2xl mx-auto">
              We blijven niet stilstaan. Dit zijn onze concrete doelstellingen 
              voor een nog duurzamere toekomst.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <Card className="bg-white/10 border-white/20">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold text-white mb-4">
                    100% Circulair
                  </h3>
                  <p className="loro-body text-white leading-relaxed">
                    Alle producten kunnen volledig worden gerecycled 
                    of biologisch afgebroken.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 border-white/20">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold text-white mb-4">
                    Lokale Productie
                  </h3>
                  <p className="loro-body text-white leading-relaxed">
                    Uitbreiding naar lokale productie in Nederland 
                    voor kortere transportlijnen.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="loro-button-outline bg-white text-primary hover:bg-primary hover:text-white">
                <Link href="/shop">
                  Ontdek Collectie
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                <Link href="/contact">
                  Stel een Vraag
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}