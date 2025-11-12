import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'
import { Droplets, Wind, Thermometer, Heart, AlertCircle, CheckCircle } from 'lucide-react'

export const metadata = {
  title: 'Wasvoorschriften | Badlakenshop.nl',
  description: 'Leer hoe je jouw Portugese badlakens het beste kunt wassen en onderhouden voor langdurige zachtheid en kwaliteit.',
}

export default function WashingInstructionsPage() {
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
              <span className="font-medium" style={{ color: 'rgb(139 116 102)' }}>Wasvoorschriften</span>
            </nav>
          </div>
        </div>

        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-12">
            <h1 className="text-3xl md:text-4xl loro-heading text-primary mb-6">
              Wasvoorschriften
            </h1>
            <p className="text-lg loro-body text-primary">
              Volg deze eenvoudige instructies om je Portugese badlakens jarenlang 
              zacht, absorberend en mooi te houden.
            </p>
          </div>

          <div className="space-y-8">
            {/* Basis Wasvoorschriften */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Thermometer className="h-6 w-6 text-primary mr-3" />
                  <h2 className="text-xl font-semibold text-primary">Basis Wasvoorschriften</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-primary mb-1">Temperatuur</h3>
                        <p className="text-primary loro-body">
                          Was op <strong>maximaal 40 graden</strong> voor optimale verzorging
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-primary mb-1">Drogen</h3>
                        <p className="text-primary loro-body">
                          <strong>Droger gebruiken</strong> om zachtheid en volume te behouden
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-primary mb-1">Wasmiddel</h3>
                        <p className="text-primary loro-body">
                          Gebruik een mild wasmiddel zonder bleekmiddel
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-primary mb-1">Kleuren</h3>
                        <p className="text-primary loro-body">
                          Was donkere en lichte kleuren apart
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-primary mb-1">Vulling</h3>
                        <p className="text-primary loro-body">
                          Vul de wasmachine niet te vol voor beste resultaat
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-primary mb-1">Programma</h3>
                        <p className="text-primary loro-body">
                          Kies een katoen programma met normale centrifuge
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Eerste Wasbeurt */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Droplets className="h-6 w-6 text-primary mr-3" />
                  <h2 className="text-xl font-semibold text-primary">Eerste Wasbeurt</h2>
                </div>
                
                <div className="bg-blue-50 rounded-lg p-6 mb-6">
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-blue-800 mb-2">Belangrijk voor nieuwe badlakens</h3>
                      <p className="text-blue-700 text-sm">
                        Was nieuwe badlakens altijd apart bij de eerste wasbeurt om overtollige 
                        vezels en eventuele kleuroverdracht te voorkomen.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">1</div>
                    <p className="text-primary loro-body">
                      Was nieuwe badlakens apart van andere textiel
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">2</div>
                    <p className="text-primary loro-body">
                      Gebruik iets minder wasmiddel dan normaal
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">3</div>
                    <p className="text-primary loro-body">
                      Droog direct na het wassen in de droger
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Drogen */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Wind className="h-6 w-6 text-primary mr-3" />
                  <h2 className="text-xl font-semibold text-primary">Drogen voor Optimale Zachtheid</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold text-primary mb-4">✅ Wel doen</h3>
                    <ul className="space-y-3 text-primary loro-body">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                        Gebruik de droger op lage tot medium temperatuur
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                        Voeg droogballen toe voor extra volume
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                        Haal badlakens uit de droger zodra ze droog zijn
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                        Schud badlakens uit voor het drogen
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-primary mb-4">❌ Niet doen</h3>
                    <ul className="space-y-3 text-primary loro-body">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-red-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                        Vermijd te hoge temperaturen in de droger
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-red-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                        Laat badlakens niet te lang in de droger
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-red-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                        Gebruik geen wasverzachter (vermindert absorptie)
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-red-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                        Hang niet op in direct zonlicht (kan verkleuren)
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tips voor Langere Levensduur */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Heart className="h-6 w-6 text-primary mr-3" />
                  <h2 className="text-xl font-semibold text-primary">Tips voor Langere Levensduur</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-primary mb-3">Dagelijks Onderhoud</h3>
                    <ul className="space-y-2 text-primary loro-body text-sm">
                      <li>• Hang badlakens goed uit na gebruik</li>
                      <li>• Laat volledig drogen voor opslag</li>
                      <li>• Wissel regelmatig tussen meerdere badlakens</li>
                      <li>• Vermijd contact met huidverzorgingsproducten</li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-primary mb-3">Opslag</h3>
                    <ul className="space-y-2 text-primary loro-body text-sm">
                      <li>• Bewaar op een droge, geventileerde plaats</li>
                      <li>• Vouw niet te strak om pluizen te voorkomen</li>
                      <li>• Gebruik lavendelzakjes voor frisse geur</li>
                      <li>• Controleer regelmatig op motten</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Probleemoplossing */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-xl font-semibold text-primary mb-6">Probleemoplossing</h2>
                
                <div className="space-y-6">
                  <div className="border-l-4 border-primary pl-4">
                    <h3 className="font-semibold text-primary mb-2">Badlaken wordt minder absorberend?</h3>
                    <p className="text-primary loro-body text-sm">
                      Dit komt vaak door wasverzachter. Was een keer zonder wasmiddel op 60°C 
                      om restanten te verwijderen.
                    </p>
                  </div>

                  <div className="border-l-4 border-primary pl-4">
                    <h3 className="font-semibold text-primary mb-2">Badlaken wordt hard?</h3>
                    <p className="text-primary loro-body text-sm">
                      Gebruik de droger vaker en voeg droogballen toe. Vermijd ophangen 
                      aan de lijn bij hard water.
                    </p>
                  </div>

                  <div className="border-l-4 border-primary pl-4">
                    <h3 className="font-semibold text-primary mb-2">Kleur vervaagt?</h3>
                    <p className="text-primary loro-body text-sm">
                      Was op lagere temperatuur en vermijd direct zonlicht bij het drogen. 
                      Gebruik kleurvast wasmiddel.
                    </p>
                  </div>

                  <div className="border-l-4 border-primary pl-4">
                    <h3 className="font-semibold text-primary mb-2">Pluizen op badlaken?</h3>
                    <p className="text-primary loro-body text-sm">
                      Dit is normaal bij nieuwe badlakens. Was apart en gebruik een 
                      pluizenfilter in de droger.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card className="bg-primary">
              <CardContent className="p-8 text-white text-center">
                <h2 className="text-xl font-semibold mb-4">Nog vragen over onderhoud?</h2>
                <p className="loro-body mb-6">
                  Onze klantenservice helpt je graag met specifieke vragen 
                  over het onderhoud van je Portugese badlakens.
                </p>
                <div className="space-y-2 loro-body">
                  <p><strong>E-mail:</strong> info.badlakenshop@gmail.com</p>
                  <p><strong>Reactietijd:</strong> Binnen 24 uur</p>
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