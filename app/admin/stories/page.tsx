import { getStories } from '@/lib/actions/stories'
import { StoriesClient } from './client'

export default async function AdminStoriesPage() {
  const stories = await getStories()
  return <StoriesClient stories={stories} />
}
