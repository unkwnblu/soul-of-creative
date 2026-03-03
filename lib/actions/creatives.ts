'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import type { Creative } from '@/types'

type CreativeInput = {
  name: string
  slug: string
  discipline: string
  bio: string
  main_image_url: string
  gallery_urls: string[]
}

export async function getCreatives(): Promise<Creative[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('creatives')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)
  return data ?? []
}

export async function createCreative(input: CreativeInput) {
  const supabase = await createClient()
  const { error } = await supabase.from('creatives').insert(input)

  if (error) throw new Error(error.message)

  revalidatePath('/admin/creatives')
  revalidatePath('/creatives')
}

export async function updateCreative(id: string, input: Partial<CreativeInput>) {
  const supabase = await createClient()
  const { error } = await supabase.from('creatives').update(input).eq('id', id)

  if (error) throw new Error(error.message)

  revalidatePath('/admin/creatives')
  revalidatePath('/creatives')
}

export async function deleteCreative(id: string) {
  const supabase = await createClient()
  const { error } = await supabase.from('creatives').delete().eq('id', id)

  if (error) throw new Error(error.message)

  revalidatePath('/admin/creatives')
  revalidatePath('/creatives')
}
