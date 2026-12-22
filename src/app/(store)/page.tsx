import React from 'react'
import { AquaStyleShowroomClient } from '@/components/store/AquaStyleShowroomClient'
import { getStorefrontCatalogData } from '@/lib/catalog-queries'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const { products, categories } = await getStorefrontCatalogData()

  return <AquaStyleShowroomClient products={products} categories={categories} />
}
