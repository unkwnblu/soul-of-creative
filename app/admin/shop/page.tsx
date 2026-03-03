'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Plus, Pencil, Trash2, Search, X, Upload } from 'lucide-react'
import { mockProducts } from '@/lib/mock-data'
import { formatPrice } from '@/lib/utils'
import type { Product, StockStatus } from '@/types'

export default function AdminShopPage() {
  const [products, setProducts] = useState<Product[]>(mockProducts)
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  const [form, setForm] = useState({
    name: '',
    slug: '',
    description: '',
    price: '',
    stock_status: 'in-stock' as StockStatus,
  })

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  function openNew() {
    setEditing(null)
    setForm({ name: '', slug: '', description: '', price: '', stock_status: 'in-stock' })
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
    })
    setShowForm(true)
  }

  function handleDelete(id: string) {
    if (!confirm('Delete this product?')) return
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  function handleToggleStock(id: string) {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, stock_status: p.stock_status === 'in-stock' ? 'sold-out' : 'in-stock' }
          : p
      )
    )
  }

  function handleSave() {
    if (!form.name || !form.price) return
    if (editing) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editing.id
            ? { ...p, ...form, price: parseFloat(form.price) }
            : p
        )
      )
    } else {
      const newProduct: Product = {
        id: Date.now().toString(),
        created_at: new Date().toISOString(),
        image_urls: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400'],
        ...form,
        price: parseFloat(form.price),
      }
      setProducts((prev) => [newProduct, ...prev])
    }
    setShowForm(false)
  }

  const totalRevenuePotential = products
    .filter((p) => p.stock_status === 'in-stock')
    .reduce((sum, p) => sum + p.price, 0)

  return (
    <div className="text-paper p-6 md:p-8">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-paper/10 pb-6 mb-6">
        <div>
          <h1 className="font-editorial text-3xl font-bold italic text-paper">Shop</h1>
          <p className="text-xs text-ash uppercase tracking-[0.1em] mt-1">
            {products.filter((p) => p.stock_status === 'in-stock').length} in stock ·{' '}
            {products.filter((p) => p.stock_status === 'sold-out').length} sold out ·{' '}
            {formatPrice(totalRevenuePotential)} available
          </p>
        </div>
        <button
          onClick={openNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.12em] font-medium bg-blood text-paper hover:bg-paper hover:text-ink transition-colors duration-200"
        >
          <Plus size={14} /> Add Product
        </button>
      </div>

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
                      <Image
                        src={product.image_urls[0]}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="36px"
                      />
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
                      onClick={() => handleToggleStock(product.id)}
                      className={`px-2.5 py-1 text-[9px] uppercase tracking-[0.1em] transition-colors duration-150 ${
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
                        className="p-1.5 text-ash hover:text-paper hover:bg-paper/10 rounded-sm transition-colors duration-150"
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="p-1.5 text-ash hover:text-blood hover:bg-blood/10 rounded-sm transition-colors duration-150"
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
            <p className="text-xs text-ash uppercase tracking-[0.15em]">No products found</p>
          </div>
        )}
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-[#0f0f0f] border border-paper/10 max-h-[90vh] flex flex-col">

            <div className="flex items-center justify-between px-6 py-4 border-b border-paper/10 shrink-0">
              <h2 className="text-sm font-medium uppercase tracking-[0.12em] text-paper">
                {editing ? 'Edit Product' : 'Add Product'}
              </h2>
              <button onClick={() => setShowForm(false)} className="text-ash hover:text-paper transition-colors duration-150">
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto">
              {/* Image upload */}
              <div className="border-2 border-dashed border-paper/10 p-6 text-center hover:border-paper/20 transition-colors duration-200 cursor-pointer">
                <Upload size={18} className="mx-auto text-ash mb-2" />
                <p className="text-xs text-ash uppercase tracking-[0.1em]">Upload product images</p>
                <p className="text-[10px] text-ash/50 mt-1">Multiple images supported via Supabase Storage</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">Name *</label>
                  <input
                    value={form.name}
                    onChange={(e) => {
                      const name = e.target.value
                      setForm({
                        ...form,
                        name,
                        slug: editing ? form.slug : name.toLowerCase().replace(/[^\w\s]/g, '').replace(/\s+/g, '-'),
                      })
                    }}
                    className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/40 focus:outline-none focus:border-blood transition-colors duration-200"
                    placeholder="Product name"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">Price (USD) *</label>
                  <input
                    type="number"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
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
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/40 focus:outline-none focus:border-blood transition-colors duration-200"
                    placeholder="product-slug"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.15em] text-ash mb-1.5">Stock Status</label>
                  <select
                    value={form.stock_status}
                    onChange={(e) => setForm({ ...form, stock_status: e.target.value as StockStatus })}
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
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2.5 text-sm bg-paper/5 border border-paper/10 text-paper placeholder-ash/40 focus:outline-none focus:border-blood resize-none transition-colors duration-200"
                  placeholder="Product description, materials, fit…"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-paper/10 shrink-0">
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
                {editing ? 'Save Changes' : 'Add Product'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
