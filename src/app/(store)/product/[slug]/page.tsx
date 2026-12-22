import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import { ProductCard } from '@/components/store/CatalogInteractive'
import { ProductDetailActions } from '@/components/store/ProductDetailActions'
import { AQUASTYLE_CONFIG, formatProductPriceLabel } from '@/lib/aquastyle-data'
import { getProductBySlug } from '@/lib/catalog-queries'
import { getStorePageUrl } from '@/lib/store-config'

export const dynamic = 'force-dynamic'

type Props = {
  params: Promise<{ slug: string }>
}

function isConfirmedBrand(brandTitle: string): boolean {
  const t = brandTitle.trim()
  return Boolean(t && t !== 'AquaStyle добірка' && t !== 'AquaStyle')
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const { product } = await getProductBySlug(slug)
  if (!product) {
    return { title: 'Позицію не знайдено' }
  }

  return {
    title: `${product.title} — ${formatProductPriceLabel(product.price)}`,
    description:
      product.description ||
      `${product.title} у демокаталозі магазину сантехніки AquaStyle (м. Чернівці). Уточнити наявність та ціну: ${AQUASTYLE_CONFIG.phoneDisplay}.`,
    alternates: { canonical: getStorePageUrl('/product/', product.slug) },
    openGraph: {
      url: getStorePageUrl('/product/', product.slug),
      title: `${product.title} | AquaStyle`,
      description: product.description,
      images: [product.imageUrl],
    },
  }
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params
  const { product, related } = await getProductBySlug(slug)
  if (!product) notFound()

  // Показуємо виключно підтверджені/наявні характеристики без вигадування гарантій, країни чи сумісності
  const confirmedSpecs: Array<{ key: string; value: string }> = [
    { key: 'Категорія', value: product.categoryTitle },
  ]
  if (isConfirmedBrand(product.brandTitle)) {
    confirmedSpecs.push({ key: 'Бренд', value: product.brandTitle })
  }
  if (product.colors.length > 0) {
    confirmedSpecs.push({ key: 'Покриття / Колір', value: product.colors.join(', ') })
  }
  if (product.mount) {
    confirmedSpecs.push({ key: 'Тип встановлення', value: product.mount })
  }
  if (product.material) {
    confirmedSpecs.push({ key: 'Матеріал', value: product.material })
  }
  if (product.warranty) {
    confirmedSpecs.push({ key: 'Гарантія', value: product.warranty })
  }
  for (const s of product.specifications) {
    confirmedSpecs.push(s)
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-8 md:py-14">
      {/* Хлібні крихти */}
      <nav
        aria-label="Навігаційний шлях"
        className="text-xs text-[#5C5953] flex flex-wrap items-center gap-2 mb-8"
      >
        <Link href="/" className="hover:text-[#1C1B19]">
          Головна
        </Link>
        <span>/</span>
        <Link href="/#catalog" className="hover:text-[#1C1B19]">
          {product.categoryTitle}
        </Link>
        <span>/</span>
        <span className="text-[#1C1B19] font-medium">{product.title}</span>
      </nav>

      {/* Картка моделі */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        {/* Галерея / Зображення товару */}
        <div className="lg:col-span-6 space-y-3">
          <div className="bg-white border border-[#DDD7CC] p-8 sm:p-12 flex items-center justify-center aspect-square rounded-[2px]">
            <img
              src={product.imageUrl}
              alt={product.title}
              width={720}
              height={720}
              className="w-full h-full object-contain"
            />
          </div>
          <p className="text-xs text-[#5C5953]">
            Зображення демонструє зовнішній вигляд моделі або типового рішення категорії. Перед
            замовленням менеджер може надіслати живі фото з експозиції магазину.
          </p>
        </div>

        {/* Інформація та дії */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="px-2.5 py-1 bg-[#ECE8E0] text-[#1C1B19] uppercase tracking-[0.12em] text-[10px] font-medium">
                Приклад демокаталогу
              </span>
              {isConfirmedBrand(product.brandTitle) && (
                <span className="px-2.5 py-1 bg-white border border-[#DDD7CC] font-medium text-[#1C1B19]">
                  {product.brandTitle}
                </span>
              )}
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1C1B19] leading-tight">
              {product.title}
            </h1>
          </div>

          {product.description && (
            <p className="text-sm sm:text-base text-[#5C5953] leading-relaxed">
              {product.description}
            </p>
          )}

          <ProductDetailActions product={product} />

          {/* Таблиця наявних характеристик */}
          <div className="bg-white border border-[#DDD7CC] p-6 space-y-3 rounded-[2px]">
            <h2 className="font-editorial text-xl font-semibold text-[#1C1B19]">
              Відомі параметри моделі
            </h2>
            <dl className="divide-y divide-[#ECE8E0] text-xs sm:text-sm">
              {confirmedSpecs.map((spec) => (
                <div key={spec.key} className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#5C5953]">{spec.key}</dt>
                  <dd className="font-medium text-[#1C1B19] text-right">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Інші приклади з демокаталогу */}
      {related.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#DDD7CC]">
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1C1B19] mb-6">
            Інші приклади з демокаталогу
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((item) => (
              <ProductCard key={item.sku} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
