import { Product } from './types'

export const products: Product[] = [
  {
    id: 'costa-praia-badlaken',
    name: 'Mediterranean Blauw',
    price: 49.99,
    description: 'Extra dik badlaken van hotelkwaliteit, gemaakt van 100% gekamd katoen. Perfect voor dagelijks gebruik met uitstekende absorptie en duurzaamheid.',
    material: '100% katoen',
    weight: '600 g/m²',
    size: '100×180 cm',
    colors: ['Marine', 'Zand', 'Saliegroen'],
    features: ['Extra dik', 'Hotelkwaliteit', 'Zeer absorberend', 'Duurzaam'],
    images: [
      '/images/IMG_0184.jpeg',
      '/images/IMG_0178.JPG'
    ],
    category: 'badlakens',
    inStock: true,
    madeIn: 'Portugal',
    washInstructions: ['Wassen op maximaal 40 graden', 'Om de zachtheid en volume te behouden drogen in de droger'],
    slug: 'costa-praia-badlaken',
    seo: {
      title: 'Mediterranean Blauw Badlaken Kopen | 600g/m² Katoen | Badlakenshop.nl',
      description: 'Koop het Mediterranean Blauw badlaken van 600g/m² gekamd katoen uit Portugal. Extra dik, absorberend en hotelkwaliteit. Gratis verzending vanaf €100.',
      keywords: ['badlaken kopen', 'dik badlaken', 'hotelkwaliteit badlaken', 'gekamd katoen badlaken', 'Portugal badlaken', 'absorberend badlaken', 'blauw badlaken']
    }
  },
  {
    id: 'luz-wave-badlaken',
    name: 'Golden Hour Geel',
    price: 49.99,
    description: 'Lichtgewicht en sneldrogend badlaken, ideaal voor frequent gebruik. Zachte katoen met moderne uitstraling en praktische eigenschappen.',
    material: '100% katoen',
    weight: '500 g/m²',
    size: '90×170 cm',
    colors: ['Ivoor', 'Terracotta', 'Nachtblauw'],
    features: ['Sneldrogend', 'Lichtgewicht', 'Modern design', 'Kleurvast'],
    images: [
      '/images/IMG_0140.JPG'
    ],
    category: 'badlakens',
    inStock: true,
    madeIn: 'Portugal',
    washInstructions: ['Wassen op maximaal 40 graden', 'Om de zachtheid en volume te behouden drogen in de droger'],
    slug: 'luz-wave-badlaken',
    seo: {
      title: 'Golden Hour Geel Badlaken Kopen | Sneldrogend Katoen | Badlakenshop.nl',
      description: 'Koop het Golden Hour Geel badlaken van 500g/m² katoen. Sneldrogend, lichtgewicht en perfect voor dagelijks gebruik. Gemaakt in Portugal.',
      keywords: ['sneldrogend badlaken', 'lichtgewicht badlaken', 'geel badlaken', 'katoen badlaken', 'dagelijks badlaken', 'Portugal badlaken']
    }
  },
  {
    id: 'porto-stripe-badlaken',
    name: 'Beachbar Rosé',
    price: 49.99,
    description: 'Elegant badlaken met tijdloze strependesign. Klassieke uitstraling gecombineerd met moderne kwaliteit en comfort.',
    material: '100% katoen',
    weight: '550 g/m²',
    size: '95×175 cm',
    colors: ['Navy/Crème', 'Olijf/Crème'],
    features: ['Tijdloze streep', 'Klassiek design', 'Goede absorptie', 'Stijlvol'],
    images: [
      '/images/IMG_0164.JPG',
      '/images/IMG_0213.JPG'
    ],
    category: 'badlakens',
    inStock: true,
    madeIn: 'Portugal',
    washInstructions: ['Wassen op maximaal 40 graden', 'Om de zachtheid en volume te behouden drogen in de droger'],
    slug: 'porto-stripe-badlaken',
    seo: {
      title: 'Beachbar Rosé Badlaken Kopen | Gestreept Katoen | Badlakenshop.nl',
      description: 'Koop het Beachbar Rosé badlaken met elegant streepdesign. 550g/m² katoen uit Portugal voor stijl en comfort in je badkamer. Rosé kleur.',
      keywords: ['rosé badlaken', 'gestreept badlaken', 'klassiek badlaken', 'katoen badlaken', 'Portugal badlaken', 'elegant badlaken', 'roze badlaken']
    }
  },
  {
    id: 'faro-luxe-badlaken',
    name: 'Lavendel Paars',
    price: 49.99,
    description: 'Het summum van luxe met dit badlaken van Egyptisch katoen. Ultieme zachtheid en absorptie voor de meest veeleisende gebruiker.',
    material: '100% katoen',
    weight: '650 g/m²',
    size: '100×200 cm',
    colors: ['Antraciet', 'Zand'],
    features: ['Egyptisch katoen', 'Ultieme zachtheid', 'Premium kwaliteit', 'Extra groot'],
    images: [
      '/images/IMG_0231.JPG'
    ],
    category: 'badlakens',
    inStock: true,
    madeIn: 'Portugal',
    washInstructions: ['Wassen op maximaal 40 graden', 'Om de zachtheid en volume te behouden drogen in de droger'],
    slug: 'faro-luxe-badlaken',
    seo: {
      title: 'Lavendel Paars Badlaken Kopen | Luxe Egyptisch Katoen | Badlakenshop.nl',
      description: 'Koop het Lavendel Paars luxe badlaken van 650g/m² Egyptisch katoen. Ultieme zachtheid en absorptie in extra groot formaat. Handgemaakt in Portugal.',
      keywords: ['luxe badlaken', 'Egyptisch katoen badlaken', 'premium badlaken', 'paars badlaken', 'zacht badlaken', 'groot badlaken', 'Portugal badlaken']
    }
  },
  {
    id: 'sagres-travel-towel',
    name: 'Mint Green Palm',
    price: 49.99,
    description: 'Compact en snel drogend reishanddoek van katoen-linnen blend. Perfect voor op reis of voor in de sporttas.',
    material: '100% katoen',
    weight: '400 g/m²',
    size: '80×160 cm',
    colors: ['Steenrood', 'Hemelblauw'],
    features: ['Compact', 'Snel droog', 'Reistip', 'Lichtgewicht'],
    images: [
      '/images/IMG_0096.jpeg'
    ],
    category: 'travel',
    inStock: true,
    madeIn: 'Portugal',
    washInstructions: ['Wassen op maximaal 40 graden', 'Om de zachtheid en volume te behouden drogen in de droger'],
    slug: 'sagres-travel-towel',
    seo: {
      title: 'Mint Green Palm Badlaken Kopen | Compact Reishanddoek | Badlakenshop.nl',
      description: 'Koop het Mint Green Palm reishanddoek van katoen. Compact, lichtgewicht en snel drogend voor onderweg. Perfect voor reis en sport. Gemaakt in Portugal.',
      keywords: ['reishanddoek', 'travel towel', 'compact badlaken', 'groen badlaken', 'lichtgewicht handdoek', 'sporthanddoek', 'Portugal']
    }
  },
  {
    id: 'aveiro-kids-badlaken',
    name: 'Red Riviera Moment',
    price: 49.99,
    description: 'Zachte badlaken speciaal ontwikkeld voor kinderen. Extra zacht katoen dat vriendelijk is voor de gevoelige kinderhuid.',
    material: '100% katoen',
    weight: '450 g/m²',
    size: '70×140 cm',
    colors: ['Geel', 'Aqua'],
    features: ['Kindvriendelijk', 'Extra zacht', 'Hypoallergeen', 'Vrolijke kleuren'],
    images: [
      '/images/IMG_0117.jpeg'
    ],
    category: 'kids',
    inStock: true,
    madeIn: 'Portugal',
    washInstructions: ['Wassen op maximaal 40 graden', 'Om de zachtheid en volume te behouden drogen in de droger'],
    slug: 'aveiro-kids-badlaken',
    seo: {
      title: 'Red Riviera Moment Badlaken Kopen | Kinderbadlaken | Badlakenshop.nl',
      description: 'Koop het Red Riviera Moment kinderbadlaken van extra zacht katoen. Perfect voor gevoelige kinderhuid. Hypoallergeen en in vrolijke kleuren. Gemaakt in Portugal.',
      keywords: ['kinderbadlaken', 'kids badlaken', 'rood badlaken', 'zacht katoen', 'hypoallergeen badlaken', 'kinderen handdoek', 'Portugal']
    }
  }
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(product => product.slug === slug)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter(product => product.category === category)
}

export function getFeaturedProducts(): Product[] {
  return products.slice(0, 4)
}

export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase()
  return products.filter(product => 
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.features.some(feature => feature.toLowerCase().includes(lowercaseQuery)) ||
    product.colors.some(color => color.toLowerCase().includes(lowercaseQuery)) ||
    product.material.toLowerCase().includes(lowercaseQuery) ||
    product.category.toLowerCase().includes(lowercaseQuery)
  )
}

export function sortProducts(products: Product[], sortBy: string): Product[] {
  return [...products].sort((a, b) => {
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
        return b.id.localeCompare(a.id)
      case 'popular':
      default:
        return a.price - b.price
    }
  })
}