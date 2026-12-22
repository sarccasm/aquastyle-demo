'use client'

import { Bookmark, Instagram, Phone, Scale } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import {
  AQUASTYLE_CONFIG,
  formatProductPriceLabel,
  getFinishSwatchHex,
} from '@/lib/aquastyle-data'
import type { StorefrontProduct } from '@/lib/catalog-queries'
import { useStore } from './StoreContext'

export function ProductDetailActions({ product }: { product: StorefrontProduct }) {
  const {
    wishlist,
    toggleWishlist,
    compareList,
    toggleCompare,
    openConsult,
    trackRecentlyViewed,
  } = useStore()
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || '')

  useEffect(() => {
    trackRecentlyViewed(product.sku)
  }, [product.sku])

  const isWished = wishlist.includes(product.sku)
  const isCompared = compareList.includes(product.sku)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-baseline gap-3">
        <span className="font-editorial text-3xl font-semibold text-[#8F6E38]">
          {formatProductPriceLabel(product.price)}
        </span>
        <span className="text-xs text-[#5C5953]">
          (приклад із демокаталогу)
        </span>
      </div>

      {/* Доступні варіанти покриття, якщо відомі */}
      {product.colors.length > 0 && (
        <div>
          <p className="text-xs text-[#5C5953] mb-2.5">
            Варіанти покриття:{' '}
            <strong className="text-[#1C1B19]">{selectedColor}</strong>
          </p>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => setSelectedColor(color)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 border text-xs font-medium rounded-[2px] transition-colors ${
                  selectedColor === color
                    ? 'border-[#1C1B19] bg-[#1C1B19] text-[#F7F5F0]'
                    : 'border-[#DDD7CC] bg-white text-[#1C1B19] hover:border-[#1C1B19]'
                }`}
              >
                <span
                  style={{ backgroundColor: getFinishSwatchHex(color) }}
                  className="w-3.5 h-3.5 rounded-full border border-black/20"
                  aria-hidden="true"
                />
                <span>{color}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Основні дії: Уточнити ціну та наявність + Обране */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={() =>
            openConsult(
              selectedColor ? `${product.title} (покриття: ${selectedColor})` : product.title,
            )
          }
          className="w-full h-12 px-6 bg-[#1C1B19] hover:bg-[#312F2C] text-[#F7F5F0] text-sm font-medium rounded-[2px] transition-colors"
        >
          Уточнити ціну та наявність
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.sku)}
            aria-pressed={isWished}
            className={`h-11 px-4 border text-xs font-medium inline-flex items-center justify-center gap-2 rounded-[2px] transition-colors ${
              isWished
                ? 'border-[#1C1B19] bg-[#ECE8E0] text-[#1C1B19]'
                : 'border-[#DDD7CC] bg-white hover:border-[#1C1B19] text-[#1C1B19]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5 text-[#8F6E38]" strokeWidth={1.75} aria-hidden="true" />
            <span>{isWished ? 'Збережено в обраному' : 'Додати до обраного'}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleCompare(product.sku)}
            aria-pressed={isCompared}
            className={`h-11 px-4 border text-xs font-medium inline-flex items-center justify-center gap-2 rounded-[2px] transition-colors ${
              isCompared
                ? 'border-[#8F6E38] bg-[#8F6E38] text-white'
                : 'border-[#DDD7CC] bg-white hover:border-[#1C1B19] text-[#1C1B19]'
            }`}
          >
            <Scale className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>{isCompared ? 'У порівнянні' : 'Порівняти параметри'}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <a
            href={AQUASTYLE_CONFIG.phoneHref}
            className="h-10 px-3 bg-white border border-[#DDD7CC] hover:border-[#1C1B19] text-xs font-medium text-[#1C1B19] inline-flex items-center justify-center gap-1.5 rounded-[2px]"
          >
            <Phone className="w-3.5 h-3.5 text-[#8F6E38]" strokeWidth={1.75} aria-hidden="true" />
            <span>{AQUASTYLE_CONFIG.phoneDisplay}</span>
          </a>
          <a
            href={AQUASTYLE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 px-3 bg-white border border-[#DDD7CC] hover:border-[#1C1B19] text-xs font-medium text-[#1C1B19] inline-flex items-center justify-center gap-1.5 rounded-[2px]"
          >
            <Instagram className="w-3.5 h-3.5 text-[#8F6E38]" strokeWidth={1.75} aria-hidden="true" />
            <span>Instagram Direct</span>
          </a>
        </div>
      </div>
    </div>
  )
}
