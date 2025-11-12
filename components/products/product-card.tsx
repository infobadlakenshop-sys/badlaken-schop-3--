'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { ShoppingBag } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { toast } from 'sonner'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    addItem(product, product.colors[0], 1)
    toast.success(`${product.name} toegevoegd aan winkelwagen`)
    
    // Add bounce animation to cart icon
    const cartIcon = document.querySelector('.cart-icon')
    if (cartIcon) {
      cartIcon.classList.add('cart-bounce')
      setTimeout(() => cartIcon.classList.remove('cart-bounce'), 600)
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('nl-NL', {
      style: 'currency',
      currency: 'EUR'
    }).format(price)
  }

  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div
        className="bg-white overflow-hidden transition-all duration-500 group-hover:loro-shadow-lg"
        onMouseEnter={() => product.images[1] && setCurrentImageIndex(1)}
        onMouseLeave={() => setCurrentImageIndex(0)}
      >
        {/* Image */}
        <div className="relative aspect-[4/5] overflow-hidden bg-muted">
          <Image
            src={product.images[currentImageIndex]}
            alt={product.name}
            fill
            className="object-cover transition-all duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
          
          {/* Quick add button - Loro Piana style */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
            <Button
              onClick={handleAddToCart}
              className="loro-button opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0"
            >
              Toevoegen
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="loro-subheading text-lg mb-2 text-primary group-hover:text-muted-foreground transition-colors">
            {product.name}
          </h3>
          
          <p className="loro-body text-sm text-muted-foreground mb-4 line-clamp-2">
            {product.description}
          </p>

          {/* Price and details */}
          <div className="flex justify-between items-end">
            <div>
              <div className="text-lg font-normal text-primary mb-1">
                {formatPrice(product.price)}
              </div>
              <div className="text-xs text-muted-foreground tracking-wide">
                {product.size}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}