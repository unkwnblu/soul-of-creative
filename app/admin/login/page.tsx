'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    router.push('/admin')
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-6">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-12">
          <h1 className="font-editorial text-3xl font-bold italic text-paper">
            Soul of Creatives
          </h1>
          <p className="text-ash text-xs uppercase tracking-[0.2em] mt-2">Admin Panel</p>
        </div>

        {/* Card */}
        <div className="border border-paper/10 p-8">
          <h2 className="text-sm font-medium uppercase tracking-[0.15em] text-paper mb-8">
            Sign In
          </h2>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs uppercase tracking-[0.15em] text-ash mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@soulofcreatives.com"
                className="w-full px-4 py-3 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/50 focus:outline-none focus:border-blood transition-colors duration-200"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.15em] text-ash mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/50 focus:outline-none focus:border-blood transition-colors duration-200"
              />
            </div>

            {error && (
              <div className="px-4 py-3 border border-blood/30 bg-blood/5">
                <p className="text-xs text-blood">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 text-xs uppercase tracking-[0.15em] font-medium bg-blood text-paper hover:bg-paper hover:text-ink disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-ash/50 mt-6">
          © {new Date().getFullYear()} Soul of Creatives
        </p>
      </div>
    </div>
  )
}
