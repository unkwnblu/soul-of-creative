'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import type { Story, StoryCategory } from '@/types'

type StoryInput = {
  title: string
  slug: string
  category: StoryCategory
  content: string
  cover_image_url: string
  is_published: boolean
}

export async function getStories(): Promise<Story[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('stories')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)
  return data ?? []
}

export async function createStory(input: StoryInput) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { error } = await supabase.from('stories').insert({
    ...input,
    author_id: user?.id ?? null,
  })

  if (error) throw new Error(error.message)

  revalidatePath('/admin/stories')
  revalidatePath('/stories')
}

export async function updateStory(id: string, input: Partial<StoryInput>) {
  const supabase = await createClient()
  const { error } = await supabase.from('stories').update(input).eq('id', id)

  if (error) throw new Error(error.message)

  revalidatePath('/admin/stories')
  revalidatePath('/stories')
}

export async function toggleStoryPublish(id: string, currentValue: boolean) {
  const supabase = await createClient()
  const { error } = await supabase
    .from('stories')
    .update({ is_published: !currentValue })
    .eq('id', id)

  if (error) throw new Error(error.message)

  revalidatePath('/admin/stories')
  revalidatePath('/stories')
}

export async function deleteStory(id: string) {
  const supabase = await createClient()
  const { error } = await supabase.from('stories').delete().eq('id', id)

  if (error) throw new Error(error.message)

  revalidatePath('/admin/stories')
  revalidatePath('/stories')
}
