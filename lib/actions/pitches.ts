'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import type { Pitch, PitchCategory } from '@/types'

export async function getPitches(): Promise<Pitch[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('pitches')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)
  return data ?? []
}

export async function submitPitch(input: {
  sender_name: string
  email: string
  category: PitchCategory
  message: string
  portfolio_url?: string
}) {
  const supabase = await createClient()
  const { error } = await supabase.from('pitches').insert({
    ...input,
    portfolio_url: input.portfolio_url || null,
  })

  if (error) throw new Error(error.message)
}

export async function deletePitch(id: string) {
  const supabase = await createClient()
  const { error } = await supabase.from('pitches').delete().eq('id', id)

  if (error) throw new Error(error.message)

  revalidatePath('/admin/pitches')
}
