import { Suspense } from 'react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { CheckCircle, Package, Truck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

function SuccessContent() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-lg shadow-sm p-12">
            <CheckCircle className="mx-auto h-16 w-16 text-green-500 mb-6" />
            
            <h1 className="text-3xl font-bold text-primary mb-4">
              Bedankt voor je bestelling!
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8">
              Je betaling is succesvol verwerkt. Je ontvangt binnen enkele minuten 
              een bevestigingsmail met alle details van je bestelling.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <Package className="mx-auto h-8 w-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Bestelling verwerkt</h3>
                <p className="text-sm text-muted-foreground">
                  Je bestelling wordt binnen 24 uur ingepakt
                </p>
              </div>
              
              <div className="text-center">
                <Truck className="mx-auto h-8 w-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">Gratis verzending</h3>
                <p className="text-sm text-muted-foreground">
                  Bezorging binnen 2-5 werkdagen
                </p>
              </div>
              
              <div className="text-center">
                <CheckCircle className="mx-auto h-8 w-8 text-primary mb-3" />
                <h3 className="font-semibold mb-2">14 dagen retour</h3>
                <p className="text-sm text-muted-foreground">
                  Niet tevreden? Gratis retourneren
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <Button asChild className="w-full">
                <Link href="/shop">
                  Verder winkelen
                </Link>
              </Button>
              
              <Button variant="outline" asChild className="w-full">
                <Link href="/">
                  Terug naar home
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

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SuccessContent />
    </Suspense>
  )
}