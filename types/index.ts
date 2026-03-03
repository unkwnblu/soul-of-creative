export type StoryCategory = 'fashion' | 'film' | 'music' | 'sports' | 'culture'

export type StockStatus = 'in-stock' | 'sold-out'

export type PitchCategory = 'talent' | 'editorial' | 'general'

export interface Creative {
  id: string
  created_at: string
  name: string
  slug: string
  discipline: string
  bio: string
  main_image_url: string
  gallery_urls: string[]
}

export interface Story {
  id: string
  created_at: string
  title: string
  slug: string
  category: StoryCategory
  content: string
  cover_image_url: string
  author_id: string | null
  is_published: boolean
}

export interface Product {
  id: string
  created_at: string
  name: string
  slug: string
  description: string
  price: number
  stock_status: StockStatus
  image_urls: string[]
}

export interface Pitch {
  id: string
  created_at: string
  sender_name: string
  email: string
  category: PitchCategory
  message: string
  portfolio_url: string | null
}

export interface PitchFormData {
  sender_name: string
  email: string
  category: PitchCategory
  message: string
  portfolio_url?: string
}
