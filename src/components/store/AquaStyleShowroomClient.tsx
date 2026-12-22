'use client'

import { ArrowRight, ArrowUpRight, Clock, Instagram, MapPin, Navigation, Phone } from 'lucide-react'
import React, { useState } from 'react'
import {
  AQUASTYLE_CONFIG,
  BATHROOM_IDEAS,
  INSTAGRAM_SHOWCASE,
  SHOWROOM_CATEGORIES,
} from '@/lib/aquastyle-data'
import type { StorefrontCategory, StorefrontProduct } from '@/lib/catalog-queries'
import { CatalogInteractiveSection } from './CatalogInteractive'
import { useStore } from './StoreContext'

export function AquaStyleShowroomClient({
  products,
  categories,
}: {
  products: StorefrontProduct[]
  categories: StorefrontCategory[]
}) {
  const { openConsult } = useStore()
  const [jumpedCategorySlug, setJumpedCategorySlug] = useState('')
  const [jumpedFinish, setJumpedFinish] = useState('')

  const handleJumpToCategory = (slug: string, fallbackTitle: string) => {
    const matched =
      categories.find((c) => c.slug === slug) ||
      categories.find((c) => c.title.toLowerCase() === fallbackTitle.toLowerCase())

    if (matched) {
      setJumpedFinish('')
      setJumpedCategorySlug(matched.slug)
    }
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleJumpToFinish = (finish: string) => {
    setJumpedCategorySlug('')
    setJumpedFinish(finish)
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* ==================== 2. ПЕРШИЙ ЕКРАН (HERO ШОУРУМУ) ==================== */}
      <section className="border-b border-[#DDD7CC] bg-[#F7F5F0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-8 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Ліва редакційна колонка */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-[#8F6E38]">
                <span className="w-6 h-[1px] bg-[#8F6E38]" aria-hidden="true" />
                <span>Шоурум сантехніки · Чернівці</span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[56px] font-semibold text-[#1C1B19] leading-[1.06] tracking-[-0.01em]">
                Ванна кімната, продумана до деталей
              </h1>

              <p className="text-base sm:text-[17px] text-[#5C5953] leading-relaxed max-w-xl">
                Сантехніка та деталі для вашого простору: змішувачі, душові системи, тумби з
                умивальниками, дзеркала з LED-підсвіткою та інсталяції. Перегляньте добірки й
                уточніть потрібні моделі у AquaStyle.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#catalog"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 bg-[#1C1B19] hover:bg-[#312F2C] text-[#F7F5F0] text-sm font-medium rounded-[2px] transition-colors"
                >
                  <span>Переглянути каталог</span>
                  <ArrowRight className="w-4 h-4 text-[#C9A86A]" strokeWidth={1.75} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => openConsult()}
                  className="inline-flex items-center justify-center h-12 px-6 bg-white hover:bg-[#ECE8E0]/70 border border-[#1C1B19] text-[#1C1B19] text-sm font-medium rounded-[2px] transition-colors"
                >
                  Отримати консультацію
                </button>
              </div>

              {/* Короткий блок прямих контактів одразу на першому екрані */}
              <div className="pt-6 border-t border-[#DDD7CC] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#5C5953]">
                <div>
                  <span className="uppercase tracking-[0.14em] text-[10px] text-[#8F6E38] block mb-1">
                    Телефон магазину
                  </span>
                  <a
                    href={AQUASTYLE_CONFIG.phoneHref}
                    className="text-sm font-medium text-[#1C1B19] hover:text-[#8F6E38] transition-colors"
                  >
                    {AQUASTYLE_CONFIG.phoneDisplay}
                  </a>
                </div>
                <div>
                  <span className="uppercase tracking-[0.14em] text-[10px] text-[#8F6E38] block mb-1">
                    Огляди та новинки
                  </span>
                  <a
                    href={AQUASTYLE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#1C1B19] hover:text-[#8F6E38] inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Instagram {AQUASTYLE_CONFIG.instagramHandle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Права архітектурна фотографія ванної кімнати */}
            <div className="lg:col-span-7">
              <figure className="relative bg-[#ECE8E0] border border-[#DDD7CC] p-2 sm:p-3 rounded-[2px]">
                <div className="aspect-[16/11] overflow-hidden bg-[#E5E0D6]">
                  <img
                    src="/assets/aquastyle/hero-showroom.jpg"
                    alt="Сучасна світла ванна кімната з окремостоячою ванною, накладним умивальником та настінним змішувачем"
                    width={1400}
                    height={960}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="pt-2.5 px-1 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5C5953]">
                  <span>Кераміка, настінні змішувачі, окремостоячі чаші та аксесуари</span>
                  <span className="uppercase tracking-[0.14em] text-[#8F6E38]">
                    Ілюстративний інтер&apos;єр
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 3. КАТЕГОРІЇ ТОВАРІВ (АСИМЕТРИЧНА ГАЛЕРЕЙНА СІТКА) ==================== */}
      <section aria-labelledby="categories-heading" className="py-14 md:py-20 bg-[#F7F5F0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.18em] text-[#8F6E38]">
                Основні напрямки
              </p>
              <h2
                id="categories-heading"
                className="font-editorial text-3xl sm:text-4xl md:text-[42px] font-semibold text-[#1C1B19] leading-[1.1]"
              >
                Категорії для ванної кімнати та кухні
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5C5953] max-w-sm">
              Оберіть розділ, щоб відфільтрувати позиції у демокаталозі нижче.
            </p>
          </div>

          {/* Редакційна сітка: перший ряд — 3 великі карти, другий ряд — 4 карти */}
          <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5">
            {SHOWROOM_CATEGORIES.map((cat, index) => {
              const spanClass =
                index < 3
                  ? 'md:col-span-2 lg:col-span-4'
                  : 'md:col-span-3 lg:col-span-3'

              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => handleJumpToCategory(cat.slug, cat.filterMatchTitle)}
                  className={`${spanClass} group text-left bg-white border border-[#DDD7CC] hover:border-[#1C1B19] transition-colors rounded-[2px] flex flex-col overflow-hidden`}
                >
                  <div className="aspect-[4/3] bg-[#FAF9F6] border-b border-[#ECE8E0] overflow-hidden flex items-center justify-center p-4">
                    <img
                      src={cat.image}
                      alt={cat.title}
                      width={640}
                      height={480}
                      loading="lazy"
                      className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#1C1B19] group-hover:text-[#8F6E38] transition-colors">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-[#5C5953] mt-1 leading-relaxed">{cat.subtitle}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1C1B19] pt-2">
                      <span>Переглянути моделі</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#8F6E38] group-hover:translate-x-0.5 transition-transform" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* ==================== 4 & 5. ДЕМОКАТАЛОГ + ДЕТАЛЬНИЙ ПЕРЕГЛЯД ==================== */}
      <CatalogInteractiveSection
        products={products}
        categories={categories}
        externalCategoryFilter={jumpedCategorySlug}
        externalFinishFilter={jumpedFinish}
      />

      {/* ==================== 6. ІДЕЇ ДЛЯ ВАННОЇ КІМНАТИ ==================== */}
      <section
        id="ideas"
        aria-labelledby="ideas-heading"
        className="py-16 md:py-24 bg-[#ECE8E0] border-t border-[#DDD7CC]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs uppercase tracking-[0.18em] text-[#8F6E38]">
                Поєднання матеріалів і фактур
              </p>
              <h2
                id="ideas-heading"
                className="font-editorial text-3xl sm:text-4xl md:text-[44px] font-semibold text-[#1C1B19] leading-[1.08]"
              >
                Ідеї для ванної кімнати
              </h2>
              <p className="text-sm text-[#5C5953] leading-relaxed">
                Чотири візуальні орієнтири того, як узгодити відтінок змішувачів, форму кераміки,
                скляні душові перегородки та фактуру тумби.
              </p>
            </div>
            <span className="text-xs text-[#5C5953] border border-[#CFC8BC] bg-[#F7F5F0] px-3 py-1.5 w-fit">
              Ілюстративна добірка інтер&apos;єрних рішень
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BATHROOM_IDEAS.map((idea) => (
              <article
                key={idea.id}
                className="bg-[#F7F5F0] border border-[#D4CEC2] rounded-[2px] overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/11] bg-[#DFD9CE] overflow-hidden">
                  <img
                    src={idea.image}
                    alt={idea.title}
                    width={900}
                    height={620}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#8F6E38]">
                      {idea.eyebrow}
                    </p>
                    <h3 className="font-editorial text-2xl sm:text-[28px] font-semibold text-[#1C1B19] leading-tight">
                      {idea.title}
                    </h3>
                    <p className="text-xs font-medium text-[#1C1B19] pt-0.5">{idea.materials}</p>
                    <p className="text-sm text-[#5C5953] leading-relaxed">{idea.description}</p>
                  </div>

                  {idea.suggestedFilterFinish && (
                    <div className="pt-3 border-t border-[#DDD7CC]">
                      <button
                        type="button"
                        onClick={() => handleJumpToFinish(idea.suggestedFilterFinish!)}
                        className="inline-flex items-center gap-2 text-xs font-medium text-[#1C1B19] hover:text-[#8F6E38] transition-colors"
                      >
                        <span>Показати моделі у покритті «{idea.suggestedFilterFinish}»</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#8F6E38]" strokeWidth={1.75} aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 7. ДОПОМОГА З КОМПЛЕКТАЦІЄЮ ==================== */}
      <section aria-labelledby="bundle-help-heading" className="py-14 md:py-20 bg-[#F7F5F0] border-t border-[#DDD7CC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="bg-[#1C1B19] text-[#F7F5F0] border border-[#2E2C28] p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[2px]">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs uppercase tracking-[0.18em] text-[#C9A86A]">
                Підбір під ваші параметри
              </p>
              <h2
                id="bundle-help-heading"
                className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.1]"
              >
                Потрібно зібрати комплект для ванної кімнати?
              </h2>
              <p className="text-sm sm:text-base text-[#C9C3B8] max-w-2xl leading-relaxed">
                Надішліть фото, розміри або перелік потрібних товарів, щоб уточнити варіанти.
                Допоможемо узгодити змішувачі, душову систему, інсталяцію, тумбу з умивальником і
                рушникосушку в одному відтінку покриття.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={AQUASTYLE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-6 bg-[#C9A86A] hover:bg-[#B89657] text-[#1C1B19] text-sm font-semibold inline-flex items-center justify-center gap-2 rounded-[2px] transition-colors"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                <span>Написати в Instagram</span>
              </a>

              <a
                href={AQUASTYLE_CONFIG.phoneHref}
                className="h-12 px-6 bg-transparent hover:bg-white/10 border border-[#5C584F] text-[#F7F5F0] text-sm font-medium inline-flex items-center justify-center gap-2 rounded-[2px] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C9A86A]" strokeWidth={1.8} aria-hidden="true" />
                <span>Зателефонувати: {AQUASTYLE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 8. ПРО AQUASTYLE ==================== */}
      <section id="about" aria-labelledby="about-heading" className="py-14 md:py-20 bg-[#F7F5F0] border-t border-[#DDD7CC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs uppercase tracking-[0.18em] text-[#8F6E38]">
                Про магазин · Чернівці
              </p>
              <h2
                id="about-heading"
                className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1C1B19] leading-[1.1]"
              >
                AquaStyle — сантехніка для ванної кімнати та кухні
              </h2>
              <p className="text-sm sm:text-[15px] text-[#5C5953] leading-relaxed">
                Магазин у Чернівцях спеціалізується на практичних і візуально узгоджених рішеннях
                для санвузла та кухні: змішувачах різних типів монтажу, комплектах інсталяцій 3-в-1
                з підвісними унітазами, тумбах з умивальниками, дзеркалах із підсвіткою та
                електричних рушникосушках.
              </p>
              <p className="text-sm sm:text-[15px] text-[#5C5953] leading-relaxed">
                Перед покупкою можна звернутися за телефоном або в Instagram{' '}
                <a
                  href={AQUASTYLE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1C1B19] font-medium underline underline-offset-4 hover:text-[#8F6E38]"
                >
                  {AQUASTYLE_CONFIG.instagramHandle}
                </a>
                , щоб уточнити актуальні розміри тумб, варіанти покриттів (хром, чорний матовий,
                графіт, матове золото) та наявність потрібної моделі.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white border border-[#DDD7CC] p-6 space-y-2.5 rounded-[2px]">
                <span className="text-xs font-mono text-[#8F6E38]">01</span>
                <h3 className="font-editorial text-xl font-semibold text-[#1C1B19]">
                  Актуальні покриття
                </h3>
                <p className="text-xs sm:text-sm text-[#5C5953] leading-relaxed">
                  Моделі в класичному хромі, нержавіючій сталі, графіті (GunGrey), чорному матовому
                  та матовому золоті.
                </p>
              </div>

              <div className="bg-white border border-[#DDD7CC] p-6 space-y-2.5 rounded-[2px]">
                <span className="text-xs font-mono text-[#8F6E38]">02</span>
                <h3 className="font-editorial text-xl font-semibold text-[#1C1B19]">
                  Комплектні рішення
                </h3>
                <p className="text-xs sm:text-sm text-[#5C5953] leading-relaxed">
                  Можливість підібрати в одному місці інсталяцію з унітазом, тумбу з раковиною,
                  дзеркало та сушку.
                </p>
              </div>

              <div className="bg-white border border-[#DDD7CC] p-6 space-y-2.5 rounded-[2px]">
                <span className="text-xs font-mono text-[#8F6E38]">03</span>
                <h3 className="font-editorial text-xl font-semibold text-[#1C1B19]">
                  Живий зв&apos;язок
                </h3>
                <p className="text-xs sm:text-sm text-[#5C5953] leading-relaxed">
                  Пряма консультація телефоном та регулярні відео- й фотоогляди новинок у профілі
                  магазину.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 9. ВІТРИНА INSTAGRAM @AQUASTYLE.CV ==================== */}
      <section aria-labelledby="instagram-heading" className="py-14 md:py-20 bg-[#ECE8E0]/65 border-t border-[#DDD7CC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.18em] text-[#8F6E38]">
                Instagram · {AQUASTYLE_CONFIG.instagramHandle}
              </p>
              <h2
                id="instagram-heading"
                className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1C1B19] leading-[1.1]"
              >
                Огляди та рубрики у профілі магазину
              </h2>
              <p className="text-sm text-[#5C5953]">
                Основні напрямки публікацій та збережених добірок профілю {AQUASTYLE_CONFIG.instagramProfileTitle}.
              </p>
            </div>

            <a
              href={AQUASTYLE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-[#1C1B19] hover:bg-[#312F2C] text-[#F7F5F0] text-xs sm:text-sm font-medium rounded-[2px] transition-colors shrink-0 w-fit"
            >
              <Instagram className="w-4 h-4 text-[#C9A86A]" strokeWidth={1.75} aria-hidden="true" />
              <span>Переглянути Instagram</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INSTAGRAM_SHOWCASE.map((card) => (
              <a
                key={card.id}
                href={AQUASTYLE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white border border-[#DDD7CC] hover:border-[#1C1B19] rounded-[2px] overflow-hidden flex flex-col transition-colors"
              >
                <div className="aspect-square bg-[#FAF9F6] border-b border-[#ECE8E0] overflow-hidden flex items-center justify-center p-4">
                  <img
                    src={card.image}
                    alt={card.title}
                    width={460}
                    height={460}
                    loading="lazy"
                    className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#8F6E38] block">
                      {card.rubric}
                    </span>
                    <h3 className="text-sm font-semibold text-[#1C1B19] group-hover:text-[#8F6E38] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#5C5953] leading-relaxed">{card.note}</p>
                  </div>
                  <span className="text-xs font-medium text-[#1C1B19] inline-flex items-center gap-1">
                    <span>Відкрити профіль</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#8F6E38]" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 10. КОНТАКТИ ТА КАРТА ==================== */}
      <section id="contacts" aria-labelledby="contacts-heading" className="py-14 md:py-20 bg-[#F7F5F0] border-t border-[#DDD7CC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 bg-white border border-[#DDD7CC] p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8 rounded-[2px]">
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#8F6E38]">Контакти</p>
                  <h2
                    id="contacts-heading"
                    className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1C1B19]"
                  >
                    Зв&apos;яжіться з AquaStyle
                  </h2>
                </div>

                <div className="space-y-5 pt-2">
                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#8F6E38] shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                    <div>
                      <span className="text-xs uppercase tracking-[0.12em] text-[#5C5953] block">
                        Телефон для консультацій
                      </span>
                      <a
                        href={AQUASTYLE_CONFIG.phoneHref}
                        className="text-xl font-semibold text-[#1C1B19] hover:text-[#8F6E38] transition-colors mt-0.5 inline-block"
                      >
                        {AQUASTYLE_CONFIG.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Instagram className="w-5 h-5 text-[#8F6E38] shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                    <div>
                      <span className="text-xs uppercase tracking-[0.12em] text-[#5C5953] block">
                        Instagram
                      </span>
                      <a
                        href={AQUASTYLE_CONFIG.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-medium text-[#1C1B19] hover:text-[#8F6E38] underline underline-offset-4 mt-0.5 inline-block"
                      >
                        {AQUASTYLE_CONFIG.instagramHandle}
                      </a>
                    </div>
                  </div>

                  {AQUASTYLE_CONFIG.showVerifiedLocationDetails && (
                    <>
                      <div className="flex items-start gap-3.5">
                        <MapPin className="w-5 h-5 text-[#8F6E38] shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                        <div>
                          <span className="text-xs uppercase tracking-[0.12em] text-[#5C5953] block">
                            Локація у Чернівцях
                          </span>
                          <p className="text-sm font-medium text-[#1C1B19] mt-0.5">
                            {AQUASTYLE_CONFIG.addressLine}
                          </p>
                          {AQUASTYLE_CONFIG.venueDetail && (
                            <p className="text-xs text-[#5C5953] mt-0.5">
                              {AQUASTYLE_CONFIG.venueDetail}
                            </p>
                          )}
                        </div>
                      </div>

                      {AQUASTYLE_CONFIG.scheduleLines.length > 0 && (
                        <div className="flex items-start gap-3.5">
                          <Clock className="w-5 h-5 text-[#8F6E38] shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                          <div>
                            <span className="text-xs uppercase tracking-[0.12em] text-[#5C5953] block">
                              Графік роботи (за Google Maps)
                            </span>
                            <ul className="mt-1 space-y-0.5 text-sm text-[#1C1B19]">
                              {AQUASTYLE_CONFIG.scheduleLines.map((line) => (
                                <li key={line.days} className="flex items-center gap-2">
                                  <span className="text-[#5C5953]">{line.days}:</span>
                                  <span className="font-medium">{line.hours}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#ECE8E0]">
                <a
                  href={AQUASTYLE_CONFIG.phoneHref}
                  className="h-12 px-4 bg-[#1C1B19] hover:bg-[#312F2C] text-[#F7F5F0] text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 rounded-[2px] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C9A86A]" strokeWidth={1.75} aria-hidden="true" />
                  <span>Зателефонувати</span>
                </a>

                <a
                  href={AQUASTYLE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 px-4 bg-white border border-[#1C1B19] hover:bg-[#ECE8E0]/60 text-[#1C1B19] text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 rounded-[2px] transition-colors"
                >
                  <Navigation className="w-4 h-4 text-[#8F6E38]" strokeWidth={1.75} aria-hidden="true" />
                  <span>Прокласти маршрут</span>
                </a>
              </div>
            </div>

            {/* Вбудована карта за перевіреними координатами Google Maps (48.3103996, 25.9649995) */}
            <div className="lg:col-span-7 bg-white border border-[#DDD7CC] p-2 rounded-[2px] min-h-[340px] flex flex-col">
              {AQUASTYLE_CONFIG.showVerifiedLocationDetails && AQUASTYLE_CONFIG.coordinates ? (
                <iframe
                  title="Карта розташування магазину AquaStyle у Чернівцях"
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${AQUASTYLE_CONFIG.coordinates.lng - 0.008}%2C${AQUASTYLE_CONFIG.coordinates.lat - 0.005}%2C${AQUASTYLE_CONFIG.coordinates.lng + 0.008}%2C${AQUASTYLE_CONFIG.coordinates.lat + 0.005}&layer=mapnik&marker=${AQUASTYLE_CONFIG.coordinates.lat}%2C${AQUASTYLE_CONFIG.coordinates.lng}`}
                  className="w-full flex-1 min-h-[320px] border-0"
                  loading="lazy"
                />
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4 bg-[#FAF9F6]">
                  <MapPin className="w-8 h-8 text-[#8F6E38]" strokeWidth={1.5} aria-hidden="true" />
                  <p className="text-sm text-[#5C5953] max-w-sm">
                    Відкрийте точку магазину в Google Maps, щоб переглянути розташування та
                    прокласти маршрут по Чернівцях.
                  </p>
                  <a
                    href={AQUASTYLE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 h-11 px-5 bg-[#1C1B19] text-[#F7F5F0] text-xs font-medium rounded-[2px]"
                  >
                    <span>Відкрити в Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
