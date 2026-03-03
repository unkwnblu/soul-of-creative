'use client'

import Image from 'next/image'
import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Pencil, Trash2, Search, X, Upload, Loader2 } from 'lucide-react'
import { createCreative, updateCreative, deleteCreative } from '@/lib/actions/creatives'
import type { Creative } from '@/types'

type FormState = {
  name: string
  slug: string
  discipline: string
  bio: string
  main_image_url: string
}

const emptyForm: FormState = {
  name: '',
  slug: '',
  discipline: '',
  bio: '',
  main_image_url: '',
}

export function CreativesClient({ creatives }: { creatives: Creative[] }) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Creative | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [error, setError] = useState<string | null>(null)

  const filtered = creatives.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.discipline.toLowerCase().includes(search.toLowerCase())
  )

  function openNew() {
    setEditing(null)
    setForm(emptyForm)
    setError(null)
    setShowForm(true)
  }

  function openEdit(creative: Creative) {
    setEditing(creative)
    setForm({
      name: creative.name,
      slug: creative.slug,
      discipline: creative.discipline,
      bio: creative.bio,
      main_image_url: creative.main_image_url,
    })
    setError(null)
    setShowForm(true)
  }

  function handleDelete(id: string) {
    if (!confirm('Remove this creative from the roster?')) return
    startTransition(async () => {
      try {
        await deleteCreative(id)
        router.refresh()
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to delete creative')
      }
    })
  }

  function handleSave() {
    if (!form.name.trim() || !form.slug.trim() || !form.discipline.trim()) {
      setError('Name, slug, and discipline are required.')
      return
    }
    setError(null)

    startTransition(async () => {
      try {
        if (editing) {
          await updateCreative(editing.id, form)
        } else {
          await createCreative({ ...form, gallery_urls: [] })
        }
        router.refresh()
        setShowForm(false)
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to save creative')
      }
    })
  }

  return (
    <div className="text-paper p-6 md:p-8">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-paper/10 pb-6 mb-6">
        <div>
          <h1 className="font-editorial text-3xl font-bold italic text-paper">Creatives</h1>
          <p className="text-xs text-ash uppercase tracking-[0.1em] mt-1">
            {creatives.length} on the roster
          </p>
        </div>
        <button
          onClick={openNew}
          disabled={isPending}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.12em] font-medium bg-blood text-paper hover:bg-paper hover:text-ink disabled:opacity-50 transition-colors duration-200"
        >
          <Plus size={14} /> Add Creative
        </button>
      </div>

      {error && !showForm && (
        <div className="mb-4 px-4 py-3 border border-blood/40 bg-blood/10 text-blood text-xs">
          {error}
        </div>
      )}

      {/* Search */}
      <div className="relative mb-6">
        <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-ash" />
        <input
          type="search"
          placeholder="Search by name or discipline…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-sm pl-10 pr-4 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/50 focus:outline-none focus:border-blood transition-colors duration-200"
        />
      </div>

      {/* Table */}
      <div className="border border-paper/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-paper/10 bg-paper/5">
                <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-ash font-medium w-12"></th>
                <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-ash font-medium">Name</th>
                <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-ash font-medium hidden md:table-cell">Discipline</th>
                <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-ash font-medium hidden lg:table-cell">Slug</th>
                <th className="px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-ash font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-paper/5">
              {filtered.map((creative) => (
                <tr key={creative.id} className="hover:bg-paper/5 transition-colors duration-150">
                  <td className="px-4 py-3">
                    <div className="relative w-9 h-9 rounded-sm overflow-hidden bg-paper/10">
                      {creative.main_image_url ? (
                        <Image
                          src={creative.main_image_url}
                          alt={creative.name}
                          fill
                          className="object-cover"
                          sizes="36px"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-ash text-xs font-bold uppercase">
                          {creative.name.charAt(0)}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-paper">{creative.name}</p>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <p className="text-xs text-ash">{creative.discipline}</p>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <code className="text-[11px] text-ash/70 bg-paper/5 px-2 py-0.5">
                      {creative.slug}
                    </code>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEdit(creative)}
                        disabled={isPending}
                        className="p-1.5 text-ash hover:text-paper hover:bg-paper/10 rounded-sm disabled:opacity-50 transition-colors duration-150"
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        onClick={() => handleDelete(creative.id)}
                        disabled={isPending}
                        className="p-1.5 text-ash hover:text-blood hover:bg-blood/10 rounded-sm disabled:opacity-50 transition-colors duration-150"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-xs text-ash uppercase tracking-[0.15em]">
              {creatives.length === 0 ? 'No creatives yet — add your first.' : 'No creatives match your search.'}
            </p>
          </div>
        )}
      </div>

      {isPending && !showForm && (
        <div className="fixed bottom-6 right-6 flex items-center gap-2 px-4 py-2.5 bg-ink border border-paper/20 text-paper text-xs">
          <Loader2 size={13} className="animate-spin" /> Saving…
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-[#0f0f0f] border border-paper/10 max-h-[90vh] flex flex-col">

            <div className="flex items-center justify-between px-6 py-4 border-b border-paper/10 shrink-0">
              <h2 className="text-sm font-medium uppercase tracking-[0.12em] text-paper">
                {editing ? 'Edit Creative' : 'Add Creative'}
              </h2>
              <button
                onClick={() => setShowForm(false)}
                disabled={isPending}
                className="text-ash hover:text-paper disabled:opacity-50 transition-colors duration-150"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto">
              {error && (
                <div className="px-4 py-3 border border-blood/40 bg-blood/10 text-blood text-xs">
                  {error}
                </div>
              )}

              {/* Image upload */}
              <div>
                <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">Main Image URL</label>
                <input
                  value={form.main_image_url}
                  onChange={(e) => setForm((f) => ({ ...f, main_image_url: e.target.value }))}
                  className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/40 focus:outline-none focus:border-blood transition-colors duration-200"
                  placeholder="https://… (Supabase Storage URL)"
                />
                <p className="text-[10px] text-ash/50 mt-1">
                  Upload via Supabase Storage → copy the public URL here
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">
                    Name <span className="text-blood">*</span>
                  </label>
                  <input
                    value={form.name}
                    onChange={(e) => {
                      const name = e.target.value
                      setForm((f) => ({
                        ...f,
                        name,
                        slug: editing
                          ? f.slug
                          : name.toLowerCase().replace(/[^\w\s]/g, '').replace(/\s+/g, '-'),
                      }))
                    }}
                    className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/40 focus:outline-none focus:border-blood transition-colors duration-200"
                    placeholder="Full name"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">
                    Slug <span className="text-blood">*</span>
                  </label>
                  <input
                    value={form.slug}
                    onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') }))}
                    className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/40 focus:outline-none focus:border-blood transition-colors duration-200"
                    placeholder="first-last"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">
                  Discipline <span className="text-blood">*</span>
                </label>
                <input
                  value={form.discipline}
                  onChange={(e) => setForm((f) => ({ ...f, discipline: e.target.value }))}
                  className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/40 focus:outline-none focus:border-blood transition-colors duration-200"
                  placeholder="e.g. Model & Creative Director"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">Bio</label>
                <textarea
                  value={form.bio}
                  onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
                  rows={4}
                  className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/40 focus:outline-none focus:border-blood resize-none transition-colors duration-200"
                  placeholder="Creative's biography…"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-paper/10 shrink-0">
              <button
                onClick={() => setShowForm(false)}
                disabled={isPending}
                className="px-4 py-2.5 text-xs uppercase tracking-[0.12em] text-ash hover:text-paper disabled:opacity-50 transition-colors duration-150"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={isPending}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-[0.12em] font-medium bg-blood text-paper hover:bg-paper hover:text-ink disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200"
              >
                {isPending && <Loader2 size={12} className="animate-spin" />}
                {isPending ? 'Saving…' : editing ? 'Save Changes' : 'Add to Roster'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
