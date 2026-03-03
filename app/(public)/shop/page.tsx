import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Marquee } from '@/components/marquee'
import { mockProducts } from '@/lib/mock-data'
import { formatPrice } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Shop',
  description: 'Soul of Creatives merch — streetwear-inspired drops for the culture.',
}

export default function ShopPage() {
  const inStock = mockProducts.filter((p) => p.stock_status === 'in-stock')
  const soldOut = mockProducts.filter((p) => p.stock_status === 'sold-out')

  return (
    <div className="bg-paper">

      {/* Header */}
      <div className="border-b border-ink">
        <div className="grid grid-cols-1 md:grid-cols-12 min-h-[28vh]">
          <div className="md:col-span-8 border-b md:border-b-0 md:border-r border-ink px-6 md:px-8 py-12 md:py-16 flex flex-col justify-between">
            <p className="text-xs uppercase tracking-[0.2em] text-ash">The Commerce</p>
            <h1 className="font-editorial text-6xl md:text-8xl font-bold italic leading-none">
              Latest<br />Drops
            </h1>
          </div>
          <div className="md:col-span-4 px-6 md:px-8 py-8 flex flex-col justify-between">
            <p className="text-sm text-ash leading-relaxed">
              Limited-run apparel, accessories, and cultural objects. Each drop is designed to move fast—don't sleep.
            </p>
            <div className="mt-8">
              <p className="text-xs uppercase tracking-[0.15em] text-ash mb-1">
                {inStock.length} items in stock
              </p>
              <div className="w-full h-px bg-ink/20 mt-3" />
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="border-b border-ink bg-ink text-paper py-3">
        <Marquee items={['Apparel', 'Accessories', 'Limited Edition', 'Streetwear', 'New Drop', 'SOC', 'Exclusive']} />
      </div>

      {/* Product grid */}
      <div className="border-b border-ink">
        <div className="px-6 md:px-8 py-4 border-b border-ink">
          <h2 className="text-xs uppercase tracking-[0.2em] font-medium">Available Now</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 divide-x divide-y divide-ink">
          {inStock.map((product) => (
            <Link
              key={product.id}
              href={`/shop/${product.slug}`}
              className="group"
            >
              <div className="relative aspect-[3/4] bg-smoke overflow-hidden img-hover-zoom">
                <Image
                  src={product.image_urls[0]}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                {/* Quick add overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-ink translate-y-full group-hover:translate-y-0 transition-transform duration-300 py-3 px-4">
                  <span className="text-paper text-[10px] uppercase tracking-[0.2em]">Quick View</span>
                </div>
              </div>
              <div className="p-4 border-t border-ink">
                <h3 className="text-sm font-medium leading-tight mb-1 group-hover:text-blood transition-colors duration-200">
                  {product.name}
                </h3>
                <p className="text-xs text-ash">{formatPrice(product.price)}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Sold Out */}
      {soldOut.length > 0 && (
        <div className="border-b border-ink">
          <div className="px-6 md:px-8 py-4 border-b border-ink flex items-center gap-4">
            <h2 className="text-xs uppercase tracking-[0.2em] font-medium text-ash">Sold Out</h2>
            <span className="text-[10px] text-ash uppercase tracking-[0.1em]">— Gone but not forgotten</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 divide-x divide-y divide-ink">
            {soldOut.map((product) => (
              <Link key={product.id} href={`/shop/${product.slug}`} className="group opacity-60">
                <div className="relative aspect-[3/4] bg-smoke overflow-hidden">
                  <Image
                    src={product.image_urls[0]}
                    alt={product.name}
                    fill
                    className="object-cover grayscale"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-paper text-[10px] uppercase tracking-[0.2em] bg-ink/80 px-3 py-1.5">
                      Sold Out
                    </span>
                  </div>
                </div>
                <div className="p-4 border-t border-ink">
                  <h3 className="text-sm font-medium leading-tight mb-1 line-through text-ash">
                    {product.name}
                  </h3>
                  <p className="text-xs text-ash/60">{formatPrice(product.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Waitlist CTA */}
      <section className="bg-ink text-paper px-6 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-blood mb-3">Never Miss a Drop</p>
            <h2 className="font-editorial text-4xl md:text-5xl font-bold italic leading-tight">
              Get early access<br />to every release.
            </h2>
          </div>
          <form className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="your@email.com"
              className="px-5 py-4 text-sm bg-paper/10 border border-paper/20 text-paper placeholder-ash focus:outline-none focus:border-blood"
            />
            <button
              type="submit"
              className="px-5 py-4 text-xs uppercase tracking-[0.15em] font-medium bg-blood text-paper hover:bg-paper hover:text-ink transition-colors duration-200"
            >
              Join the Waitlist
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
