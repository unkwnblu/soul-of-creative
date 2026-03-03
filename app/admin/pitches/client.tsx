'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Trash2, ExternalLink, ChevronDown, ChevronUp, Filter, Loader2 } from 'lucide-react'
import { deletePitch } from '@/lib/actions/pitches'
import { formatDate } from '@/lib/utils'
import type { Pitch, PitchCategory } from '@/types'

const categoryColors: Record<PitchCategory, string> = {
  talent: 'bg-blood/20 text-blood',
  editorial: 'bg-blue-500/20 text-blue-400',
  general: 'bg-paper/10 text-ash',
}

export function PitchesClient({ pitches }: { pitches: Pitch[] }) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const [expanded, setExpanded] = useState<string | null>(null)
  const [filter, setFilter] = useState<PitchCategory | 'all'>('all')
  const [error, setError] = useState<string | null>(null)

  const filtered =
    filter === 'all' ? pitches : pitches.filter((p) => p.category === filter)

  function handleDelete(id: string) {
    if (!confirm('Archive this pitch? This cannot be undone.')) return
    startTransition(async () => {
      try {
        await deletePitch(id)
        if (expanded === id) setExpanded(null)
        router.refresh()
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to archive pitch')
      }
    })
  }

  return (
    <div className="text-paper p-6 md:p-8">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-paper/10 pb-6 mb-6">
        <div>
          <h1 className="font-editorial text-3xl font-bold italic text-paper">Pitches</h1>
          <p className="text-xs text-ash uppercase tracking-[0.1em] mt-1">
            {pitches.length} submission{pitches.length !== 1 ? 's' : ''} total
          </p>
        </div>

        {/* Category counts */}
        <div className="hidden md:flex items-center gap-5">
          {(['talent', 'editorial', 'general'] as PitchCategory[]).map((cat) => (
            <div key={cat} className="text-right">
              <p className="text-xl font-bold text-paper">
                {pitches.filter((p) => p.category === cat).length}
              </p>
              <p className="text-[10px] text-ash uppercase tracking-[0.1em]">{cat}</p>
            </div>
          ))}
        </div>
      </div>

      {error && (
        <div className="mb-4 px-4 py-3 border border-blood/40 bg-blood/10 text-blood text-xs">
          {error}
        </div>
      )}

      {/* Filter bar */}
      <div className="flex items-center gap-2 mb-6">
        <Filter size={13} className="text-ash" />
        <div className="flex gap-1">
          {(['all', 'talent', 'editorial', 'general'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] font-medium transition-colors duration-150 ${
                filter === cat
                  ? 'bg-blood text-paper'
                  : 'text-ash hover:text-paper hover:bg-paper/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Pitches list */}
      <div className="space-y-2">
        {filtered.map((pitch) => (
          <div
            key={pitch.id}
            className="border border-paper/10 hover:border-paper/20 transition-colors duration-150"
          >
            {/* Row */}
            <div className="flex items-center gap-4 px-5 py-4">
              <button
                onClick={() => setExpanded(expanded === pitch.id ? null : pitch.id)}
                className="flex-1 flex items-center gap-4 text-left min-w-0"
              >
                {/* Avatar */}
                <div className="w-9 h-9 rounded-full bg-blood/20 flex items-center justify-center shrink-0">
                  <span className="text-blood text-xs font-bold uppercase">
                    {pitch.sender_name.charAt(0)}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                    <p className="text-sm font-medium text-paper">{pitch.sender_name}</p>
                    <span className={`px-2 py-0.5 text-[9px] uppercase tracking-[0.1em] ${categoryColors[pitch.category]}`}>
                      {pitch.category}
                    </span>
                  </div>
                  <p className="text-xs text-ash truncate">{pitch.message}</p>
                </div>

                <div className="shrink-0 flex items-center gap-3">
                  <span className="hidden md:block text-[10px] text-ash/60">
                    {formatDate(pitch.created_at)}
                  </span>
                  {expanded === pitch.id
                    ? <ChevronUp size={14} className="text-ash" />
                    : <ChevronDown size={14} className="text-ash" />
                  }
                </div>
              </button>

              {/* Actions */}
              <div className="flex items-center gap-1 shrink-0">
                {pitch.portfolio_url && (
                  <a
                    href={pitch.portfolio_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 text-ash hover:text-paper hover:bg-paper/10 rounded-sm transition-colors duration-150"
                    title="View portfolio"
                  >
                    <ExternalLink size={13} />
                  </a>
                )}
                <button
                  onClick={() => handleDelete(pitch.id)}
                  disabled={isPending}
                  className="p-1.5 text-ash hover:text-blood hover:bg-blood/10 rounded-sm disabled:opacity-50 transition-colors duration-150"
                  title="Archive pitch"
                >
                  {isPending ? <Loader2 size={13} className="animate-spin" /> : <Trash2 size={13} />}
                </button>
              </div>
            </div>

            {/* Expanded content */}
            {expanded === pitch.id && (
              <div className="px-5 pb-5 border-t border-paper/5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                  <div className="md:col-span-2">
                    <p className="text-[10px] uppercase tracking-[0.15em] text-ash mb-2">Message</p>
                    <p className="text-sm text-paper/80 leading-relaxed whitespace-pre-line">
                      {pitch.message}
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.15em] text-ash mb-1">Email</p>
                      <a
                        href={`mailto:${pitch.email}`}
                        className="text-sm text-blood hover:underline break-all"
                      >
                        {pitch.email}
                      </a>
                    </div>
                    {pitch.portfolio_url && (
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.15em] text-ash mb-1">Portfolio</p>
                        <a
                          href={pitch.portfolio_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-blood hover:underline flex items-center gap-1 break-all"
                        >
                          {pitch.portfolio_url.replace('https://', '')}
                          <ExternalLink size={11} className="shrink-0" />
                        </a>
                      </div>
                    )}
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.15em] text-ash mb-1">Received</p>
                      <p className="text-sm text-paper/70">{formatDate(pitch.created_at)}</p>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <a
                        href={`mailto:${pitch.email}?subject=Re: Your Pitch to Soul of Creatives`}
                        className="px-3 py-2 text-[10px] uppercase tracking-[0.12em] font-medium bg-blood text-paper hover:bg-paper hover:text-ink transition-colors duration-200"
                      >
                        Reply
                      </a>
                      <button
                        onClick={() => handleDelete(pitch.id)}
                        disabled={isPending}
                        className="px-3 py-2 text-[10px] uppercase tracking-[0.12em] font-medium border border-paper/20 text-ash hover:border-blood hover:text-blood disabled:opacity-50 transition-colors duration-200"
                      >
                        Archive
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="py-20 text-center border border-paper/10">
            <p className="text-xs text-ash uppercase tracking-[0.15em]">
              {pitches.length === 0
                ? 'No pitches yet — submissions from /pitch will appear here.'
                : `No ${filter !== 'all' ? filter : ''} pitches.`}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
