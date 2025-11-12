'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate newsletter signup
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    toast.success('Bedankt voor je aanmelding! Je ontvangt binnenkort onze nieuwsbrief.')
    setEmail('')
    setLoading(false)
  }

  return (
    <section className="py-24 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl loro-heading mb-6">
            Blijf Geïnformeerd
          </h2>
          <p className="text-lg loro-body mb-12" style={{ color: 'rgb(139 116 102)' }}>
            Ontvang als eerste nieuws over nieuwe collecties, exclusieve aanbiedingen 
            en tips voor het onderhoud van je badlakens.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Je e-mailadres"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-white text-foreground flex-1 border-0 h-12"
            />
            <Button 
              type="submit" 
              variant="secondary" 
              disabled={loading}
              className="loro-button-outline bg-white text-primary hover:bg-primary h-12 min-w-[120px]"
              style={{ '--hover-text-color': 'rgb(139 116 102)' } as React.CSSProperties}
            >
              {loading ? 'Bezig...' : 'Aanmelden'}
            </Button>
          </form>

          <p className="text-sm mt-6" style={{ color: 'rgb(139 116 102)', opacity: 0.7 }}>
            Geen spam. Je kunt je altijd afmelden.
          </p>
        </div>
      </div>
    </section>
  )
}