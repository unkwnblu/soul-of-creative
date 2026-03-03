import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { mockStories } from '@/lib/mock-data'
import { formatDate, readingTime } from '@/lib/utils'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const story = mockStories.find((s) => s.slug === slug)
  if (!story) return {}
  return {
    title: story.title,
    description: story.content.slice(0, 160),
  }
}

const categoryColors: Record<string, string> = {
  fashion: 'bg-blood text-paper',
  film: 'bg-ink text-paper',
  music: 'bg-paper text-ink border border-ink',
  sports: 'bg-blood text-paper',
  culture: 'bg-ink text-paper',
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params
  const story = mockStories.find((s) => s.slug === slug)
  if (!story) notFound()

  const related = mockStories
    .filter((s) => s.id !== story.id && s.category === story.category)
    .slice(0, 3)

  const paragraphs = story.content.split('\n').filter(Boolean)

  return (
    <article className="bg-paper">

      {/* Back nav */}
      <div className="border-b border-ink px-6 md:px-8 py-4 flex items-center justify-between">
        <Link
          href="/stories"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-ash hover:text-ink transition-colors duration-200"
        >
          <ArrowLeft size={12} /> All Stories
        </Link>
        <span className="text-xs text-ash uppercase tracking-[0.1em]">
          {readingTime(story.content)} min read
        </span>
      </div>

      {/* Hero image */}
      <div className="relative aspect-[21/9] bg-smoke">
        <Image
          src={story.cover_image_url}
          alt={story.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>

      {/* Article header */}
      <div className="border-b border-ink px-6 md:px-8 py-10 md:py-16">
        <div className="max-w-3xl">
          <div className="flex items-center gap-4 mb-6">
            <span className={`px-3 py-1 text-[10px] uppercase tracking-[0.15em] ${categoryColors[story.category]}`}>
              {story.category}
            </span>
            <span className="text-xs text-ash uppercase tracking-[0.1em]">
              {formatDate(story.created_at)}
            </span>
          </div>

          <h1 className="font-editorial text-5xl md:text-7xl font-bold italic leading-none mb-8">
            {story.title}
          </h1>

          <div className="flex items-center gap-6 pt-6 border-t border-ink/20">
            <div className="h-px flex-1 bg-ink/10" />
            <span className="text-xs text-ash uppercase tracking-[0.15em]">
              Soul of Creatives
            </span>
            <div className="h-px flex-1 bg-ink/10" />
          </div>
        </div>
      </div>

      {/* Article body */}
      <div className="px-6 md:px-8 py-12 md:py-16">
        <div className="max-w-2xl">
          {paragraphs.map((para, i) => (
            <p
              key={i}
              className={`leading-relaxed mb-6 ${
                i === 0
                  ? 'text-xl text-ink font-medium'
                  : 'text-base text-ink/80'
              }`}
            >
              {para}
            </p>
          ))}
        </div>
      </div>

      {/* Article footer */}
      <div className="border-t border-ink px-6 md:px-8 py-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.15em] text-ash mb-1">Published by</p>
            <p className="font-editorial text-lg font-bold italic">Soul of Creatives</p>
          </div>
          <Link
            href="/stories"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] px-5 py-3 border border-ink hover:bg-ink hover:text-paper transition-colors duration-200"
          >
            <ArrowLeft size={12} /> More Stories
          </Link>
        </div>
      </div>

      {/* Related stories */}
      {related.length > 0 && (
        <section className="border-t border-ink">
          <div className="px-6 md:px-8 py-5 border-b border-ink">
            <h2 className="text-xs uppercase tracking-[0.2em] font-medium">Related Stories</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-ink border-b border-ink">
            {related.map((s) => (
              <Link key={s.id} href={`/stories/${s.slug}`} className="group">
                <div className="relative aspect-video bg-smoke img-hover-zoom">
                  <Image
                    src={s.cover_image_url}
                    alt={s.title}
                    fill
                    className="object-cover transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6 border-t border-ink">
                  <h3 className="font-editorial text-lg font-bold italic leading-tight group-hover:text-blood transition-colors duration-200">
                    {s.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
