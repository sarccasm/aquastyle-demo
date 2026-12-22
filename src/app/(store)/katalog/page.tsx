import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { CatalogInteractiveSection } from '@/components/store/CatalogInteractive'
import { getStorefrontCatalogData } from '@/lib/catalog-queries'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Демокаталог сантехніки',
  description:
    'Демокаталог магазину сантехніки AquaStyle у Чернівцях: змішувачі, душові системи, унітази з інсталяціями, тумби з умивальниками, дзеркала та рушникосушки.',
}

export default async function CatalogHubPage() {
  const { products, categories } = await getStorefrontCatalogData()
  return (
    <div className="pt-8">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <nav aria-label="Навігаційний шлях" className="text-xs text-[#5C5953] flex items-center gap-2 mb-4">
          <Link href="/" className="hover:text-[#1C1B19]">
            Головна
          </Link>
          <span>/</span>
          <span className="text-[#1C1B19] font-medium">Демокаталог</span>
        </nav>
      </div>
      <CatalogInteractiveSection products={products} categories={categories} />
    </div>
  )
}
