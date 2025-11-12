export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  description: string
  material: string
  weight: string
  size: string
  colors: string[]
  features: string[]
  images: string[]
  category: string
  inStock: boolean
  madeIn: string
  washInstructions: string[]
  slug: string
  seo: {
    title: string
    description: string
    keywords: string[]
  }
}

export interface CartItem {
  id: string
  product: Product
  variant: string
  quantity: number
  price: number
}

export interface FilterState {
  colors: string[]
  priceRange: [number, number]
  sizes: string[]
  sortBy: string
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  status: 'pending' | 'paid' | 'shipped' | 'delivered'
  customerInfo: {
    email: string
    name: string
    address: {
      line1: string
      line2?: string
      city: string
      postal_code: string
      country: string
    }
  }
  stripeSessionId?: string
  createdAt: Date
  updatedAt: Date
}