import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { mockProducts } from '@/lib/mock-data'
import { formatPrice } from '@/lib/utils'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = mockProducts.find((p) => p.slug === slug)
  if (!product) return {}
  return {
    title: product.name,
    description: product.description,
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product = mockProducts.find((p) => p.slug === slug)
  if (!product) notFound()

  const related = mockProducts.filter((p) => p.id !== product.id).slice(0, 4)

  return (
    <div className="bg-paper">

      {/* Back */}
      <div className="border-b border-ink px-6 md:px-8 py-4">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-ash hover:text-ink transition-colors duration-200"
        >
          <ArrowLeft size={12} /> Back to Shop
        </Link>
      </div>

      {/* Product layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-ink">

        {/* Images */}
        <div className="border-b lg:border-b-0 lg:border-r border-ink">
          {/* Main image */}
          <div className="relative aspect-square bg-smoke img-hover-zoom">
            <Image
              src={product.image_urls[0]}
              alt={product.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {product.stock_status === 'sold-out' && (
              <div className="absolute top-4 left-4">
                <span className="bg-ink text-paper text-[10px] uppercase tracking-[0.2em] px-3 py-1.5">
                  Sold Out
                </span>
              </div>
            )}
          </div>

          {/* Additional images */}
          {product.image_urls.length > 1 && (
            <div className="grid grid-cols-3 divide-x divide-ink border-t border-ink">
              {product.image_urls.slice(1).map((url, i) => (
                <div key={i} className="relative aspect-square bg-smoke img-hover-zoom">
                  <Image
                    src={url}
                    alt={`${product.name} view ${i + 2}`}
                    fill
                    className="object-cover transition-transform duration-700"
                    sizes="33vw"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col justify-between p-8 md:p-12">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-ash mb-4">SOC Drop</p>

            <h1 className="font-editorial text-4xl md:text-5xl font-bold italic leading-tight mb-4">
              {product.name}
            </h1>

            <p className="text-3xl font-bold mb-8">
              {formatPrice(product.price)}
            </p>

            <div className="border-t border-b border-ink py-6 mb-8">
              <p className="text-sm leading-relaxed text-ink/80">
                {product.description}
              </p>
            </div>

            {/* Size selector placeholder */}
            <div className="mb-8">
              <p className="text-xs uppercase tracking-[0.15em] font-medium mb-3">Select Size</p>
              <div className="flex flex-wrap gap-2">
                {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                  <button
                    key={size}
                    className="w-12 h-12 border border-ink text-xs font-medium hover:bg-ink hover:text-paper transition-colors duration-200"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="space-y-3">
            <button
              disabled={product.stock_status === 'sold-out'}
              className="w-full py-4 text-sm uppercase tracking-[0.15em] font-medium bg-ink text-paper hover:bg-blood disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {product.stock_status === 'sold-out' ? 'Sold Out' : 'Add to Cart'}
            </button>
            {product.stock_status === 'sold-out' && (
              <button className="w-full py-4 text-sm uppercase tracking-[0.15em] font-medium border border-ink hover:bg-ink hover:text-paper transition-colors duration-200">
                Join Waitlist
              </button>
            )}
            <p className="text-center text-[10px] text-ash uppercase tracking-[0.1em]">
              Free shipping on orders over $150
            </p>
          </div>
        </div>
      </div>

      {/* Related products */}
      <section>
        <div className="flex items-center justify-between px-6 md:px-8 py-5 border-b border-ink">
          <h2 className="text-xs uppercase tracking-[0.2em] font-medium">More Drops</h2>
          <Link href="/shop" className="text-xs uppercase tracking-[0.15em] text-ash hover:text-ink transition-colors duration-200">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-ink border-b border-ink">
          {related.map((p) => (
            <Link key={p.id} href={`/shop/${p.slug}`} className="group img-hover-zoom">
              <div className="relative aspect-square bg-smoke overflow-hidden">
                <Image
                  src={p.image_urls[0]}
                  alt={p.name}
                  fill
                  className="object-cover transition-transform duration-700"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <div className="p-4 border-t border-ink">
                <h3 className="text-sm font-medium leading-tight mb-1 group-hover:text-blood transition-colors duration-200">
                  {p.name}
                </h3>
                <p className="text-xs text-ash">{formatPrice(p.price)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
