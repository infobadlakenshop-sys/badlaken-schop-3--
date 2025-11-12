import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Award, Heart, MapPin, Users } from 'lucide-react'

export default function AboutUsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Breadcrumb */}
        <div className="bg-muted py-4">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav className="text-sm" style={{ color: 'rgb(139 116 102)' }}>
              <span style={{ color: 'rgb(139 116 102)', opacity: 0.8 }}>Home</span>
              <span className="mx-2" style={{ color: 'rgb(139 116 102)', opacity: 0.8 }}>/</span>
              <span className="font-medium" style={{ color: 'rgb(139 116 102)' }}>Over ons</span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl loro-heading text-primary mb-8">
                  Ons Verhaal
                </h1>
                <p className="text-xl loro-body text-primary mb-8 leading-relaxed">
                  Een passie voor kwaliteit, een liefde voor vakmanschap, 
                  en een droom om de mooiste badlakens van Portugal naar 
                  Nederlandse badkamers te brengen.
                </p>
                <div className="w-16 h-1 bg-primary mb-8"></div>
                <p className="loro-body text-primary leading-relaxed">
                  Het begon allemaal tijdens een reis door de prachtige kuststreek 
                  van Portugal, waar we de eeuwenoude traditie van textielvakmanschap 
                  ontdekten die nog steeds bloeit in kleine familiebedrijven.
                </p>
              </div>
              <div className="relative">
                <div className="aspect-[4/5] overflow-hidden rounded-lg">
                  <Image
                    src="/images/img_0047.jpeg"
                    alt="Portugese textieltraditie"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-slate-50">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl loro-heading text-primary mb-6">
                  Van Portugal naar Nederland
                </h2>
                <div className="w-16 h-1 bg-primary mx-auto"></div>
              </div>

              <div className="space-y-8 text-primary loro-body">
                <p className="text-lg leading-relaxed">
                  In de pittoreske dorpjes langs de Portugese kust ontmoetten we 
                  ambachtslieden die hun leven hebben gewijd aan het perfectioneren 
                  van hun vak. Generaties lang hebben zij de kunst van het weven 
                  van premium katoen doorgegeven, waarbij elke vezel met zorg wordt 
                  geselecteerd en elke badlaken met trots wordt gemaakt.
                </p>

                <p className="text-lg leading-relaxed">
                  We waren gefascineerd door de aandacht voor detail, de passie 
                  voor kwaliteit, en de warme gastvrijheid van deze vakmensen. 
                  Hun badlakens waren niet zomaar textiel - het waren kunstwerken 
                  van comfort, duurzaamheid en tijdloze elegantie.
                </p>

                <p className="text-lg leading-relaxed">
                  Terug in Nederland realiseerden we ons dat deze uitzonderlijke 
                  kwaliteit en dit vakmanschap een breder publiek verdiende. 
                  Zo ontstond Badlakenshop.nl - een brug tussen de rijke 
                  textieltraditie van Portugal en de Nederlandse liefde voor 
                  kwaliteit en comfort.
                </p>

                <p className="text-lg leading-relaxed">
                  Vandaag de dag werken we nog steeds samen met dezelfde 
                  familiebedrijven in Portugal. Elke badlaken die we aanbieden 
                  wordt met dezelfde zorg en aandacht gemaakt als toen we ze 
                  voor het eerst ontdekten. Want wij geloven dat echte kwaliteit 
                  geen compromissen kent.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl loro-heading text-primary mb-6">
                Onze Waarden
              </h2>
              <p className="text-lg loro-body text-primary max-w-2xl mx-auto">
                Deze principes vormen de basis van alles wat we doen, 
                van productie tot klantenservice.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-4 loro-subheading">
                  Vakmanschap
                </h3>
                <p className="loro-body text-primary leading-relaxed">
                  Eeuwenoude technieken gecombineerd met moderne 
                  kwaliteitsnormen voor het beste resultaat.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-4 loro-subheading">
                  Passie
                </h3>
                <p className="loro-body text-primary leading-relaxed">
                  Onze liefde voor mooie textiel en comfort 
                  is de drijfveer achter alles wat we doen.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-4 loro-subheading">
                  Herkomst
                </h3>
                <p className="loro-body text-primary leading-relaxed">
                  Trots op onze Portugese partners en 
                  transparant over de herkomst van onze producten.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-4 loro-subheading">
                  Gemeenschap
                </h3>
                <p className="loro-body text-primary leading-relaxed">
                  Samen met onze klanten en partners bouwen 
                  we aan een duurzame toekomst.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl loro-heading text-white mb-6">
              Ontdek Onze Collectie
            </h2>
            <p className="text-lg loro-body text-white mb-12 max-w-2xl mx-auto">
              Ervaar zelf de kwaliteit en het comfort van onze 
              Portugese badlakens. Elke aankoop is een investering 
              in jarenlang dagelijks comfort.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary" className="loro-button-outline bg-white text-primary hover:bg-primary hover:text-white">
                <Link href="/shop">
                  Bekijk Badlakens
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                <Link href="/contact">
                  Contact Opnemen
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