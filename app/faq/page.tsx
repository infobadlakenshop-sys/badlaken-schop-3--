import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'

export const metadata = {
  title: 'Veelgestelde Vragen | Badlakenshop.nl',
  description: 'Vind antwoorden op veelgestelde vragen over onze Portugese badlakens, verzending, retourneren en meer.',
}

const faqCategories = [
  {
    title: 'Verzending & Levering',
    questions: [
      {
        question: 'Wat zijn de verzendkosten?',
        answer: 'Wij rekenen €4,95 verzendkosten voor bestellingen onder de €100. Bestellingen vanaf €100 worden gratis verzonden naar Nederland en België.',
      },
      {
        question: 'Hoe lang duurt de levertijd?',
        answer: 'Bestellingen worden binnen 1-2 werkdagen verzonden. De levertijd is vervolgens 2-4 werkdagen binnen Nederland en 3-5 werkdagen naar België.',
      },
      {
        question: 'Kan ik mijn bestelling volgen?',
        answer: 'Ja, zodra je bestelling is verzonden ontvang je automatisch een track & trace code per e-mail waarmee je je pakket kunt volgen.',
      },
      {
        question: 'Leveren jullie ook naar het buitenland?',
        answer: 'Momenteel leveren wij alleen naar Nederland en België. Voor andere landen kun je contact met ons opnemen voor de mogelijkheden.',
      },
    ],
  },
  {
    title: 'Retourneren & Ruilen',
    questions: [
      {
        question: 'Wat is jullie retourbeleid?',
        answer: 'Je hebt 14 dagen de tijd om je bestelling te retourneren als je niet tevreden bent. De badlakens moeten ongebruikt en in originele staat zijn met labels nog intact.',
      },
      {
        question: 'Hoe kan ik een artikel retourneren?',
        answer: 'Neem contact met ons op via info.badlakenshop@gmail.com met je bestelnummer. Wij sturen je dan een retourlabel en verdere instructies.',
      },
      {
        question: 'Wanneer krijg ik mijn geld terug?',
        answer: 'Zodra wij je retour hebben ontvangen en gecontroleerd, verwerken wij de terugbetaling binnen 5-7 werkdagen.',
      },
      {
        question: 'Kan ik mijn bestelling ruilen?',
        answer: 'Ja, dat is mogelijk. Neem contact met ons op en wij helpen je graag met het ruilen naar een ander product of kleur.',
      },
    ],
  },
  {
    title: 'Productinformatie',
    questions: [
      {
        question: 'Uit welk materiaal zijn de badlakens gemaakt?',
        answer: 'Onze badlakens zijn gemaakt van 100% Portugees katoen. Dit katoen is van hoge kwaliteit en staat bekend om zijn zachtheid, absorptievermogen en duurzaamheid.',
      },
      {
        question: 'Wat zijn de afmetingen van de badlakens?',
        answer: 'Onze standaard badlakens zijn 70x140 cm. Daarnaast hebben wij ook grotere strandlakens van 100x180 cm en compacte reishanddoeken van 50x100 cm.',
      },
      {
        question: 'Zijn de badlakens geschikt voor de droger?',
        answer: 'Ja, onze badlakens kunnen op lage temperatuur in de droger. Voor optimale levensduur raden we aan om ze aan de lijn te laten drogen.',
      },
      {
        question: 'Hoe moet ik de badlakens wassen?',
        answer: 'Was de badlakens op maximaal 60°C met gelijksoortige kleuren. Gebruik geen wasverzachter voor optimale absorptie. Meer info vind je op onze wasvoorschriften pagina.',
      },
      {
        question: 'Verliezen de badlakens kleur bij het wassen?',
        answer: 'Onze badlakens zijn kleurbestendig. Bij de eerste wasbeurt kunnen ze licht verkleuren, daarom raden we aan ze de eerste keer apart te wassen.',
      },
    ],
  },
  {
    title: 'Betaling',
    questions: [
      {
        question: 'Welke betaalmethoden accepteren jullie?',
        answer: 'Wij accepteren iDEAL, creditcard (Visa, Mastercard), PayPal en Bancontact. Alle betalingen worden veilig verwerkt via Stripe.',
      },
      {
        question: 'Is mijn betaling veilig?',
        answer: 'Ja, wij gebruiken Stripe voor veilige betalingsverwerking. Al je betaalgegevens worden gecodeerd verzonden en wij slaan geen creditcardgegevens op.',
      },
      {
        question: 'Kan ik achteraf betalen?',
        answer: 'Momenteel bieden wij geen achteraf betalen aan. Je kunt wel gebruik maken van PayPal om je aankoop te financieren.',
      },
      {
        question: 'Ontvang ik een factuur?',
        answer: 'Ja, na afronding van je bestelling ontvang je automatisch een factuur per e-mail.',
      },
    ],
  },
  {
    title: 'Account & Bestelling',
    questions: [
      {
        question: 'Heb ik een account nodig om te bestellen?',
        answer: 'Nee, je kunt ook als gast bestellen zonder een account aan te maken. Met een account kun je echter je bestelgeschiedenis bekijken en sneller bestellen.',
      },
      {
        question: 'Kan ik mijn bestelling nog wijzigen of annuleren?',
        answer: 'Als je bestelling nog niet is verzonden, kunnen wij deze voor je wijzigen of annuleren. Neem zo snel mogelijk contact met ons op.',
      },
      {
        question: 'Ik heb geen bevestigingsmail ontvangen',
        answer: 'Check eerst je spam/ongewenste e-mail map. Staat de mail daar ook niet? Neem dan contact met ons op met je bestelgegevens.',
      },
    ],
  },
]

export default function FAQPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50">
        <div className="bg-white border-b">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
            <nav className="text-sm" style={{ color: 'rgb(139 116 102)' }}>
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <span className="mx-2" style={{ color: 'rgb(139 116 102)', opacity: 0.8 }}>/</span>
              <span className="font-medium" style={{ color: 'rgb(139 116 102)' }}>Veelgestelde Vragen</span>
            </nav>
          </div>
        </div>

        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-12 text-center">
            <h1 className="text-3xl md:text-4xl loro-heading text-primary mb-6">
              Veelgestelde Vragen
            </h1>
            <p className="text-lg loro-body text-primary max-w-2xl mx-auto">
              Vind snel antwoorden op de meest gestelde vragen over onze Portugese badlakens,
              verzending, retourneren en meer.
            </p>
          </div>

          <div className="space-y-8">
            {faqCategories.map((category, categoryIndex) => (
              <Card key={categoryIndex}>
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold text-primary mb-4">
                    {category.title}
                  </h2>
                  <Accordion type="single" collapsible className="w-full">
                    {category.questions.map((faq, questionIndex) => (
                      <AccordionItem
                        key={questionIndex}
                        value={`item-${categoryIndex}-${questionIndex}`}
                      >
                        <AccordionTrigger className="text-left">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="mt-12 bg-primary">
            <CardContent className="p-8 text-center text-white">
              <h2 className="text-2xl font-semibold mb-4">
                Staat je vraag er niet bij?
              </h2>
              <p className="loro-body mb-6">
                Neem gerust contact met ons op. Ons team helpt je graag verder
                met al je vragen over onze Portugese badlakens.
              </p>
              <Link
                href="/contact"
                className="inline-block bg-white text-primary px-8 py-3 rounded-md font-medium hover:bg-gray-100 transition-colors"
              >
                Neem Contact Op
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  )
}
