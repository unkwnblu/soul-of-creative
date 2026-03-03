'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Pencil, Trash2, Search, X, Eye, EyeOff, Loader2 } from 'lucide-react'
import {
  createStory,
  updateStory,
  deleteStory,
  toggleStoryPublish,
} from '@/lib/actions/stories'
import { formatDateShort } from '@/lib/utils'
import type { Story, StoryCategory } from '@/types'

const categories: StoryCategory[] = ['fashion', 'film', 'music', 'sports', 'culture']

const categoryColors: Record<StoryCategory, string> = {
  fashion: 'bg-blood/20 text-blood',
  film: 'bg-paper/10 text-paper',
  music: 'bg-yellow-500/20 text-yellow-400',
  sports: 'bg-blood/20 text-blood',
  culture: 'bg-blue-500/20 text-blue-400',
}

type FormState = {
  title: string
  slug: string
  category: StoryCategory
  content: string
  cover_image_url: string
  is_published: boolean
}

const emptyForm: FormState = {
  title: '',
  slug: '',
  category: 'culture',
  content: '',
  cover_image_url: '',
  is_published: false,
}

export function StoriesClient({ stories }: { stories: Story[] }) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Story | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [error, setError] = useState<string | null>(null)

  const filtered = stories.filter((s) =>
    s.title.toLowerCase().includes(search.toLowerCase())
  )

  function openNew() {
    setEditing(null)
    setForm(emptyForm)
    setError(null)
    setShowForm(true)
  }

  function openEdit(story: Story) {
    setEditing(story)
    setForm({
      title: story.title,
      slug: story.slug,
      category: story.category,
      content: story.content,
      cover_image_url: story.cover_image_url,
      is_published: story.is_published,
    })
    setError(null)
    setShowForm(true)
  }

  function handleDelete(id: string) {
    if (!confirm('Delete this story? This cannot be undone.')) return
    startTransition(async () => {
      try {
        await deleteStory(id)
        router.refresh()
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to delete story')
      }
    })
  }

  function handleTogglePublish(story: Story) {
    startTransition(async () => {
      try {
        await toggleStoryPublish(story.id, story.is_published)
        router.refresh()
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to update story')
      }
    })
  }

  function handleSave() {
    if (!form.title.trim() || !form.slug.trim()) {
      setError('Title and slug are required.')
      return
    }
    setError(null)

    startTransition(async () => {
      try {
        if (editing) {
          await updateStory(editing.id, form)
        } else {
          await createStory(form)
        }
        router.refresh()
        setShowForm(false)
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to save story')
      }
    })
  }

  return (
    <div className="text-paper p-6 md:p-8">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-paper/10 pb-6 mb-6">
        <div>
          <h1 className="font-editorial text-3xl font-bold italic text-paper">Stories</h1>
          <p className="text-xs text-ash uppercase tracking-[0.1em] mt-1">
            {stories.filter((s) => s.is_published).length} published ·{' '}
            {stories.filter((s) => !s.is_published).length} drafts
          </p>
        </div>
        <button
          onClick={openNew}
          disabled={isPending}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.12em] font-medium bg-blood text-paper hover:bg-paper hover:text-ink disabled:opacity-50 transition-colors duration-200"
        >
          <Plus size={14} /> New Story
        </button>
      </div>

      {/* Global error */}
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
          placeholder="Search stories…"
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
                <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-ash font-medium">Title</th>
                <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-ash font-medium hidden md:table-cell">Category</th>
                <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-ash font-medium hidden lg:table-cell">Date</th>
                <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-ash font-medium">Status</th>
                <th className="px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-ash font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-paper/5">
              {filtered.map((story) => (
                <tr key={story.id} className="hover:bg-paper/5 transition-colors duration-150">
                  <td className="px-4 py-3">
                    <p className="font-medium text-paper text-sm leading-tight line-clamp-1">{story.title}</p>
                    <code className="text-[10px] text-ash/50">{story.slug}</code>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className={`px-2 py-0.5 text-[9px] uppercase tracking-[0.1em] ${categoryColors[story.category]}`}>
                      {story.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <p className="text-xs text-ash">{formatDateShort(story.created_at)}</p>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleTogglePublish(story)}
                      disabled={isPending}
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[9px] uppercase tracking-[0.1em] disabled:opacity-50 transition-colors duration-150 ${
                        story.is_published
                          ? 'bg-green-500/20 text-green-400 hover:bg-red-500/20 hover:text-red-400'
                          : 'bg-paper/10 text-ash hover:bg-green-500/20 hover:text-green-400'
                      }`}
                    >
                      {story.is_published ? <Eye size={10} /> : <EyeOff size={10} />}
                      {story.is_published ? 'Live' : 'Draft'}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEdit(story)}
                        disabled={isPending}
                        className="p-1.5 text-ash hover:text-paper hover:bg-paper/10 rounded-sm disabled:opacity-50 transition-colors duration-150"
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        onClick={() => handleDelete(story.id)}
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
              {stories.length === 0 ? 'No stories yet — create your first one.' : 'No stories match your search.'}
            </p>
          </div>
        )}
      </div>

      {/* Pending overlay indicator */}
      {isPending && !showForm && (
        <div className="fixed bottom-6 right-6 flex items-center gap-2 px-4 py-2.5 bg-ink border border-paper/20 text-paper text-xs">
          <Loader2 size={13} className="animate-spin" /> Saving…
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/80 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-[#0f0f0f] border border-paper/10 max-h-[90vh] flex flex-col">

            <div className="flex items-center justify-between px-6 py-4 border-b border-paper/10 shrink-0">
              <h2 className="text-sm font-medium uppercase tracking-[0.12em] text-paper">
                {editing ? 'Edit Story' : 'New Story'}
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

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">
                    Title <span className="text-blood">*</span>
                  </label>
                  <input
                    value={form.title}
                    onChange={(e) => {
                      const title = e.target.value
                      setForm((f) => ({
                        ...f,
                        title,
                        slug: editing
                          ? f.slug
                          : title.toLowerCase().replace(/[^\w\s]/g, '').replace(/\s+/g, '-'),
                      }))
                    }}
                    className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/40 focus:outline-none focus:border-blood transition-colors duration-200"
                    placeholder="Story headline"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">
                    Slug <span className="text-blood">*</span>
                  </label>
                  <input
                    value={form.slug}
                    onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                    className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/40 focus:outline-none focus:border-blood transition-colors duration-200"
                    placeholder="story-slug"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as StoryCategory }))}
                    className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper focus:outline-none focus:border-blood transition-colors duration-200"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat} className="bg-[#0f0f0f]">
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">Cover Image URL</label>
                  <input
                    value={form.cover_image_url}
                    onChange={(e) => setForm((f) => ({ ...f, cover_image_url: e.target.value }))}
                    className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/40 focus:outline-none focus:border-blood transition-colors duration-200"
                    placeholder="https://…"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">Content (Markdown)</label>
                <textarea
                  value={form.content}
                  onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
                  rows={10}
                  className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/40 focus:outline-none focus:border-blood resize-y font-mono transition-colors duration-200"
                  placeholder="Write your story in markdown…"
                />
              </div>

              {/* Publish toggle */}
              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, is_published: !f.is_published }))}
                  className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${
                    form.is_published ? 'bg-green-500' : 'bg-paper/20'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-paper transition-transform duration-200 ${
                      form.is_published ? 'translate-x-5' : ''
                    }`}
                  />
                </button>
                <span className="text-xs text-ash uppercase tracking-[0.1em]">
                  {form.is_published ? 'Publish immediately' : 'Save as draft'}
                </span>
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
                {isPending ? 'Saving…' : editing ? 'Save Changes' : 'Create Story'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
