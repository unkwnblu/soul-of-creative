'use client'

import Image from 'next/image'
import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Pencil, Trash2, Search, X, Loader2 } from 'lucide-react'
import { createProduct, updateProduct, deleteProduct, toggleProductStock } from '@/lib/actions/products'
import { formatPrice } from '@/lib/utils'
import type { Product, StockStatus } from '@/types'

type FormState = {
  name: string
  slug: string
  description: string
  price: string
  stock_status: StockStatus
  main_image_url: string
}

const emptyForm: FormState = {
  name: '',
  slug: '',
  description: '',
  price: '',
  stock_status: 'in-stock',
  main_image_url: '',
}

export function ShopClient({ products }: { products: Product[] }) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [error, setError] = useState<string | null>(null)

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  const inStock = products.filter((p) => p.stock_status === 'in-stock').length
  const totalValue = products
    .filter((p) => p.stock_status === 'in-stock')
    .reduce((sum, p) => sum + p.price, 0)

  function openNew() {
    setEditing(null)
    setForm(emptyForm)
    setError(null)
    setShowForm(true)
  }

  function openEdit(product: Product) {
    setEditing(product)
    setForm({
      name: product.name,
      slug: product.slug,
      description: product.description,
      price: String(product.price),
      stock_status: product.stock_status,
      main_image_url: product.image_urls[0] ?? '',
    })
    setError(null)
    setShowForm(true)
  }

  function handleDelete(id: string) {
    if (!confirm('Delete this product?')) return
    startTransition(async () => {
      try {
        await deleteProduct(id)
        router.refresh()
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to delete product')
      }
    })
  }

  function handleToggleStock(product: Product) {
    startTransition(async () => {
      try {
        await toggleProductStock(product.id, product.stock_status)
        router.refresh()
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to update stock')
      }
    })
  }

  function handleSave() {
    if (!form.name.trim() || !form.price) {
      setError('Name and price are required.')
      return
    }
    const price = parseFloat(form.price)
    if (isNaN(price) || price < 0) {
      setError('Please enter a valid price.')
      return
    }
    setError(null)

    startTransition(async () => {
      try {
        const imageUrls = form.main_image_url ? [form.main_image_url] : []
        if (editing) {
          await updateProduct(editing.id, {
            name: form.name,
            slug: form.slug,
            description: form.description,
            price,
            stock_status: form.stock_status,
            image_urls: imageUrls.length ? imageUrls : editing.image_urls,
          })
        } else {
          await createProduct({
            name: form.name,
            slug: form.slug,
            description: form.description,
            price,
            stock_status: form.stock_status,
            image_urls: imageUrls,
          })
        }
        router.refresh()
        setShowForm(false)
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to save product')
      }
    })
  }

  return (
    <div className="text-paper p-6 md:p-8">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-paper/10 pb-6 mb-6">
        <div>
          <h1 className="font-editorial text-3xl font-bold italic text-paper">Shop</h1>
          <p className="text-xs text-ash uppercase tracking-[0.1em] mt-1">
            {inStock} in stock · {products.length - inStock} sold out · {formatPrice(totalValue)} available
          </p>
        </div>
        <button
          onClick={openNew}
          disabled={isPending}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.12em] font-medium bg-blood text-paper hover:bg-paper hover:text-ink disabled:opacity-50 transition-colors duration-200"
        >
          <Plus size={14} /> Add Product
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
          placeholder="Search products…"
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
                <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-ash font-medium">Product</th>
                <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-ash font-medium hidden md:table-cell">Price</th>
                <th className="text-left px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-ash font-medium">Stock</th>
                <th className="px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-ash font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-paper/5">
              {filtered.map((product) => (
                <tr key={product.id} className="hover:bg-paper/5 transition-colors duration-150">
                  <td className="px-4 py-3">
                    <div className="relative w-9 h-9 overflow-hidden bg-paper/10">
                      {product.image_urls[0] ? (
                        <Image
                          src={product.image_urls[0]}
                          alt={product.name}
                          fill
                          className="object-cover"
                          sizes="36px"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-ash text-[10px]">IMG</div>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-paper">{product.name}</p>
                    <p className="text-[10px] text-ash line-clamp-1 mt-0.5">{product.description}</p>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <p className="text-sm text-paper font-medium">{formatPrice(product.price)}</p>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleToggleStock(product)}
                      disabled={isPending}
                      className={`px-2.5 py-1 text-[9px] uppercase tracking-[0.1em] disabled:opacity-50 transition-colors duration-150 ${
                        product.stock_status === 'in-stock'
                          ? 'bg-green-500/20 text-green-400 hover:bg-red-500/20 hover:text-red-400'
                          : 'bg-paper/10 text-ash hover:bg-green-500/20 hover:text-green-400'
                      }`}
                    >
                      {product.stock_status === 'in-stock' ? 'In Stock' : 'Sold Out'}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEdit(product)}
                        disabled={isPending}
                        className="p-1.5 text-ash hover:text-paper hover:bg-paper/10 rounded-sm disabled:opacity-50 transition-colors duration-150"
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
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
              {products.length === 0 ? 'No products yet — add your first drop.' : 'No products match your search.'}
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
                {editing ? 'Edit Product' : 'Add Product'}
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

              <div>
                <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">Image URL</label>
                <input
                  value={form.main_image_url}
                  onChange={(e) => setForm((f) => ({ ...f, main_image_url: e.target.value }))}
                  className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/40 focus:outline-none focus:border-blood transition-colors duration-200"
                  placeholder="https://… (Supabase Storage URL)"
                />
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
                    placeholder="Product name"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">
                    Price (USD) <span className="text-blood">*</span>
                  </label>
                  <input
                    type="number"
                    value={form.price}
                    onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                    className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/40 focus:outline-none focus:border-blood transition-colors duration-200"
                    placeholder="85"
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">Slug</label>
                  <input
                    value={form.slug}
                    onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                    className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/40 focus:outline-none focus:border-blood transition-colors duration-200"
                    placeholder="product-slug"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">Stock Status</label>
                  <select
                    value={form.stock_status}
                    onChange={(e) => setForm((f) => ({ ...f, stock_status: e.target.value as StockStatus }))}
                    className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper focus:outline-none focus:border-blood transition-colors duration-200"
                  >
                    <option value="in-stock" className="bg-[#0f0f0f]">In Stock</option>
                    <option value="sold-out" className="bg-[#0f0f0f]">Sold Out</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  rows={3}
                  className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/40 focus:outline-none focus:border-blood resize-none transition-colors duration-200"
                  placeholder="Product description, materials, fit…"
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
                {isPending ? 'Saving…' : editing ? 'Save Changes' : 'Add Product'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
