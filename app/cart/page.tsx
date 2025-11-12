'use client'

import { useState } from 'react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { useCart } from '@/lib/cart-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { CheckoutButton } from '@/components/checkout/checkout-button'
import { Minus, Plus, X, ShoppingBag, ArrowLeft, Truck, RotateCcw } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function CartPage() {
  const { state, updateQuantity, removeItem, getTotalPrice, getTotalItems } = useCart()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('nl-NL', {
      style: 'currency',
      currency: 'EUR'
    }).format(price)
  }

  const shippingThreshold = 100
  const remainingForFreeShipping = Math.max(0, shippingThreshold - getTotalPrice())
  const shippingCost = getTotalPrice() >= shippingThreshold ? 0 : 5.95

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
              <span className="font-medium" style={{ color: 'rgb(139 116 102)' }}>Winkelwagen</span>
            </nav>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center mb-8">
            <Button variant="ghost" asChild className="mr-4 p-2">
              <Link href="/shop">
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl md:text-4xl loro-heading text-primary">
                Winkelwagen
              </h1>
              <p className="text-muted-foreground mt-2">
                {getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'} in je winkelwagen
              </p>
            </div>
          </div>

          {state.items.length === 0 ? (
            <div className="text-center py-20">
              <Card className="max-w-md mx-auto">
                <CardContent className="p-12">
                  <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-6" />
                  <h2 className="text-2xl font-semibold text-primary mb-4">
                    Je winkelwagen is leeg
                  </h2>
                  <p className="text-muted-foreground mb-8">
                    Ontdek onze prachtige collectie Portugese badlakens en voeg je favorieten toe.
                  </p>
                  <Button asChild className="loro-button">
                    <Link href="/shop">
                      Ontdek Collectie
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-6">
                {state.items.map((item) => (
                  <Card key={item.id} className="overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-6">
                        {/* Product Image */}
                        <div className="relative w-24 h-24 flex-shrink-0">
                          <Image
                            src={item.product.images[0]}
                            alt={item.product.name}
                            fill
                            className="object-cover rounded-lg"
                          />
                        </div>

                        {/* Product Info */}
                        <div className="flex-1 min-w-0">
                          <Link 
                            href={`/product/${item.product.slug}`}
                            className="block hover:text-primary transition-colors"
                          >
                            <h3 className="text-lg font-semibold text-primary mb-2">
                              {item.product.name}
                            </h3>
                          </Link>
                          
                          <div className="space-y-1 text-sm text-muted-foreground">
                            <p>Kleur: {item.variant}</p>
                            <p>Maat: {item.product.size}</p>
                            <p>Materiaal: {item.product.material}</p>
                          </div>

                          <div className="mt-4 flex items-center justify-between">
                            {/* Quantity Controls */}
                            <div className="flex items-center space-x-3">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="h-8 w-8 p-0"
                                disabled={item.quantity <= 1}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="font-medium text-lg w-8 text-center">
                                {item.quantity}
                              </span>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="h-8 w-8 p-0"
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>

                            {/* Price and Remove */}
                            <div className="text-right">
                              <div className="text-lg font-semibold text-primary mb-2">
                                {formatPrice(item.price * item.quantity)}
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeItem(item.id)}
                                className="text-muted-foreground hover:text-destructive"
                              >
                                <X className="h-4 w-4 mr-1" />
                                Verwijderen
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="sticky top-8 space-y-6">
                  {/* Summary Card */}
                  <Card>
                    <CardContent className="p-6">
                      <h2 className="text-xl font-semibold text-primary mb-6">
                        Bestelling
                      </h2>

                      <div className="space-y-4">
                        <div className="flex justify-between">
                          <span>Subtotaal ({getTotalItems()} items)</span>
                          <span>{formatPrice(getTotalPrice())}</span>
                        </div>

                        <div className="flex justify-between">
                          <span>Verzendkosten</span>
                          <span>
                            {shippingCost === 0 ? (
                              <span className="text-green-600 font-medium">Gratis</span>
                            ) : (
                              formatPrice(shippingCost)
                            )}
                          </span>
                        </div>

                        {remainingForFreeShipping > 0 && (
                          <div className="p-3 bg-blue-50 rounded-lg text-sm">
                            <p className="text-blue-800">
                              Nog <strong>{formatPrice(remainingForFreeShipping)}</strong> voor gratis verzending!
                            </p>
                          </div>
                        )}

                        <div className="border-t pt-4">
                          <div className="flex justify-between text-lg font-semibold">
                            <span>Totaal</span>
                            <span className="text-primary">
                              {formatPrice(getTotalPrice() + shippingCost)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 space-y-3">
                        <CheckoutButton />
                        <Button variant="outline" asChild className="w-full">
                          <Link href="/shop">
                            Verder winkelen
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Trust Signals */}
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-4 text-primary">Waarom bij ons kopen?</h3>
                      <div className="space-y-4">
                        <div className="flex items-start space-x-3">
                          <Truck className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="font-medium text-sm">Gratis verzending</div>
                            <div className="text-xs text-muted-foreground">
                              Vanaf €100 in Nederland en België
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-start space-x-3">
                          <RotateCcw className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="font-medium text-sm">14 dagen retour</div>
                            <div className="text-xs text-muted-foreground">
                              Niet tevreden? Gratis retourneren
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start space-x-3">
                          <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                            <span className="text-white text-xs font-bold">PT</span>
                          </div>
                          <div>
                            <div className="font-medium text-sm">Gemaakt in Portugal</div>
                            <div className="text-xs text-muted-foreground">
                              Traditioneel vakmanschap en kwaliteit
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}