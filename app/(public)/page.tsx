import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { Marquee } from '@/components/marquee'
import { mockCreatives, mockStories, mockProducts } from '@/lib/mock-data'
import { formatPrice, formatDateShort, readingTime } from '@/lib/utils'

const marqueeItems = [
  'Fashion', 'Music', 'Film', 'Sports', 'Culture',
  'The Roster', 'The Culture', 'The Commerce',
  'Soul of Creatives', 'Issue 001',
]

const categoryColors: Record<string, string> = {
  fashion: 'bg-blood text-paper',
  film: 'bg-ink text-paper',
  music: 'bg-paper text-ink border border-ink',
  sports: 'bg-blood text-paper',
  culture: 'bg-ink text-paper',
}

export default function HomePage() {
  const featuredStory = mockStories[0]
  const secondaryStories = mockStories.slice(1, 5)
  const featuredCreatives = mockCreatives.slice(0, 4)
  const featuredProducts = mockProducts.slice(0, 4)

  return (
    <div className="bg-paper">

      {/* ─── HERO ─── */}
      <section className="border-b border-ink">
        <div className="grid grid-cols-12 min-h-[calc(100svh-3.5rem)]">

          {/* Left sidebar */}
          <div className="hidden lg:flex col-span-2 border-r border-ink flex-col justify-between p-6">
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.2em] text-ash">Issue 001</p>
              <p className="text-xs uppercase tracking-[0.2em] text-ash">Spring 2025</p>
            </div>
            <div className="flex flex-col gap-3">
              {['Fashion', 'Film', 'Music', 'Sports', 'Culture'].map((cat) => (
                <Link
                  key={cat}
                  href={`/stories?cat=${cat.toLowerCase()}`}
                  className="text-xs uppercase tracking-[0.2em] text-ash hover:text-blood transition-colors duration-200"
                >
                  {cat}
                </Link>
              ))}
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-ash rotate-180 [writing-mode:vertical-rl]">
                Soul of Creatives © 2025
              </p>
            </div>
          </div>

          {/* Feature image */}
          <div className="col-span-12 lg:col-span-7 border-r border-ink relative overflow-hidden min-h-[50svh] lg:min-h-0 img-hover-zoom">
            <Image
              src={featuredStory.cover_image_url}
              alt={featuredStory.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />

            {/* Category pill */}
            <div className="absolute top-6 left-6">
              <span className={`px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-medium ${categoryColors[featuredStory.category]}`}>
                {featuredStory.category}
              </span>
            </div>

            {/* Mobile headline overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 lg:hidden">
              <p className="text-paper/60 text-xs uppercase tracking-[0.15em] mb-2">Cover Story</p>
              <h1 className="font-editorial text-3xl font-bold italic text-paper leading-tight mb-3">
                {featuredStory.title}
              </h1>
              <Link
                href={`/stories/${featuredStory.slug}`}
                className="inline-flex items-center gap-2 text-paper text-xs uppercase tracking-[0.15em] hover:text-blood transition-colors duration-200"
              >
                Read Story <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          {/* Right text panel */}
          <div className="hidden lg:flex col-span-3 flex-col justify-between p-8">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-ash mb-6">Cover Story</p>

              <h1 className="font-editorial text-4xl xl:text-5xl font-bold italic leading-tight mb-6">
                {featuredStory.title}
              </h1>

              <p className="text-ash text-sm leading-relaxed mb-8 line-clamp-4">
                {featuredStory.content.split('\n')[0]}
              </p>

              <div className="flex items-center gap-4 text-xs text-ash uppercase tracking-[0.1em] mb-8">
                <span>{readingTime(featuredStory.content)} min read</span>
                <span className="text-smoke">·</span>
                <span>{formatDateShort(featuredStory.created_at)}</span>
              </div>
            </div>

            <div className="space-y-4">
              <Link
                href={`/stories/${featuredStory.slug}`}
                className="flex items-center justify-between py-4 border-t border-ink group"
              >
                <span className="text-xs uppercase tracking-[0.15em] font-medium group-hover:text-blood transition-colors duration-200">
                  Read Full Story
                </span>
                <ArrowUpRight size={16} className="group-hover:text-blood transition-colors duration-200" />
              </Link>
              <Link
                href="/stories"
                className="flex items-center justify-between py-4 border-t border-ink group"
              >
                <span className="text-xs uppercase tracking-[0.15em] font-medium group-hover:text-blood transition-colors duration-200">
                  All Stories
                </span>
                <ArrowUpRight size={16} className="group-hover:text-blood transition-colors duration-200" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── MARQUEE STRIP ─── */}
      <div className="border-b border-ink bg-ink text-paper py-3.5">
        <Marquee items={marqueeItems} />
      </div>

      {/* ─── SECONDARY STORIES GRID ─── */}
      <section className="border-b border-ink">
        <div className="flex items-center justify-between px-6 md:px-8 py-5 border-b border-ink">
          <h2 className="text-xs uppercase tracking-[0.2em] font-medium">Latest Stories</h2>
          <Link
            href="/stories"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-ash hover:text-ink transition-colors duration-200"
          >
            View All <ArrowRight size={12} />
          </Link>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12">

          {/* Big left feature */}
          {secondaryStories[0] && (
            <Link
              href={`/stories/${secondaryStories[0].slug}`}
              className="lg:col-span-5 border-b md:border-b-0 md:border-r border-ink group img-hover-zoom"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={secondaryStories[0].cover_image_url}
                  alt={secondaryStories[0].title}
                  fill
                  className="object-cover transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 41vw"
                />
              </div>
              <div className="p-6">
                <span className={`inline-block px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] mb-3 ${categoryColors[secondaryStories[0].category]}`}>
                  {secondaryStories[0].category}
                </span>
                <h3 className="font-editorial text-2xl font-bold italic leading-tight group-hover:text-blood transition-colors duration-200 mb-2">
                  {secondaryStories[0].title}
                </h3>
                <p className="text-xs text-ash uppercase tracking-[0.1em]">
                  {formatDateShort(secondaryStories[0].created_at)} · {readingTime(secondaryStories[0].content)} min
                </p>
              </div>
            </Link>
          )}

          {/* Right stack */}
          <div className="lg:col-span-4 border-b md:border-b-0 md:border-r border-ink divide-y divide-ink">
            {secondaryStories.slice(1, 3).map((story) => (
              <Link
                key={story.id}
                href={`/stories/${story.slug}`}
                className="flex gap-4 p-5 group hover:bg-chalk/30 transition-colors duration-200"
              >
                <div className="relative w-24 h-24 shrink-0 overflow-hidden">
                  <Image
                    src={story.cover_image_url}
                    alt={story.title}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>
                <div className="flex flex-col justify-between py-0.5">
                  <div>
                    <span className={`inline-block px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] mb-2 ${categoryColors[story.category]}`}>
                      {story.category}
                    </span>
                    <h3 className="font-editorial text-base font-bold italic leading-tight group-hover:text-blood transition-colors duration-200">
                      {story.title}
                    </h3>
                  </div>
                  <p className="text-[10px] text-ash uppercase tracking-[0.1em]">
                    {formatDateShort(story.created_at)}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Tall right card */}
          {secondaryStories[3] && (
            <Link
              href={`/stories/${secondaryStories[3].slug}`}
              className="lg:col-span-3 group img-hover-zoom"
            >
              <div className="relative aspect-[3/4] lg:h-full min-h-[300px] overflow-hidden">
                <Image
                  src={secondaryStories[3].cover_image_url}
                  alt={secondaryStories[3].title}
                  fill
                  className="object-cover transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="inline-block px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] mb-2 bg-blood text-paper">
                    {secondaryStories[3].category}
                  </span>
                  <h3 className="font-editorial text-xl font-bold italic text-paper leading-tight group-hover:text-blood transition-colors duration-200">
                    {secondaryStories[3].title}
                  </h3>
                </div>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* ─── LATEST DROPS ─── */}
      <section className="border-b border-ink">
        <div className="flex items-center justify-between px-6 md:px-8 py-5 border-b border-ink">
          <div>
            <h2 className="text-xs uppercase tracking-[0.2em] font-medium">Latest Drops</h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-ash hover:text-ink transition-colors duration-200"
          >
            View Shop <ArrowRight size={12} />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-ink">
          {featuredProducts.map((product, i) => (
            <Link
              key={product.id}
              href={`/shop/${product.slug}`}
              className={`group img-hover-zoom ${i > 1 ? 'border-t lg:border-t-0 border-ink' : ''}`}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-smoke">
                <Image
                  src={product.image_urls[0]}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                {product.stock_status === 'sold-out' && (
                  <div className="absolute inset-0 bg-ink/50 flex items-center justify-center">
                    <span className="text-paper text-xs uppercase tracking-[0.2em] font-medium bg-ink px-3 py-1">
                      Sold Out
                    </span>
                  </div>
                )}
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
      </section>

      {/* ─── THE CREATIVERSE ─── */}
      <section className="border-b border-ink">
        <div className="flex items-center justify-between px-6 md:px-8 py-5 border-b border-ink">
          <div>
            <h2 className="text-xs uppercase tracking-[0.2em] font-medium">The Creativerse</h2>
            <p className="text-[10px] text-ash uppercase tracking-[0.15em] mt-0.5">Our Roster</p>
          </div>
          <Link
            href="/creatives"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-ash hover:text-ink transition-colors duration-200"
          >
            Full Roster <ArrowRight size={12} />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-ink">
          {featuredCreatives.map((creative, i) => (
            <Link
              key={creative.id}
              href={`/creatives/${creative.slug}`}
              className={`group img-hover-zoom ${i > 1 ? 'border-t md:border-t-0 border-ink' : ''}`}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-smoke">
                <Image
                  src={creative.main_image_url}
                  alt={creative.name}
                  fill
                  className="object-cover transition-transform duration-700"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="text-paper text-xs uppercase tracking-[0.15em]">View Profile</p>
                </div>
              </div>
              <div className="p-4 border-t border-ink">
                <h3 className="font-editorial text-base font-bold italic leading-tight mb-0.5 group-hover:text-blood transition-colors duration-200">
                  {creative.name}
                </h3>
                <p className="text-[10px] text-ash uppercase tracking-[0.1em]">{creative.discipline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── NEWSLETTER CTA ─── */}
      <section className="bg-ink text-paper px-6 md:px-8 py-20 border-b border-paper/10">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.25em] text-blood mb-4">Join the Culture</p>
          <h2 className="font-editorial text-5xl md:text-7xl font-bold italic leading-none mb-8">
            Discover<br />unlimited<br />access.
          </h2>
          <p className="text-ash text-base leading-relaxed max-w-md mb-10">
            Get the latest stories, creative profiles, exclusive drops, and agency news delivered to your inbox. No spam. Just culture.
          </p>
          <form className="flex flex-col sm:flex-row gap-0 max-w-md">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-5 py-4 text-sm bg-paper/10 border border-paper/20 text-paper placeholder-ash focus:outline-none focus:border-blood"
            />
            <button
              type="submit"
              className="px-6 py-4 text-xs uppercase tracking-[0.15em] font-medium bg-blood text-paper hover:bg-paper hover:text-ink transition-colors duration-200 whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* ─── SECONDARY MARQUEE ─── */}
      <div className="border-b border-ink bg-paper text-ink py-3.5">
        <Marquee
          items={['Model', 'Director', 'Producer', 'Photographer', 'Stylist', 'Writer', 'Athlete', 'Filmmaker']}
          reverse
        />
      </div>

    </div>
  )
}
