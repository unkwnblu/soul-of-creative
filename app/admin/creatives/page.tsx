'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Plus, Pencil, Trash2, Search, X, Upload } from 'lucide-react'
import { mockCreatives } from '@/lib/mock-data'
import type { Creative } from '@/types'

export default function AdminCreativesPage() {
  const [creatives, setCreatives] = useState<Creative[]>(mockCreatives)
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Creative | null>(null)
  const [form, setForm] = useState({ name: '', discipline: '', bio: '', slug: '' })

  const filtered = creatives.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.discipline.toLowerCase().includes(search.toLowerCase())
  )

  function openNew() {
    setEditing(null)
    setForm({ name: '', discipline: '', bio: '', slug: '' })
    setShowForm(true)
  }

  function openEdit(creative: Creative) {
    setEditing(creative)
    setForm({ name: creative.name, discipline: creative.discipline, bio: creative.bio, slug: creative.slug })
    setShowForm(true)
  }

  function handleDelete(id: string) {
    if (!confirm('Delete this creative from the roster?')) return
    setCreatives((prev) => prev.filter((c) => c.id !== id))
  }

  function handleSave() {
    if (!form.name || !form.discipline) return
    if (editing) {
      setCreatives((prev) =>
        prev.map((c) => (c.id === editing.id ? { ...c, ...form } : c))
      )
    } else {
      const newCreative: Creative = {
        id: Date.now().toString(),
        created_at: new Date().toISOString(),
        main_image_url: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400',
        gallery_urls: [],
        ...form,
      }
      setCreatives((prev) => [newCreative, ...prev])
    }
    setShowForm(false)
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
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.12em] font-medium bg-blood text-paper hover:bg-paper hover:text-ink transition-colors duration-200"
        >
          <Plus size={14} /> Add Creative
        </button>
      </div>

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
                      <Image
                        src={creative.main_image_url}
                        alt={creative.name}
                        fill
                        className="object-cover"
                        sizes="36px"
                      />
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
                        className="p-1.5 text-ash hover:text-paper hover:bg-paper/10 rounded-sm transition-colors duration-150"
                        title="Edit"
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        onClick={() => handleDelete(creative.id)}
                        className="p-1.5 text-ash hover:text-blood hover:bg-blood/10 rounded-sm transition-colors duration-150"
                        title="Delete"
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
            <p className="text-xs text-ash uppercase tracking-[0.15em]">No creatives found</p>
          </div>
        )}
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-[#0f0f0f] border border-paper/10">

            <div className="flex items-center justify-between px-6 py-4 border-b border-paper/10">
              <h2 className="text-sm font-medium uppercase tracking-[0.12em] text-paper">
                {editing ? 'Edit Creative' : 'Add Creative'}
              </h2>
              <button onClick={() => setShowForm(false)} className="text-ash hover:text-paper transition-colors duration-150">
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* Image upload placeholder */}
              <div className="border-2 border-dashed border-paper/10 p-8 text-center hover:border-paper/20 transition-colors duration-200 cursor-pointer">
                <Upload size={20} className="mx-auto text-ash mb-2" />
                <p className="text-xs text-ash uppercase tracking-[0.1em]">Upload main image</p>
                <p className="text-[10px] text-ash/50 mt-1">Connects to Supabase Storage</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">Name *</label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/40 focus:outline-none focus:border-blood transition-colors duration-200"
                    placeholder="Full name"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">Slug *</label>
                  <input
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                    className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/40 focus:outline-none focus:border-blood transition-colors duration-200"
                    placeholder="first-last"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">Discipline *</label>
                <input
                  value={form.discipline}
                  onChange={(e) => setForm({ ...form, discipline: e.target.value })}
                  className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/40 focus:outline-none focus:border-blood transition-colors duration-200"
                  placeholder="e.g. Model & Creative Director"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">Bio</label>
                <textarea
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  rows={4}
                  className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/40 focus:outline-none focus:border-blood resize-none transition-colors duration-200"
                  placeholder="Creative's biography…"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-paper/10">
              <button
                onClick={() => setShowForm(false)}
                className="px-4 py-2.5 text-xs uppercase tracking-[0.12em] text-ash hover:text-paper transition-colors duration-150"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-5 py-2.5 text-xs uppercase tracking-[0.12em] font-medium bg-blood text-paper hover:bg-paper hover:text-ink transition-colors duration-200"
              >
                {editing ? 'Save Changes' : 'Add to Roster'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
