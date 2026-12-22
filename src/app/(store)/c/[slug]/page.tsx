import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import { CatalogInteractiveSection } from '@/components/store/CatalogInteractive'
import { getCategoryPageData } from '@/lib/catalog-queries'
import { getStorePageUrl } from '@/lib/store-config'

export const dynamic = 'force-dynamic'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const data = await getCategoryPageData(slug)
  if (!data) return { title: 'Категорію не знайдено' }
  const { node } = data

  return {
    title: `${node.title} — добірка моделей у Чернівцях`,
    description:
      node.description ||
      `${node.title} у демокаталозі магазину сантехніки AquaStyle (м. Чернівці). Перегляньте приклади моделей та уточніть наявність.`,
    alternates: { canonical: getStorePageUrl('/c/', node.slug) },
  }
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  const data = await getCategoryPageData(slug)
  if (!data) notFound()
  const { node, products } = data

  return (
    <div className="pt-8">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <nav aria-label="Навігаційний шлях" className="text-xs text-[#5C5953] flex items-center gap-2 mb-4">
          <Link href="/" className="hover:text-[#1C1B19]">
            Головна
          </Link>
          <span>/</span>
          <span className="text-[#1C1B19] font-medium">{node.title}</span>
        </nav>

        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1C1B19]">
          {node.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#5C5953]">
          {node.description ||
            `Приклади позицій категорії «${node.title}» у демокаталозі AquaStyle. Актуальні моделі та ціни уточнюйте у магазині.`}
        </p>
      </div>

      <CatalogInteractiveSection
        products={products}
        categories={[]}
        initialCategorySlug={node.slug}
      />
    </div>
  )
}
