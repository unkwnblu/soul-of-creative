import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Marquee } from '@/components/marquee'
import { mockStories } from '@/lib/mock-data'
import { formatDateShort, readingTime } from '@/lib/utils'
import type { StoryCategory } from '@/types'

export const metadata: Metadata = {
  title: 'Stories',
  description: 'Editorial dispatches from the intersection of fashion, music, film, sport, and culture.',
}

const categories: { label: string; value: StoryCategory | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Fashion', value: 'fashion' },
  { label: 'Music', value: 'music' },
  { label: 'Film', value: 'film' },
  { label: 'Sports', value: 'sports' },
  { label: 'Culture', value: 'culture' },
]

const categoryColors: Record<string, string> = {
  fashion: 'bg-blood text-paper',
  film: 'bg-ink text-paper',
  music: 'bg-paper text-ink border border-ink',
  sports: 'bg-blood text-paper',
  culture: 'bg-ink text-paper',
}

interface Props {
  searchParams: Promise<{ cat?: string }>
}

export default async function StoriesPage({ searchParams }: Props) {
  const { cat } = await searchParams
  const activeCategory = cat as StoryCategory | undefined

  const stories = activeCategory
    ? mockStories.filter((s) => s.category === activeCategory)
    : mockStories

  const [featuredStory, ...restStories] = stories

  return (
    <div className="bg-paper">

      {/* Header */}
      <div className="border-b border-ink px-6 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 items-end gap-6">
          <div className="md:col-span-8">
            <p className="text-xs uppercase tracking-[0.2em] text-ash mb-4">The Culture</p>
            <h1 className="font-editorial text-6xl md:text-8xl font-bold italic leading-none">Stories</h1>
          </div>
          <p className="md:col-span-4 text-sm text-ash leading-relaxed">
            Editorial dispatches from the intersection of fashion, music, film, sport, and culture.
          </p>
        </div>
      </div>

      {/* Category filter */}
      <div className="border-b border-ink overflow-x-auto">
        <div className="flex min-w-max">
          {categories.map((cat) => (
            <Link
              key={cat.value}
              href={cat.value === 'all' ? '/stories' : `/stories?cat=${cat.value}`}
              className={`px-6 py-3.5 text-xs uppercase tracking-[0.15em] font-medium border-r border-ink whitespace-nowrap transition-colors duration-200 ${
                (cat.value === 'all' && !activeCategory) ||
                cat.value === activeCategory
                  ? 'bg-ink text-paper'
                  : 'text-ash hover:text-ink hover:bg-chalk/50'
              }`}
            >
              {cat.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Featured story */}
      {featuredStory && (
        <Link
          href={`/stories/${featuredStory.slug}`}
          className="block border-b border-ink group"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative aspect-[16/9] lg:aspect-auto lg:min-h-[60vh] bg-smoke img-hover-zoom">
              <Image
                src={featuredStory.cover_image_url}
                alt={featuredStory.title}
                fill
                className="object-cover transition-transform duration-700"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-ink">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span className={`px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] ${categoryColors[featuredStory.category]}`}>
                    {featuredStory.category}
                  </span>
                  <span className="text-xs text-ash uppercase tracking-[0.1em]">
                    {formatDateShort(featuredStory.created_at)}
                  </span>
                </div>
                <h2 className="font-editorial text-4xl md:text-5xl font-bold italic leading-tight mb-6 group-hover:text-blood transition-colors duration-200">
                  {featuredStory.title}
                </h2>
                <p className="text-base text-ash leading-relaxed line-clamp-3">
                  {featuredStory.content.split('\n')[0]}
                </p>
              </div>
              <div className="flex items-center gap-4 pt-6 border-t border-ink mt-6">
                <span className="text-xs uppercase tracking-[0.15em] font-medium group-hover:text-blood transition-colors duration-200">
                  Read Story
                </span>
                <span className="text-xs text-ash">{readingTime(featuredStory.content)} min read</span>
              </div>
            </div>
          </div>
        </Link>
      )}

      {/* Marquee */}
      <div className="border-b border-ink bg-ink text-paper py-3">
        <Marquee items={['Fashion', 'Music', 'Film', 'Sports', 'Culture', 'Interviews', 'Features', 'Reviews']} />
      </div>

      {/* Story grid */}
      {restStories.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-ink border-b border-ink">
          {restStories.map((story, i) => (
            <Link
              key={story.id}
              href={`/stories/${story.slug}`}
              className={`group ${i > 0 && i % 3 !== 0 ? 'border-t md:border-t-0 border-ink' : ''}`}
            >
              <div className="relative aspect-video bg-smoke img-hover-zoom">
                <Image
                  src={story.cover_image_url}
                  alt={story.title}
                  fill
                  className="object-cover transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-6 border-t border-ink">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] ${categoryColors[story.category]}`}>
                    {story.category}
                  </span>
                  <span className="text-[10px] text-ash uppercase tracking-[0.1em]">
                    {formatDateShort(story.created_at)}
                  </span>
                </div>
                <h3 className="font-editorial text-xl font-bold italic leading-tight group-hover:text-blood transition-colors duration-200 mb-2">
                  {story.title}
                </h3>
                <p className="text-xs text-ash uppercase tracking-[0.1em]">
                  {readingTime(story.content)} min read
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {stories.length === 0 && (
        <div className="px-6 md:px-8 py-24 text-center">
          <p className="text-ash text-sm uppercase tracking-[0.15em]">No stories in this category yet.</p>
        </div>
      )}
    </div>
  )
}
