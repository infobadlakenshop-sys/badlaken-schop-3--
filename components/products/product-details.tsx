'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Product } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useCart } from '@/lib/cart-context'
import { Heart, Minus, Plus, Star, Truck, RotateCcw, Award } from 'lucide-react'
import { toast } from 'sonner'

interface ProductDetailsProps {
  product: Product
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()

  const handleAddToCart = () => {
    addItem(product, product.colors[0], quantity)
    toast.success(`${quantity}x ${product.name} toegevoegd aan winkelwagen`)
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('nl-NL', {
      style: 'currency',
      currency: 'EUR'
    }).format(price)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-square overflow-hidden rounded-xl">
            <Image
              src={product.images[selectedImage]}
              alt={product.name}
              width={600}
              height={600}
              className="w-full h-full object-cover"
              priority
            />
          </div>
          
          {/* Thumbnail grid */}
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`aspect-square overflow-hidden rounded-lg border-2 transition-colors ${
                  selectedImage === index ? 'border-primary' : 'border-transparent'
                }`}
              >
                <Image
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  width={150}
                  height={150}
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <Badge variant="default" className="mb-3 bg-primary text-primary-foreground">
              Gemaakt in {product.madeIn}
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2 font-playfair">
              {product.name}
            </h1>
            

            <div className="text-3xl font-bold text-primary mb-4">
              {formatPrice(product.price)}
            </div>
          </div>

          <p className="text-lg text-foreground">
            {product.description}
          </p>

          {/* Features */}
          <div className="grid grid-cols-2 gap-3">
            {product.features.map((feature) => (
              <div key={feature} className="flex items-center text-sm text-primary">
                <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                <span>{feature}</span>
              </div>
            ))}
          </div>

          {/* Quantity */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Aantal</Label>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 p-0"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="font-semibold text-lg w-8 text-center">{quantity}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 p-0"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <Button size="lg" className="w-full" onClick={handleAddToCart}>
              Toevoegen aan winkelwagen
            </Button>
            <Button variant="outline" size="lg" className="w-full">
              <Heart className="h-4 w-4 mr-2" />
              Toevoegen aan verlanglijst
            </Button>
          </div>

          {/* Trust signals */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t">
            <div className="text-center">
              <Truck className="h-6 w-6 mx-auto mb-2 text-primary" />
              <div className="text-xs font-semibold">Gratis verzending</div>
              <div className="text-xs text-muted-foreground">vanaf €50</div>
            </div>
            <div className="text-center">
              <RotateCcw className="h-6 w-6 mx-auto mb-2 text-primary" />
              <div className="text-xs font-semibold">14 dagen retour</div>
              <div className="text-xs text-muted-foreground">retourkosten voor klant</div>
            </div>
            <div className="text-center">
              <Award className="h-6 w-6 mx-auto mb-2 text-primary" />
              <div className="text-xs font-semibold">Premium kwaliteit</div>
              <div className="text-xs text-muted-foreground">gegarandeerd</div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Information Tabs */}
      <div className="mt-20">
        <Tabs defaultValue="details" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-primary text-primary-foreground">
            <TabsTrigger value="details">Productdetails</TabsTrigger>
            <TabsTrigger value="care">Onderhoud</TabsTrigger>
          </TabsList>
          
          <TabsContent value="details" className="mt-8">
            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-4">Specificaties</h3>
                    <dl className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <dt className="text-foreground">Materiaal:</dt>
                        <dd className="text-foreground">{product.material}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-foreground">Afmeting:</dt>
                        <dd className="text-foreground">{product.size}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-foreground">Herkomst:</dt>
                        <dd className="text-foreground">{product.madeIn}</dd>
                      </div>
                    </dl>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-4">Eigenschappen</h3>
                    <ul className="space-y-2 text-sm">
                      {product.features.map((feature) => (
                        <li key={feature} className="flex items-center">
                          <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="care" className="mt-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 text-foreground">Wasvoorschrift</h3>
                <ul className="space-y-3 text-sm">
                  {product.washInstructions.map((instruction, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3 mt-2 flex-shrink-0"></div>
                      <span className="text-foreground">{instruction}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 p-4 bg-secondary/30 rounded-lg">
                  <h4 className="font-semibold mb-2 text-foreground">Tips voor langere levensduur</h4>
                  <ul className="text-sm text-foreground space-y-1">
                    <li>• Was nieuwe badlakens apart bij de eerste wasbeurt</li>
                    <li>• Gebruik geen wasverzachter voor betere absorptie</li>
                    <li>• Schud de badlakens uit voor het ophangen</li>
                    <li>• Vermijd overmatige hitte bij het drogen</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>
}