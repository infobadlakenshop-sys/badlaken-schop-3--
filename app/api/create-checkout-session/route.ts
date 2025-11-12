import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createOrUpdateCustomer, createOrder } from '@/lib/database'

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2025-08-27.basil',
    })
  : null

export async function POST(request: NextRequest) {
  if (!stripe) {
    return NextResponse.json(
      { error: 'Stripe is not configured' },
      { status: 503 }
    )
  }

  try {
    const { items, customerEmail, customerName } = await request.json()

    // Create line items for Stripe
    const lineItems = items.map((item: any) => ({
      price_data: {
        currency: 'eur',
        product_data: {
          name: item.product.name,
          description: `${item.product.description} - Kleur: ${item.variant}`,
          images: [item.product.images[0]],
          metadata: {
            product_id: item.product.id,
            variant: item.variant,
          },
        },
        unit_amount: Math.round(item.price * 100), // Convert to cents
      },
      quantity: item.quantity,
    }))

    // Calculate total amount in cents
    const totalAmount = items.reduce((sum: number, item: any) => 
      sum + (item.price * item.quantity * 100), 0
    )

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card', 'ideal', 'bancontact'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/checkout/cancel`,
      shipping_address_collection: {
        allowed_countries: ['NL', 'BE', 'DE', 'FR'],
      },
      shipping_options: [
        {
          shipping_rate_data: {
            type: 'fixed_amount',
            fixed_amount: {
              amount: 0, // Free shipping above €100
              currency: 'eur',
            },
            display_name: 'Gratis verzending',
            delivery_estimate: {
              minimum: {
                unit: 'business_day',
                value: 2,
              },
              maximum: {
                unit: 'business_day',
                value: 5,
              },
            },
          },
        },
        {
          shipping_rate_data: {
            type: 'fixed_amount',
            fixed_amount: {
              amount: 595, // €5.95 for orders under €100
              currency: 'eur',
            },
            display_name: 'Standaard verzending',
            delivery_estimate: {
              minimum: {
                unit: 'business_day',
                value: 2,
              },
              maximum: {
                unit: 'business_day',
                value: 5,
              },
            },
          },
        },
      ],
      customer_email: undefined, // Let customer enter email
      metadata: {
        order_type: 'badlaken_order',
        total_amount: totalAmount.toString(),
      },
    })

    // If we have customer info, create/update customer and order
    if (customerEmail) {
      const customer = await createOrUpdateCustomer({
        email: customerEmail,
        name: customerName
      })

      if (customer) {
        await createOrder({
          customer_id: customer.id,
          stripe_session_id: session.id,
          total_amount: totalAmount,
          currency: 'eur',
          items: items,
          status: 'pending'
        })
      }
    }

    return NextResponse.json({ sessionId: session.id })
  } catch (error) {
    console.error('Error creating checkout session:', error)
    return NextResponse.json(
      { error: 'Error creating checkout session' },
      { status: 500 }
    )
  }
}