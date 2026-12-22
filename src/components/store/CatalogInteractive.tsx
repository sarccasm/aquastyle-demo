'use client'

import { ArrowUpRight, Bookmark, RotateCcw, Scale, Search, SlidersHorizontal, X } from 'lucide-react'
import Link from 'next/link'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  AQUASTYLE_CONFIG,
  formatProductPriceLabel,
  getFinishSwatchHex,
} from '@/lib/aquastyle-data'
import type { StorefrontCategory, StorefrontProduct } from '@/lib/catalog-queries'
import { useStore } from './StoreContext'

function isConfirmedBrand(brandTitle: string): boolean {
  const trimmed = brandTitle.trim()
  return Boolean(trimmed && trimmed !== 'AquaStyle добірка' && trimmed !== 'Hydronom')
}

export function ProductCard({
  product,
  onQuickView,
}: {
  product: StorefrontProduct
  onQuickView?: (p: StorefrontProduct) => void
}) {
  const { wishlist, toggleWishlist, compareList, toggleCompare } = useStore()
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || '')
  const isWished = wishlist.includes(product.sku)
  const isCompared = compareList.includes(product.sku)

  const shortSpecs = [
    product.mount ? product.mount : null,
    product.material ? product.material : null,
  ].filter(Boolean)

  return (
    <article className="group bg-white border border-[#DDD7CC] hover:border-[#1C1B19] flex flex-col transition-colors rounded-[2px]">
      <div className="relative aspect-[4/4] bg-[#FAF9F6] border-b border-[#ECE8E0] overflow-hidden flex items-center justify-center p-5">
        <Link
          href={`/product/${product.slug}`}
          className="w-full h-full flex items-center justify-center"
          aria-label={`Переглянути ${product.title}`}
        >
          <img
            src={product.imageUrl}
            alt={product.title}
            width={480}
            height={480}
            loading="lazy"
            className="w-full h-full object-contain group-hover:scale-[1.025] transition-transform duration-500"
          />
        </Link>

        {/* Позначка демонстраційного зразка */}
        <span className="absolute top-3 left-3 px-2 py-0.5 bg-[#F7F5F0]/95 border border-[#DDD7CC] text-[10px] uppercase tracking-[0.12em] text-[#5C5953]">
          Приклад каталогу
        </span>

        {/* Дії: Обране та Порівняння */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.sku)}
            aria-label={isWished ? `Прибрати ${product.title} з обраного` : `Додати ${product.title} в обране`}
            aria-pressed={isWished}
            className={`w-9 h-9 inline-flex items-center justify-center border transition-colors rounded-[2px] ${
              isWished
                ? 'bg-[#1C1B19] text-[#F7F5F0] border-[#1C1B19]'
                : 'bg-white/95 text-[#5C5953] border-[#DDD7CC] hover:border-[#1C1B19] hover:text-[#1C1B19]'
            }`}
          >
            <Bookmark className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => toggleCompare(product.sku)}
            aria-label={isCompared ? `Прибрати ${product.title} з порівняння` : `Додати ${product.title} до порівняння`}
            aria-pressed={isCompared}
            className={`w-9 h-9 inline-flex items-center justify-center border transition-colors rounded-[2px] ${
              isCompared
                ? 'bg-[#8F6E38] text-white border-[#8F6E38]'
                : 'bg-white/95 text-[#5C5953] border-[#DDD7CC] hover:border-[#1C1B19] hover:text-[#1C1B19]'
            }`}
          >
            <Scale className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.12em] text-[#5C5953]">
          <span className="truncate">{product.categoryTitle}</span>
          {isConfirmedBrand(product.brandTitle) && (
            <span className="font-medium text-[#1C1B19] shrink-0">{product.brandTitle}</span>
          )}
        </div>

        <h3 className="mt-1.5 text-[15px] sm:text-base font-medium text-[#1C1B19] leading-snug line-clamp-2 min-h-[2.6rem]">
          <Link href={`/product/${product.slug}`} className="hover:text-[#8F6E38] transition-colors">
            {product.title}
          </Link>
        </h3>

        {shortSpecs.length > 0 && (
          <p className="mt-2 text-xs text-[#5C5953] line-clamp-1">{shortSpecs.join(' · ')}</p>
        )}

        {product.colors.length > 0 && (
          <div className="flex items-center gap-1.5 mt-3">
            {product.colors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedColor(c)}
                aria-label={`Покриття: ${c}`}
                title={c}
                style={{ backgroundColor: getFinishSwatchHex(c) }}
                className={`w-4 h-4 rounded-full border ${
                  selectedColor === c ? 'ring-1 ring-[#1C1B19] ring-offset-2' : 'border-[#C5BFB4]'
                }`}
              />
            ))}
            <span className="text-xs text-[#5C5953] ml-1 truncate">{selectedColor}</span>
          </div>
        )}

        <div className="mt-auto pt-5 border-t border-[#ECE8E0] flex items-center justify-between gap-3">
          <span className="text-xs sm:text-[13px] font-medium text-[#8F6E38]">
            {formatProductPriceLabel(product.price)}
          </span>

          <div className="flex items-center gap-2">
            {onQuickView ? (
              <button
                type="button"
                onClick={() => onQuickView(product)}
                className="inline-flex items-center gap-1 px-3.5 py-2 bg-[#1C1B19] hover:bg-[#312F2C] text-[#F7F5F0] text-xs font-medium rounded-[2px] transition-colors"
              >
                <span>Детальніше</span>
              </button>
            ) : (
              <Link
                href={`/product/${product.slug}`}
                className="inline-flex items-center gap-1 px-3.5 py-2 bg-[#1C1B19] hover:bg-[#312F2C] text-[#F7F5F0] text-xs font-medium rounded-[2px] transition-colors"
              >
                <span>Детальніше</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

export function CatalogInteractiveSection({
  products,
  categories,
  initialCategorySlug = '',
  initialQuery = '',
  externalCategoryFilter = '',
  externalFinishFilter = '',
}: {
  products: StorefrontProduct[]
  categories: StorefrontCategory[]
  brands?: string[]
  initialCategorySlug?: string
  initialQuery?: string
  externalCategoryFilter?: string
  externalFinishFilter?: string
  filterSpecs?: string[]
  useSpecFacets?: boolean
}) {
  const { wishlist, toggleWishlist, openConsult } = useStore()

  const [selectedCategory, setSelectedCategory] = useState(initialCategorySlug)
  const [selectedFinishes, setSelectedFinishes] = useState<string[]>([])
  const [selectedMounts, setSelectedMounts] = useState<string[]>([])
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState(initialQuery)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [quickViewProduct, setQuickViewProduct] = useState<StorefrontProduct | null>(null)
  const quickViewCloseRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (externalCategoryFilter) {
      setSelectedCategory(externalCategoryFilter)
    }
  }, [externalCategoryFilter])

  useEffect(() => {
    if (externalFinishFilter) {
      setSelectedFinishes([externalFinishFilter])
    }
  }, [externalFinishFilter])

  // Закриття модального перегляду товару клавішею Escape
  useEffect(() => {
    if (!quickViewProduct) return
    quickViewCloseRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewProduct(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [quickViewProduct])

  // Доступні параметри виключно з реальних наявних даних у каталозі
  const availableCategories = useMemo(
    () => categories.filter((c) => c.count > 0),
    [categories],
  )

  const availableFinishes = useMemo(() => {
    const s = new Set<string>()
    for (const p of products) {
      for (const c of p.colors) {
        if (c.trim()) s.add(c.trim())
      }
    }
    return Array.from(s).sort((a, b) => a.localeCompare(b, 'uk'))
  }, [products])

  const availableMounts = useMemo(() => {
    const s = new Set<string>()
    for (const p of products) {
      if (p.mount && p.mount.trim()) s.add(p.mount.trim())
    }
    return Array.from(s).sort((a, b) => a.localeCompare(b, 'uk'))
  }, [products])

  const confirmedBrands = useMemo(() => {
    const s = new Set<string>()
    for (const p of products) {
      if (isConfirmedBrand(p.brandTitle)) s.add(p.brandTitle.trim())
    }
    return Array.from(s).sort((a, b) => a.localeCompare(b, 'uk'))
  }, [products])

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return products.filter((p) => {
      if (selectedCategory && p.categorySlug !== selectedCategory) return false
      if (selectedFinishes.length > 0 && !p.colors.some((c) => selectedFinishes.includes(c))) {
        return false
      }
      if (selectedMounts.length > 0 && !selectedMounts.includes(p.mount)) return false
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brandTitle)) return false
      if (q) {
        const hay = `${p.title} ${p.brandTitle} ${p.categoryTitle} ${p.colors.join(' ')} ${p.mount} ${p.material}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [products, selectedCategory, selectedFinishes, selectedMounts, selectedBrands, searchQuery])

  const hasActiveFilters =
    selectedCategory !== initialCategorySlug ||
    selectedFinishes.length > 0 ||
    selectedMounts.length > 0 ||
    selectedBrands.length > 0 ||
    searchQuery.trim() !== ''

  const resetAllFilters = () => {
    setSelectedCategory(initialCategorySlug)
    setSelectedFinishes([])
    setSelectedMounts([])
    setSelectedBrands([])
    setSearchQuery('')
  }

  const toggleItem = (list: string[], val: string, setter: (next: string[]) => void) => {
    setter(list.includes(val) ? list.filter((x) => x !== val) : [...list, val])
  }

  const renderFilterGroups = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-[#DDD7CC]">
        <span className="text-xs uppercase tracking-[0.15em] font-semibold text-[#1C1B19]">
          Параметри вибору
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="inline-flex items-center gap-1 text-xs text-[#8F6E38] hover:text-[#1C1B19] font-medium"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Скинути</span>
          </button>
        )}
      </div>

      {/* 1. Категорія */}
      {!initialCategorySlug && availableCategories.length > 0 && (
        <div className="space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#5C5953]">
            Категорія
          </p>
          <div className="space-y-1 text-sm">
            <button
              type="button"
              onClick={() => setSelectedCategory('')}
              className={`w-full text-left py-1.5 px-2.5 flex items-center justify-between rounded-[2px] transition-colors ${
                selectedCategory === ''
                  ? 'bg-[#1C1B19] text-[#F7F5F0] font-medium'
                  : 'text-[#5C5953] hover:bg-[#ECE8E0]/60 hover:text-[#1C1B19]'
              }`}
            >
              <span>Усі розділи</span>
              <span className="text-xs opacity-80">{products.length}</span>
            </button>
            {availableCategories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`w-full text-left py-1.5 px-2.5 flex items-center justify-between rounded-[2px] transition-colors ${
                  selectedCategory === cat.slug
                    ? 'bg-[#1C1B19] text-[#F7F5F0] font-medium'
                    : 'text-[#5C5953] hover:bg-[#ECE8E0]/60 hover:text-[#1C1B19]'
                }`}
              >
                <span className="truncate pr-2">{cat.title}</span>
                <span className="text-xs opacity-80 shrink-0">{cat.count}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 2. Колір або покриття */}
      {availableFinishes.length > 0 && (
        <div className="space-y-2.5 pt-4 border-t border-[#ECE8E0]">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#5C5953]">
            Колір / Покриття
          </p>
          <div className="space-y-1.5 text-xs sm:text-[13px]">
            {availableFinishes.map((fin) => (
              <label
                key={fin}
                className="flex items-center gap-2.5 py-1 cursor-pointer text-[#1C1B19] hover:text-[#8F6E38]"
              >
                <input
                  type="checkbox"
                  checked={selectedFinishes.includes(fin)}
                  onChange={() => toggleItem(selectedFinishes, fin, setSelectedFinishes)}
                  className="accent-[#1C1B19] w-4 h-4"
                />
                <span
                  style={{ backgroundColor: getFinishSwatchHex(fin) }}
                  className="w-3.5 h-3.5 rounded-full border border-[#BFB8AC] shrink-0"
                  aria-hidden="true"
                />
                <span className="truncate">{fin}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* 3. Тип встановлення */}
      {availableMounts.length > 0 && (
        <div className="space-y-2.5 pt-4 border-t border-[#ECE8E0]">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#5C5953]">
            Тип встановлення
          </p>
          <div className="space-y-1.5 text-xs sm:text-[13px]">
            {availableMounts.map((mnt) => (
              <label
                key={mnt}
                className="flex items-center gap-2.5 py-1 cursor-pointer text-[#1C1B19] hover:text-[#8F6E38]"
              >
                <input
                  type="checkbox"
                  checked={selectedMounts.includes(mnt)}
                  onChange={() => toggleItem(selectedMounts, mnt, setSelectedMounts)}
                  className="accent-[#1C1B19] w-4 h-4"
                />
                <span className="leading-snug">{mnt}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* 4. Підтверджені бренди */}
      {confirmedBrands.length > 0 && (
        <div className="space-y-2.5 pt-4 border-t border-[#ECE8E0]">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#5C5953]">
            Бренд
          </p>
          <div className="space-y-1.5 text-xs sm:text-[13px] max-h-48 overflow-y-auto pr-1">
            {confirmedBrands.map((br) => (
              <label
                key={br}
                className="flex items-center gap-2.5 py-1 cursor-pointer text-[#1C1B19] hover:text-[#8F6E38]"
              >
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(br)}
                  onChange={() => toggleItem(selectedBrands, br, setSelectedBrands)}
                  className="accent-[#1C1B19] w-4 h-4"
                />
                <span>{br}</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  )

  return (
    <section id="catalog" className="py-14 md:py-20 border-t border-[#DDD7CC]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Заголовок секції демокаталогу */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.18em] text-[#8F6E38]">
              Демокаталог · Орієнтири асортименту
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-[42px] font-semibold text-[#1C1B19] leading-[1.1]">
              Добірка моделей та покриттів
            </h2>
            <p className="text-sm text-[#5C5953] leading-relaxed">
              Позиції наведено як демонстраційні приклади напрямків магазину. Наявність конкретної
              серії, розміру та актуальну вартість уточнюйте у менеджерів AquaStyle.
            </p>
          </div>

          {/* Поле пошуку */}
          <div className="w-full md:w-80 lg:w-96">
            <label htmlFor="aquastyle-catalog-search" className="sr-only">
              Пошук у каталозі сантехніки
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#5C5953] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                id="aquastyle-catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Пошук за назвою, покриттям або брендом..."
                className="w-full h-11 pl-10 pr-4 bg-white border border-[#DDD7CC] focus:border-[#1C1B19] text-sm text-[#1C1B19] placeholder:text-[#847F76] rounded-[2px] outline-none"
              />
            </div>
          </div>
        </div>

        {/* Мобільна кнопка відкриття фільтрів + індикатор активних фільтрів */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              aria-expanded={mobileFiltersOpen}
              className="lg:hidden inline-flex items-center gap-2 h-10 px-4 bg-white border border-[#1C1B19] text-xs font-medium rounded-[2px]"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#8F6E38]" strokeWidth={1.75} aria-hidden="true" />
              <span>{mobileFiltersOpen ? 'Сховати фільтри' : 'Фільтри каталогу'}</span>
            </button>

            <span className="text-xs text-[#5C5953]">
              Показано позицій: <strong className="text-[#1C1B19]">{filtered.length}</strong> із{' '}
              {products.length}
            </span>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#ECE8E0] hover:bg-[#E0DAD0] text-xs font-medium text-[#1C1B19] rounded-[2px] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#8F6E38]" strokeWidth={1.75} aria-hidden="true" />
              <span>Скинути всі параметри</span>
            </button>
          )}
        </div>

        {mobileFiltersOpen && (
          <div className="lg:hidden mb-6 p-5 bg-white border border-[#DDD7CC] rounded-[2px]">
            {renderFilterGroups()}
          </div>
        )}

        {/* Сітка каталогу */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside
            aria-label="Фільтри каталогу"
            className="hidden lg:block lg:col-span-3 bg-white border border-[#DDD7CC] p-6 rounded-[2px] sticky top-24"
          >
            {renderFilterGroups()}
          </aside>

          <div className="lg:col-span-9">
            {filtered.length === 0 ? (
              <div className="bg-white border border-[#DDD7CC] p-12 sm:p-16 text-center space-y-4 rounded-[2px]">
                <p className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1C1B19]">
                  За цими параметрами нічого не знайдено
                </p>
                <p className="text-sm text-[#5C5953] max-w-md mx-auto leading-relaxed">
                  Спробуйте скинути частину фільтрів або зверніться напряму до AquaStyle — у
                  фізичній експозиції та під замовлення доступно значно більше моделей.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="h-11 px-5 bg-[#1C1B19] text-[#F7F5F0] text-xs font-medium rounded-[2px]"
                  >
                    Скинути параметри фільтрації
                  </button>
                  <button
                    type="button"
                    onClick={() => openConsult()}
                    className="h-11 px-5 border border-[#1C1B19] bg-white text-[#1C1B19] text-xs font-medium rounded-[2px]"
                  >
                    Запитати у менеджера
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map((product) => (
                  <ProductCard
                    key={product.sku}
                    product={product}
                    onQuickView={(p) => setQuickViewProduct(p)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ==================== 5. МОДАЛЬНИЙ ДЕТАЛЬНИЙ ПЕРЕГЛЯД ТОВАРУ ==================== */}
      {quickViewProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quickview-product-title"
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            className="w-full max-w-4xl bg-[#F7F5F0] border border-[#DDD7CC] rounded-[2px] overflow-hidden my-auto max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-white border-b border-[#DDD7CC] flex items-center justify-between gap-4">
              <span className="text-[11px] uppercase tracking-[0.15em] text-[#8F6E38]">
                {quickViewProduct.categoryTitle} · Приклад демокаталогу
              </span>
              <button
                ref={quickViewCloseRef}
                type="button"
                onClick={() => setQuickViewProduct(null)}
                aria-label="Закрити перегляд товару"
                className="w-9 h-9 inline-flex items-center justify-center border border-[#DDD7CC] bg-[#F7F5F0] hover:border-[#1C1B19] rounded-[2px]"
              >
                <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-6 bg-white border border-[#DDD7CC] aspect-square p-6 flex items-center justify-center">
                <img
                  src={quickViewProduct.imageUrl}
                  alt={quickViewProduct.title}
                  width={540}
                  height={540}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="md:col-span-6 space-y-5">
                <div className="space-y-2">
                  {isConfirmedBrand(quickViewProduct.brandTitle) && (
                    <span className="inline-block px-2.5 py-0.5 bg-white border border-[#DDD7CC] text-xs font-medium text-[#1C1B19]">
                      {quickViewProduct.brandTitle}
                    </span>
                  )}
                  <h3
                    id="quickview-product-title"
                    className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1C1B19] leading-tight"
                  >
                    {quickViewProduct.title}
                  </h3>
                  <p className="text-base font-medium text-[#8F6E38]">
                    {formatProductPriceLabel(quickViewProduct.price)}
                  </p>
                </div>

                {quickViewProduct.description && (
                  <p className="text-sm text-[#5C5953] leading-relaxed">
                    {quickViewProduct.description}
                  </p>
                )}

                {/* Лише наявні підтверджені характеристики */}
                <dl className="bg-white border border-[#DDD7CC] divide-y divide-[#ECE8E0] text-xs sm:text-sm">
                  <div className="px-4 py-2.5 flex justify-between gap-4">
                    <dt className="text-[#5C5953]">Розділ</dt>
                    <dd className="font-medium text-[#1C1B19] text-right">
                      {quickViewProduct.categoryTitle}
                    </dd>
                  </div>
                  {isConfirmedBrand(quickViewProduct.brandTitle) && (
                    <div className="px-4 py-2.5 flex justify-between gap-4">
                      <dt className="text-[#5C5953]">Бренд</dt>
                      <dd className="font-medium text-[#1C1B19] text-right">
                        {quickViewProduct.brandTitle}
                      </dd>
                    </div>
                  )}
                  {quickViewProduct.colors.length > 0 && (
                    <div className="px-4 py-2.5 flex justify-between gap-4">
                      <dt className="text-[#5C5953]">Варіанти покриття</dt>
                      <dd className="font-medium text-[#1C1B19] text-right">
                        {quickViewProduct.colors.join(', ')}
                      </dd>
                    </div>
                  )}
                  {quickViewProduct.mount && (
                    <div className="px-4 py-2.5 flex justify-between gap-4">
                      <dt className="text-[#5C5953]">Тип встановлення</dt>
                      <dd className="font-medium text-[#1C1B19] text-right">
                        {quickViewProduct.mount}
                      </dd>
                    </div>
                  )}
                  {quickViewProduct.material && (
                    <div className="px-4 py-2.5 flex justify-between gap-4">
                      <dt className="text-[#5C5953]">Матеріал</dt>
                      <dd className="font-medium text-[#1C1B19] text-right">
                        {quickViewProduct.material}
                      </dd>
                    </div>
                  )}
                  {quickViewProduct.specifications.map((s) => (
                    <div key={s.key} className="px-4 py-2.5 flex justify-between gap-4">
                      <dt className="text-[#5C5953]">{s.key}</dt>
                      <dd className="font-medium text-[#1C1B19] text-right">{s.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="space-y-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      const title = quickViewProduct.title
                      setQuickViewProduct(null)
                      openConsult(title)
                    }}
                    className="w-full h-12 px-5 bg-[#1C1B19] hover:bg-[#312F2C] text-[#F7F5F0] text-sm font-medium rounded-[2px] transition-colors"
                  >
                    Уточнити ціну та наявність
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => toggleWishlist(quickViewProduct.sku)}
                      className="h-11 px-4 bg-white border border-[#DDD7CC] hover:border-[#1C1B19] text-xs font-medium text-[#1C1B19] inline-flex items-center justify-center gap-2 rounded-[2px]"
                    >
                      <Bookmark className="w-3.5 h-3.5 text-[#8F6E38]" strokeWidth={1.75} aria-hidden="true" />
                      <span>
                        {wishlist.includes(quickViewProduct.sku) ? 'В обраному' : 'До обраного'}
                      </span>
                    </button>

                    <Link
                      href={`/product/${quickViewProduct.slug}`}
                      onClick={() => setQuickViewProduct(null)}
                      className="h-11 px-4 bg-white border border-[#DDD7CC] hover:border-[#1C1B19] text-xs font-medium text-[#1C1B19] inline-flex items-center justify-center gap-1.5 rounded-[2px]"
                    >
                      <span>Сторінка моделі</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <p className="text-[11px] text-[#5C5953]">
                  Або зателефонуйте одразу:{' '}
                  <a href={AQUASTYLE_CONFIG.phoneHref} className="text-[#1C1B19] font-medium underline">
                    {AQUASTYLE_CONFIG.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
