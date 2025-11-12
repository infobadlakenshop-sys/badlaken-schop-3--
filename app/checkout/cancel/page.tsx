import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { XCircle, ArrowLeft, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function CheckoutCancelPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-lg shadow-sm p-12">
            <XCircle className="mx-auto h-16 w-16 text-orange-500 mb-6" />
            
            <h1 className="text-3xl font-bold text-primary mb-4">
              Betaling geannuleerd
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8">
              Je hebt de betaling geannuleerd. Geen zorgen, je bestelling is niet verwerkt 
              en er zijn geen kosten in rekening gebracht.
            </p>

            <div className="bg-slate-50 rounded-lg p-6 mb-8">
              <h3 className="font-semibold mb-3">Wat kun je nu doen?</h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Je items blijven in je winkelwagen bewaard</li>
                <li>• Probeer het opnieuw wanneer je klaar bent</li>
                <li>• Neem contact op als je hulp nodig hebt</li>
              </ul>
            </div>

            <div className="space-y-4">
              <Button asChild className="w-full">
                <Link href="/shop">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Terug naar winkelwagen
                </Link>
              </Button>
              
              <Button variant="outline" asChild className="w-full">
                <Link href="/shop">
                  <ShoppingBag className="mr-2 h-4 w-4" />
                  Verder winkelen
                </Link>
              </Button>
              
              <Button variant="ghost" asChild className="w-full">
                <Link href="/contact">
                  Hulp nodig? Neem contact op
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}