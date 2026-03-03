import { getProducts } from '@/lib/actions/products'
import { ShopClient } from './client'

export default async function AdminShopPage() {
  const products = await getProducts()
  return <ShopClient products={products} />
}
