import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createOrUpdateCustomer, createOrder, updateOrderStatus } from '@/lib/database'

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2025-08-27.basil',
    })
  : null

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

export async function POST(request: NextRequest) {
  if (!stripe || !webhookSecret) {
    return NextResponse.json(
      { error: 'Stripe is not configured' },
      { status: 503 }
    )
  }

  try {
    const body = await request.text()
    const signature = request.headers.get('stripe-signature')

    if (!signature) {
      return NextResponse.json({ error: 'Missing signature' }, { status: 400 })
    }

    let event: Stripe.Event

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
    } catch (err) {
      console.error('Webhook signature verification failed:', err)
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
    }

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed':
        const session = event.data.object as Stripe.Checkout.Session
        
        console.log('Payment successful:', session.id)
        console.log('Customer email:', session.customer_details?.email)
        console.log('Amount paid:', session.amount_total)
        
        // Create or update customer in database
        if (session.customer_details?.email) {
          const customer = await createOrUpdateCustomer({
            email: session.customer_details.email,
            name: session.customer_details.name || undefined
          })

          if (customer && session.id) {
            // Update order status to paid
            await updateOrderStatus(
              session.id, 
              'paid',
              session.payment_intent as string
            )

            // If no existing order, create one from session metadata
            if (session.metadata?.total_amount) {
              await createOrder({
                customer_id: customer.id,
                stripe_session_id: session.id,
                total_amount: parseInt(session.metadata.total_amount),
                currency: 'eur',
                items: [], // Would need to be passed in metadata for full implementation
                shipping_address: (session as any).shipping_details,
                status: 'paid'
              })
            }
          }
        }
        
        break
      
      case 'payment_intent.succeeded':
        const paymentIntent = event.data.object as Stripe.PaymentIntent
        console.log('PaymentIntent succeeded:', paymentIntent.id)
        break
        
      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    )
  }
}