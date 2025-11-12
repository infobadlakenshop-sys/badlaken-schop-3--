import { notFound } from 'next/navigation'
import { getProductBySlug, products } from '@/lib/products'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { ProductDetails } from '@/components/products/product-details'
import { ProductCard } from '@/components/products/product-card'

interface ProductPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug)

  if (!product) {
    return {
      title: 'Product niet gevonden | Badlakenshop.nl'
    }
  }

  return {
    title: product.seo.title,
    description: product.seo.description,
    keywords: product.seo.keywords.join(', '),
    openGraph: {
      title: product.seo.title,
      description: product.seo.description,
      images: product.images.slice(0, 4)
    }
  }
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }))
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug)

  if (!product) {
    notFound()
  }

  const relatedProducts = products
    .filter(p => p.id !== product.id && p.category === product.category)
    .slice(0, 4)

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
              <span style={{ color: 'rgb(139 116 102)', opacity: 0.8 }}>Shop</span>
              <span className="mx-2" style={{ color: 'rgb(139 116 102)', opacity: 0.8 }}>/</span>
              <span className="font-medium" style={{ color: 'rgb(139 116 102)' }}>{product.name}</span>
            </nav>
          </div>
        </div>

        {/* Product Details */}
        <ProductDetails product={product} />

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="py-20 bg-slate-50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-8 font-playfair text-center">
                Gerelateerde producten
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}