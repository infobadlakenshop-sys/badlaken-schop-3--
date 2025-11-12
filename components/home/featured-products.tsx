'use client'

import React from 'react'
import Link from 'next/link'
import { getFeaturedProducts } from '@/lib/products'
import { ProductCard } from '@/components/products/product-card'
import { Button } from '@/components/ui/button'

export function FeaturedProducts() {
  const featuredProducts = getFeaturedProducts()

  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl loro-heading text-primary mb-6">
            Onze Collectie
          </h2>
          <p className="text-lg loro-body text-muted-foreground max-w-2xl mx-auto">
            Elk badlaken wordt met de hand geselecteerd voor zijn uitzonderlijke 
            kwaliteit en comfort. Ontdek de perfecte balans tussen luxe en functionaliteit.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center">
          <Button asChild className="loro-button">
            <Link href="/shop">
              Bekijk Alle Badlakens
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}