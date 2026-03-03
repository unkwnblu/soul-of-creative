import { getCreatives } from '@/lib/actions/creatives'
import { CreativesClient } from './client'

export default async function AdminCreativesPage() {
  const creatives = await getCreatives()
  return <CreativesClient creatives={creatives} />
}
