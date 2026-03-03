import Link from 'next/link'
import { Users, BookOpen, ShoppingBag, Inbox, ArrowUpRight, TrendingUp } from 'lucide-react'
import { mockCreatives, mockStories, mockProducts, mockPitches } from '@/lib/mock-data'
import { formatDateShort } from '@/lib/utils'

const stats = [
  {
    label: 'Creatives',
    value: mockCreatives.length,
    icon: Users,
    href: '/admin/creatives',
    change: '+2 this month',
  },
  {
    label: 'Published Stories',
    value: mockStories.filter((s) => s.is_published).length,
    icon: BookOpen,
    href: '/admin/stories',
    change: '+3 this month',
  },
  {
    label: 'Products',
    value: mockProducts.length,
    icon: ShoppingBag,
    href: '/admin/shop',
    change: `${mockProducts.filter((p) => p.stock_status === 'sold-out').length} sold out`,
  },
  {
    label: 'Pitches',
    value: mockPitches.length,
    icon: Inbox,
    href: '/admin/pitches',
    change: 'Unread: 2',
  },
]

export default function AdminDashboardPage() {
  return (
    <div className="text-paper p-6 md:p-8 space-y-8">

      {/* Header */}
      <div className="border-b border-paper/10 pb-6">
        <p className="text-xs uppercase tracking-[0.2em] text-ash mb-1">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
        <h1 className="font-editorial text-4xl font-bold italic text-paper">Dashboard</h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, href, change }) => (
          <Link
            key={label}
            href={href}
            className="group border border-paper/10 p-5 hover:border-blood transition-colors duration-200"
          >
            <div className="flex items-center justify-between mb-4">
              <Icon size={16} strokeWidth={1.5} className="text-ash" />
              <ArrowUpRight size={14} className="text-ash group-hover:text-blood transition-colors duration-200" />
            </div>
            <p className="text-3xl font-bold text-paper mb-1">{value}</p>
            <p className="text-xs uppercase tracking-[0.1em] text-ash mb-2">{label}</p>
            <p className="text-[10px] text-ash/60 flex items-center gap-1">
              <TrendingUp size={10} /> {change}
            </p>
          </Link>
        ))}
      </div>

      {/* Two-column content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Recent pitches */}
        <div className="border border-paper/10">
          <div className="flex items-center justify-between px-5 py-4 border-b border-paper/10">
            <h2 className="text-xs uppercase tracking-[0.15em] font-medium">Recent Pitches</h2>
            <Link href="/admin/pitches" className="text-[10px] uppercase tracking-[0.1em] text-ash hover:text-blood transition-colors duration-200">
              View all
            </Link>
          </div>
          <div className="divide-y divide-paper/5">
            {mockPitches.map((pitch) => (
              <div key={pitch.id} className="px-5 py-4">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <p className="text-sm font-medium text-paper">{pitch.sender_name}</p>
                  <span className={`shrink-0 px-2 py-0.5 text-[9px] uppercase tracking-[0.1em] ${
                    pitch.category === 'talent' ? 'bg-blood/20 text-blood' :
                    pitch.category === 'editorial' ? 'bg-paper/10 text-paper' :
                    'bg-paper/5 text-ash'
                  }`}>
                    {pitch.category}
                  </span>
                </div>
                <p className="text-xs text-ash line-clamp-1 mb-1">{pitch.message}</p>
                <p className="text-[10px] text-ash/50">{formatDateShort(pitch.created_at)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent stories */}
        <div className="border border-paper/10">
          <div className="flex items-center justify-between px-5 py-4 border-b border-paper/10">
            <h2 className="text-xs uppercase tracking-[0.15em] font-medium">Recent Stories</h2>
            <Link href="/admin/stories" className="text-[10px] uppercase tracking-[0.1em] text-ash hover:text-blood transition-colors duration-200">
              View all
            </Link>
          </div>
          <div className="divide-y divide-paper/5">
            {mockStories.slice(0, 4).map((story) => (
              <div key={story.id} className="px-5 py-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-paper truncate mb-0.5">{story.title}</p>
                  <p className="text-[10px] text-ash uppercase tracking-[0.1em]">
                    {story.category} · {formatDateShort(story.created_at)}
                  </p>
                </div>
                <span className={`shrink-0 px-2 py-0.5 text-[9px] uppercase tracking-[0.1em] ${
                  story.is_published ? 'bg-green-500/20 text-green-400' : 'bg-paper/10 text-ash'
                }`}>
                  {story.is_published ? 'Live' : 'Draft'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="border border-paper/10 p-5">
        <h2 className="text-xs uppercase tracking-[0.15em] font-medium mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          {[
            { href: '/admin/creatives?new=1', label: 'Add Creative' },
            { href: '/admin/stories?new=1', label: 'New Story' },
            { href: '/admin/shop?new=1', label: 'Add Product' },
            { href: '/admin/pitches', label: 'Review Pitches' },
          ].map(({ href, label }) => (
            <Link
              key={label}
              href={href}
              className="px-4 py-2.5 text-xs uppercase tracking-[0.12em] font-medium border border-paper/20 text-paper hover:bg-blood hover:border-blood transition-colors duration-200"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
