import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Mail, ExternalLink } from 'lucide-react'
import { mockCreatives } from '@/lib/mock-data'
import { formatDateShort } from '@/lib/utils'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const creative = mockCreatives.find((c) => c.slug === slug)
  if (!creative) return {}
  return {
    title: creative.name,
    description: `${creative.name} — ${creative.discipline}. ${creative.bio.slice(0, 140)}`,
  }
}

export default async function CreativeProfilePage({ params }: Props) {
  const { slug } = await params
  const creative = mockCreatives.find((c) => c.slug === slug)
  if (!creative) notFound()

  const related = mockCreatives.filter((c) => c.id !== creative.id).slice(0, 3)

  return (
    <div className="bg-paper">

      {/* Back nav */}
      <div className="border-b border-ink px-6 md:px-8 py-4">
        <Link
          href="/creatives"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-ash hover:text-ink transition-colors duration-200"
        >
          <ArrowLeft size={12} /> All Creatives
        </Link>
      </div>

      {/* Profile hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-ink">

        {/* Image */}
        <div className="lg:col-span-5 relative aspect-[3/4] lg:aspect-auto lg:min-h-[80vh] bg-smoke img-hover-zoom">
          <Image
            src={creative.main_image_url}
            alt={creative.name}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 41vw"
          />
        </div>

        {/* Info */}
        <div className="lg:col-span-7 flex flex-col justify-between p-8 md:p-12 border-t lg:border-t-0 lg:border-l border-ink">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-ash mb-2">
              Soul of Creatives · {formatDateShort(creative.created_at)}
            </p>

            <h1 className="font-editorial text-5xl md:text-7xl font-bold italic leading-none mb-6">
              {creative.name}
            </h1>

            <div className="inline-block px-3 py-1.5 border border-ink text-xs uppercase tracking-[0.15em] mb-8">
              {creative.discipline}
            </div>

            <div className="max-w-2xl">
              {creative.bio.split('\n').map((para, i) => (
                <p key={i} className="text-base leading-relaxed text-ink/80 mb-4">
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 pt-8 border-t border-ink mt-8">
            <a
              href={`mailto:bookings@soulofcreatives.com?subject=Booking Inquiry: ${creative.name}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-ink text-paper text-xs uppercase tracking-[0.15em] hover:bg-blood transition-colors duration-200"
            >
              <Mail size={14} />
              Book / Contact
            </a>
            <Link
              href="/pitch"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-ink text-xs uppercase tracking-[0.15em] hover:bg-ink hover:text-paper transition-colors duration-200"
            >
              <ExternalLink size={14} />
              Send a Pitch
            </Link>
          </div>
        </div>
      </div>

      {/* Gallery */}
      {creative.gallery_urls.length > 0 && (
        <section className="border-b border-ink">
          <div className="px-6 md:px-8 py-5 border-b border-ink">
            <h2 className="text-xs uppercase tracking-[0.2em] font-medium">Gallery</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 divide-x divide-y divide-ink">
            {creative.gallery_urls.map((url, i) => (
              <div key={i} className="relative aspect-square bg-smoke img-hover-zoom">
                <Image
                  src={url}
                  alt={`${creative.name} gallery image ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Creatives */}
      <section>
        <div className="flex items-center justify-between px-6 md:px-8 py-5 border-b border-ink">
          <h2 className="text-xs uppercase tracking-[0.2em] font-medium">More from the Roster</h2>
          <Link href="/creatives" className="text-xs uppercase tracking-[0.15em] text-ash hover:text-ink transition-colors duration-200">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 divide-x divide-ink border-b border-ink">
          {related.map((c) => (
            <Link key={c.id} href={`/creatives/${c.slug}`} className="group img-hover-zoom">
              <div className="relative aspect-[3/4] bg-smoke overflow-hidden">
                <Image
                  src={c.main_image_url}
                  alt={c.name}
                  fill
                  className="object-cover transition-transform duration-700"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
              </div>
              <div className="p-5 border-t border-ink">
                <h3 className="font-editorial text-lg font-bold italic group-hover:text-blood transition-colors duration-200 mb-0.5">
                  {c.name}
                </h3>
                <p className="text-[10px] text-ash uppercase tracking-[0.1em]">{c.discipline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
