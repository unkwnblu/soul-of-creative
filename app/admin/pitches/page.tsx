import { getPitches } from '@/lib/actions/pitches'
import { PitchesClient } from './client'

export default async function AdminPitchesPage() {
  const pitches = await getPitches()
  return <PitchesClient pitches={pitches} />
}
