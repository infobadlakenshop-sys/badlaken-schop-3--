'use client'

import { useState, useMemo } from 'react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { products } from '@/lib/products'
import { ProductCard } from '@/components/products/product-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { Product } from '@/lib/types'

const sortOptions = [
  { value: 'name-asc', label: 'Naam A-Z' },
  { value: 'name-desc', label: 'Naam Z-A' },
  { value: 'price-asc', label: 'Prijs laag-hoog' },
  { value: 'price-desc', label: 'Prijs hoog-laag' },
  { value: 'newest', label: 'Nieuwste eerst' },
  { value: 'popular', label: 'Populairste' }
]

export default function ShopPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('popular')
  const [showFilters, setShowFilters] = useState(false)

  // Filter en sorteer producten
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products

    // Zoekfunctie
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim()
      filtered = products.filter(product => 
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.features.some(feature => feature.toLowerCase().includes(query)) ||
        product.colors.some(color => color.toLowerCase().includes(query)) ||
        product.material.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
      )
    }

    // Sorteerfunctie
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'name-asc':
          return a.name.localeCompare(b.name)
        case 'name-desc':
          return b.name.localeCompare(a.name)
        case 'price-asc':
          return a.price - b.price
        case 'price-desc':
          return b.price - a.price
        case 'newest':
          // Simuleer nieuwste op basis van ID (in echte app zou dit een datum zijn)
          return b.id.localeCompare(a.id)
        case 'popular':
        default:
          // Simuleer populariteit op basis van prijs (lagere prijs = populairder)
          return a.price - b.price
      }
    })

    return sorted
  }, [searchQuery, sortBy])

  const clearSearch = () => {
    setSearchQuery('')
  }

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Breadcrumb */}
        <div className="bg-primary py-4" style={{ color: 'rgb(139 116 102)' }}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav className="text-sm">
              <span style={{ color: 'rgb(139 116 102)', opacity: 0.8 }}>Home</span>
              <span className="mx-2" style={{ color: 'rgb(139 116 102)', opacity: 0.8 }}>/</span>
              <span className="font-medium" style={{ color: 'rgb(139 116 102)' }}>Shop</span>
            </nav>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4 font-playfair">
              Collectie
            </h1>
            <p className="text-lg text-foreground max-w-2xl">
              Ervaar de hoge kwaliteit gecombineerd met een unieke uitstraling.
              Snel droogend microvezel met katoen.
            </p>
          </div>

          {/* Zoek en Filter Bar */}
          <div className="mb-8 space-y-4">
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
              {/* Zoekbalk */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Zoek badlakens..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-10 border-primary text-foreground placeholder:text-muted-foreground"
                />
                {searchQuery && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearSearch}
                    className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>

              {/* Sorteren en Filters */}
              <div className="flex items-center gap-4">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sorteer op..." />
                  </SelectTrigger>
                  <SelectContent>
                    {sortOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden"
                >
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              </div>
            </div>

            {/* Actieve zoekterm */}
            {searchQuery && (
              <div className="flex items-center gap-2 text-sm text-foreground">
                <span>Zoekresultaten voor:</span>
                <span className="font-medium text-foreground">"{searchQuery}"</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearSearch}
                  className="h-6 px-2 text-xs"
                >
                  <X className="h-3 w-3 mr-1" />
                  Wissen
                </Button>
              </div>
            )}
          </div>

          {/* Resultaten teller */}
          <div className="flex justify-between items-center mb-6">
            <p className="text-sm text-foreground">
              {filteredAndSortedProducts.length} {filteredAndSortedProducts.length === 1 ? 'product' : 'producten'} gevonden
              {searchQuery && ` voor "${searchQuery}"`}
            </p>
            <p className="text-xs text-foreground">
              Gesorteerd op: {sortOptions.find(opt => opt.value === sortBy)?.label}
            </p>
          </div>

          {/* Producten Grid */}
          {filteredAndSortedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredAndSortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="max-w-md mx-auto">
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Geen producten gevonden</h3>
                <p className="text-muted-foreground mb-6">
                  {searchQuery
                    ? `We konden geen producten vinden voor "${searchQuery}". Probeer een andere zoekterm.`
                    : 'Er zijn momenteel geen producten beschikbaar.'
                  }
                </p>
                {searchQuery && (
                  <Button onClick={clearSearch} variant="outline">
                    Toon alle producten
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}