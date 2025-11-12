'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/cart-context'
import { stripePromise } from '@/lib/stripe'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'

export function CheckoutButton() {
  const [loading, setLoading] = useState(false)
  const { state, getTotalPrice } = useCart()

  const handleCheckout = async () => {
    if (state.items.length === 0) {
      toast.error('Je winkelwagen is leeg')
      return
    }

    setLoading(true)

    try {
      // Create checkout session
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: state.items,
          customerEmail: null, // Let Stripe collect email
          customerName: null,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to create checkout session')
      }

      const { sessionId } = await response.json()

      // Redirect to Stripe Checkout
      const stripe = await stripePromise
      if (!stripe) {
        throw new Error('Stripe failed to load')
      }

      const { error } = await stripe.redirectToCheckout({
        sessionId,
      })

      if (error) {
        throw error
      }
    } catch (error) {
      console.error('Checkout error:', error)
      toast.error('Er ging iets mis bij het afrekenen. Probeer het opnieuw.')
    } finally {
      setLoading(false)
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('nl-NL', {
      style: 'currency',
      currency: 'EUR'
    }).format(price)
  }

  return (
    <Button 
      onClick={handleCheckout}
      disabled={loading || state.items.length === 0}
      className="w-full"
      size="lg"
    >
      {loading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Bezig met laden...
        </>
      ) : (
        <>
          Betalen {formatPrice(getTotalPrice())}
        </>
      )}
    </Button>
  )
}