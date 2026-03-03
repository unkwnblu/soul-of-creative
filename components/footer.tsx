import Link from 'next/link'
import { Instagram, Twitter, Youtube } from 'lucide-react'

const footerLinks = {
  Navigate: [
    { href: '/', label: 'Home' },
    { href: '/stories', label: 'Stories' },
    { href: '/creatives', label: 'Creatives' },
    { href: '/shop', label: 'Shop' },
    { href: '/pitch', label: 'Pitch' },
  ],
  Categories: [
    { href: '/stories?cat=fashion', label: 'Fashion' },
    { href: '/stories?cat=music', label: 'Music' },
    { href: '/stories?cat=film', label: 'Film' },
    { href: '/stories?cat=sports', label: 'Sports' },
    { href: '/stories?cat=culture', label: 'Culture' },
  ],
  Agency: [
    { href: '/pitch', label: 'Work With Us' },
    { href: '/pitch', label: 'Submit a Pitch' },
    { href: '/admin/login', label: 'Admin' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      {/* Top section */}
      <div className="border-b border-paper/10 px-6 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="block font-editorial text-3xl font-bold italic text-paper leading-tight mb-4">
              Soul of<br />Creatives
            </Link>
            <p className="text-ash text-sm leading-relaxed max-w-xs">
              A talent agency and cultural hub at the intersection of fashion, music, film, and sports.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a href="#" aria-label="Instagram" className="text-ash hover:text-paper transition-colors duration-200">
                <Instagram size={18} />
              </a>
              <a href="#" aria-label="Twitter / X" className="text-ash hover:text-paper transition-colors duration-200">
                <Twitter size={18} />
              </a>
              <a href="#" aria-label="YouTube" className="text-ash hover:text-paper transition-colors duration-200">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Nav Columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-xs uppercase tracking-[0.2em] text-ash mb-4 font-medium">
                {heading}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-paper/70 hover:text-paper transition-colors duration-200 link-underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter strip */}
      <div className="border-b border-paper/10 px-6 md:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-paper/60 uppercase tracking-[0.1em]">
            Stay in the culture — join the newsletter
          </p>
          <form className="flex w-full sm:w-auto gap-0">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 sm:w-64 px-4 py-2.5 text-sm bg-paper/10 border border-paper/20 text-paper placeholder-ash focus:outline-none focus:border-blood"
            />
            <button
              type="submit"
              className="px-5 py-2.5 text-xs uppercase tracking-[0.15em] font-medium bg-blood text-paper hover:bg-paper hover:text-ink transition-colors duration-200 whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="px-6 md:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <p className="text-xs text-ash">
          © {new Date().getFullYear()} Soul of Creatives. All rights reserved.
        </p>
        <div className="flex items-center gap-5">
          <a href="#" className="text-xs text-ash hover:text-paper transition-colors duration-200">Privacy</a>
          <a href="#" className="text-xs text-ash hover:text-paper transition-colors duration-200">Terms</a>
        </div>
      </div>
    </footer>
  )
}
