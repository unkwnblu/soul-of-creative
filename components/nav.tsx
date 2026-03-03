'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '/stories', label: 'Stories' },
  { href: '/creatives', label: 'Creatives' },
  { href: '/shop', label: 'Shop' },
  { href: '/pitch', label: 'Pitch' },
]

export function Nav() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-paper/95 backdrop-blur-sm border-b border-ink/10'
            : 'bg-paper border-b border-ink'
        }`}
      >
        <nav className="flex items-center justify-between px-6 md:px-8 h-14">
          {/* Logo */}
          <Link
            href="/"
            className="font-editorial text-base font-bold tracking-tight uppercase leading-none"
          >
            Soul<br />
            <span className="text-blood">of Creatives</span>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-xs uppercase tracking-[0.15em] font-medium transition-colors duration-200 link-underline ${
                    pathname.startsWith(link.href)
                      ? 'text-blood'
                      : 'text-ink hover:text-blood'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <Link
              href="/pitch"
              className="hidden md:inline-flex items-center px-4 py-2 text-xs uppercase tracking-[0.15em] font-medium bg-ink text-paper hover:bg-blood transition-colors duration-200"
            >
              Submit Pitch
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex items-center justify-center w-8 h-8"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-paper flex flex-col transition-transform duration-500 ease-in-out ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 h-14 border-b border-ink">
          <Link href="/" className="font-editorial text-base font-bold tracking-tight uppercase leading-none">
            Soul<br /><span className="text-blood">of Creatives</span>
          </Link>
          <button onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 flex flex-col justify-center px-8">
          <ul className="space-y-8">
            {navLinks.map((link, i) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block font-editorial text-5xl font-bold italic text-ink hover:text-blood transition-colors duration-200"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="px-8 py-8 border-t border-ink/20">
          <Link
            href="/pitch"
            className="inline-flex items-center px-6 py-3 text-sm uppercase tracking-[0.15em] font-medium bg-ink text-paper"
          >
            Submit a Pitch
          </Link>
        </div>
      </div>
    </>
  )
}
