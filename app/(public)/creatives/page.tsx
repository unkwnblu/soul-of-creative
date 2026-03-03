import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Marquee } from '@/components/marquee'
import { mockCreatives } from '@/lib/mock-data'

export const metadata: Metadata = {
  title: 'Creatives',
  description: 'The Soul of Creatives roster — the next generation of models, directors, photographers, stylists, musicians, writers, and athletes.',
}

export default function CreativesPage() {
  return (
    <div className="bg-paper">

      {/* Page header */}
      <div className="border-b border-ink px-6 md:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          <div className="md:col-span-8">
            <p className="text-xs uppercase tracking-[0.2em] text-ash mb-4">The Roster</p>
            <h1 className="font-editorial text-6xl md:text-8xl font-bold italic leading-none">
              The<br />Creativerse
            </h1>
          </div>
          <div className="md:col-span-4">
            <p className="text-sm text-ash leading-relaxed">
              A curated roster of boundary-pushing talent across fashion, film, music, sport, and visual art. These are the people shaping culture right now.
            </p>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="border-b border-ink bg-ink text-paper py-3">
        <Marquee items={['Model', 'Director', 'Photographer', 'Stylist', 'Producer', 'Athlete', 'Writer', 'Filmmaker']} />
      </div>

      {/* Roster Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 border-b border-ink divide-x divide-y divide-ink">
        {mockCreatives.map((creative, i) => (
          <Link
            key={creative.id}
            href={`/creatives/${creative.slug}`}
            className="group img-hover-zoom"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-smoke">
              <Image
                src={creative.main_image_url}
                alt={creative.name}
                fill
                className="object-cover transition-transform duration-700"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/40 transition-colors duration-400" />

              {/* Index number */}
              <div className="absolute top-4 left-4">
                <span className="text-xs uppercase tracking-[0.15em] text-paper/70">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Hover CTA */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-paper bg-blood px-3 py-1">
                  View Profile
                </span>
              </div>
            </div>

            {/* Info */}
            <div className="p-4">
              <h2 className="font-editorial text-base font-bold italic leading-tight mb-0.5 group-hover:text-blood transition-colors duration-200">
                {creative.name}
              </h2>
              <p className="text-[10px] text-ash uppercase tracking-[0.1em]">
                {creative.discipline}
              </p>
            </div>
          </Link>
        ))}

        {/* CTA tile */}
        <Link
          href="/pitch"
          className="group flex flex-col items-center justify-center aspect-[3/4] p-8 text-center bg-ink text-paper hover:bg-blood transition-colors duration-300"
        >
          <div className="font-editorial text-4xl font-bold italic leading-tight mb-4">
            Join<br />the<br />Roster
          </div>
          <p className="text-xs uppercase tracking-[0.15em] text-paper/60 group-hover:text-paper/80 transition-colors duration-200">
            Submit your pitch
          </p>
        </Link>
      </div>
    </div>
  )
}
