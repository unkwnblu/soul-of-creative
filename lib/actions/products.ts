'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import type { Product, StockStatus } from '@/types'

type ProductInput = {
  name: string
  slug: string
  description: string
  price: number
  stock_status: StockStatus
  image_urls: string[]
}

export async function getProducts(): Promise<Product[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)
  return data ?? []
}

export async function createProduct(input: ProductInput) {
  const supabase = await createClient()
  const { error } = await supabase.from('products').insert(input)

  if (error) throw new Error(error.message)

  revalidatePath('/admin/shop')
  revalidatePath('/shop')
}

export async function updateProduct(id: string, input: Partial<ProductInput>) {
  const supabase = await createClient()
  const { error } = await supabase.from('products').update(input).eq('id', id)

  if (error) throw new Error(error.message)

  revalidatePath('/admin/shop')
  revalidatePath('/shop')
}

export async function toggleProductStock(id: string, current: StockStatus) {
  const supabase = await createClient()
  const next: StockStatus = current === 'in-stock' ? 'sold-out' : 'in-stock'
  const { error } = await supabase
    .from('products')
    .update({ stock_status: next })
    .eq('id', id)

  if (error) throw new Error(error.message)

  revalidatePath('/admin/shop')
  revalidatePath('/shop')
}

export async function deleteProduct(id: string) {
  const supabase = await createClient()
  const { error } = await supabase.from('products').delete().eq('id', id)

  if (error) throw new Error(error.message)

  revalidatePath('/admin/shop')
  revalidatePath('/shop')
}
