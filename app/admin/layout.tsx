'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import {
  LayoutDashboard,
  Users,
  BookOpen,
  ShoppingBag,
  Inbox,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react'

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/creatives', label: 'Creatives', icon: Users },
  { href: '/admin/stories', label: 'Stories', icon: BookOpen },
  { href: '/admin/shop', label: 'Shop', icon: ShoppingBag },
  { href: '/admin/pitches', label: 'Pitches', icon: Inbox },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Don't render admin shell on login page
  if (pathname === '/admin/login') return <>{children}</>

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/admin/login')
  }

  const Sidebar = () => (
    <aside className="flex flex-col w-64 shrink-0 bg-ink text-paper min-h-screen border-r border-paper/10">
      {/* Brand */}
      <div className="px-6 py-5 border-b border-paper/10">
        <Link href="/admin" className="block">
          <p className="font-editorial text-base font-bold italic text-paper leading-tight">
            Soul of Creatives
          </p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-ash mt-0.5">Admin</p>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map(({ href, label, icon: Icon, exact }) => {
          const isActive = exact ? pathname === href : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 text-xs uppercase tracking-[0.12em] font-medium rounded-sm transition-colors duration-150 ${
                isActive
                  ? 'bg-blood text-paper'
                  : 'text-ash hover:text-paper hover:bg-paper/5'
              }`}
            >
              <Icon size={15} strokeWidth={1.8} />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-paper/10 space-y-0.5">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-3 py-2.5 text-xs uppercase tracking-[0.12em] text-ash hover:text-paper hover:bg-paper/5 rounded-sm transition-colors duration-150"
        >
          <ExternalLink size={15} strokeWidth={1.8} />
          View Site
        </Link>
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-xs uppercase tracking-[0.12em] text-ash hover:text-blood hover:bg-blood/5 rounded-sm transition-colors duration-150"
        >
          <LogOut size={15} strokeWidth={1.8} />
          Sign Out
        </button>
      </div>
    </aside>
  )

  return (
    <div className="min-h-screen flex bg-[#0f0f0f]">
      {/* Desktop sidebar */}
      <div className="hidden md:flex">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div className="flex-1">
            <Sidebar />
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="absolute top-4 right-4 text-paper"
          >
            <X size={20} />
          </button>
          <div
            className="absolute inset-0 bg-ink/60 -z-10"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile topbar */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 bg-ink border-b border-paper/10">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-paper"
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>
          <p className="font-editorial text-sm font-bold italic text-paper">Admin</p>
          <div className="w-5" />
        </div>

        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  )
}
