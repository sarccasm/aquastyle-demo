'use client'

import {
  ArrowUpRight,
  Bookmark,
  Check,
  Copy,
  Instagram,
  MapPin,
  Menu,
  Phone,
  Scale,
  Trash2,
  X,
} from 'lucide-react'
import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'
import {
  AQUASTYLE_CONFIG,
  formatProductPriceLabel,
} from '@/lib/aquastyle-data'
import type { CategoryNode } from '@/lib/category-tree'
import type { StorefrontProduct } from '@/lib/catalog-queries'
import { useStore } from './StoreContext'

const NAV_LINKS = [
  { href: '/#catalog', label: 'Каталог' },
  { href: '/#ideas', label: 'Ідеї для ванної' },
  { href: '/#about', label: 'Про магазин' },
  { href: '/#contacts', label: 'Контакти' },
] as const

export function StoreShell({
  children,
  allProducts,
}: {
  children: React.ReactNode
  allProducts: StorefrontProduct[]
  categoryTree?: CategoryNode[]
}) {
  const {
    wishlist,
    compareList,
    isWishlistOpen,
    isCompareOpen,
    isConsultOpen,
    consultContextTitle,
    toastMessage,
    openWishlist,
    closeWishlist,
    openCompare,
    closeCompare,
    openConsult,
    closeConsult,
    toggleWishlist,
    toggleCompare,
    showToast,
  } = useStore()

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [copiedWishlist, setCopiedWishlist] = useState(false)

  const wishlistCloseRef = useRef<HTMLButtonElement>(null)
  const consultCloseRef = useRef<HTMLButtonElement>(null)
  const compareCloseRef = useRef<HTMLButtonElement>(null)
  const mobileCloseRef = useRef<HTMLButtonElement>(null)

  const wishedProducts = allProducts.filter((p) => wishlist.includes(p.sku))
  const comparedProducts = allProducts.filter((p) => compareList.includes(p.sku))

  // Закриття модальних вікон клавішею Escape та блокування прокрутки фону
  useEffect(() => {
    const anyOpen = isWishlistOpen || isConsultOpen || isCompareOpen || mobileMenuOpen
    if (!anyOpen) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isConsultOpen) closeConsult()
        else if (isWishlistOpen) closeWishlist()
        else if (isCompareOpen) closeCompare()
        else if (mobileMenuOpen) setMobileMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [
    isWishlistOpen,
    isConsultOpen,
    isCompareOpen,
    mobileMenuOpen,
    closeConsult,
    closeWishlist,
    closeCompare,
  ])

  // Перенесення фокусу у відкрите модальне вікно для доступності з клавіатури
  useEffect(() => {
    if (isWishlistOpen) wishlistCloseRef.current?.focus()
  }, [isWishlistOpen])

  useEffect(() => {
    if (isConsultOpen) consultCloseRef.current?.focus()
  }, [isConsultOpen])

  useEffect(() => {
    if (isCompareOpen) compareCloseRef.current?.focus()
  }, [isCompareOpen])

  useEffect(() => {
    if (mobileMenuOpen) mobileCloseRef.current?.focus()
  }, [mobileMenuOpen])

  const buildConsultationClipboardText = (): string => {
    const lines: string[] = ['Доброго дня! Цікавить підбір / наявність у AquaStyle:']
    if (consultContextTitle) {
      lines.push(`• ${consultContextTitle}`)
    }
    for (const item of wishedProducts) {
      if (item.title !== consultContextTitle) {
        const finishNote = item.colors.length ? ` (${item.colors.join(', ')})` : ''
        lines.push(`• ${item.title}${finishNote}`)
      }
    }
    return lines.join('\n')
  }

  const handleCopyWishlist = async () => {
    const text = buildConsultationClipboardText()
    try {
      await navigator.clipboard.writeText(text)
      setCopiedWishlist(true)
      showToast('Список скопійовано — вставте його у повідомлення в Instagram')
      setTimeout(() => setCopiedWishlist(false), 2400)
    } catch {
      showToast('Не вдалося скопіювати автоматично')
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#1C1B19] pb-16 md:pb-0">
      {/* Пропуск до основного вмісту для клавіатури */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#1C1B19] focus:text-[#F7F5F0] focus:text-sm"
      >
        Перейти до основного вмісту
      </a>

      {/* ==================== 1. ШАПКА САЙТУ ==================== */}
      <header className="sticky top-0 z-40 bg-[#F7F5F0]/95 backdrop-blur-sm border-b border-[#DDD7CC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 h-[68px] md:h-[76px] flex items-center justify-between gap-4">
          {/* Бренд AquaStyle з монограмою AS */}
          <Link
            href="/"
            className="inline-flex items-center gap-3 group shrink-0"
            aria-label="AquaStyle — на головну"
          >
            <img
              src={AQUASTYLE_CONFIG.monogramLogo}
              alt=""
              width={38}
              height={38}
              className="w-9 h-9 md:w-[38px] md:h-[38px] rounded-full shrink-0"
            />
            <div className="leading-none">
              <span className="font-editorial text-2xl md:text-[27px] font-semibold tracking-[0.02em] text-[#1C1B19] block">
                {AQUASTYLE_CONFIG.brandName}
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#5C5953] hidden sm:block mt-0.5">
                Чернівці · Сантехніка
              </span>
            </div>
          </Link>

          {/* Десктопна навігація */}
          <nav
            aria-label="Основна навігація"
            className="hidden lg:flex items-center gap-8 text-[14px] text-[#5C5953]"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-2 hover:text-[#1C1B19] transition-colors relative after:content-[''] after:absolute after:left-0 after:bottom-1 after:w-0 after:h-[1px] after:bg-[#8F6E38] hover:after:w-full after:transition-all"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Контакти, Обране, Порівняння та Кнопка допомоги */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={AQUASTYLE_CONFIG.phoneHref}
              className="hidden xl:inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-[#1C1B19] hover:text-[#8F6E38] transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#8F6E38]" strokeWidth={1.75} aria-hidden="true" />
              <span>{AQUASTYLE_CONFIG.phoneDisplay}</span>
            </a>

            {compareList.length > 0 && (
              <button
                type="button"
                onClick={openCompare}
                aria-label={`Порівняння товарів (${compareList.length})`}
                className="inline-flex items-center gap-1.5 h-10 px-3 border border-[#DDD7CC] bg-white hover:border-[#1C1B19] text-xs font-medium text-[#1C1B19] rounded-[2px] transition-colors"
              >
                <Scale className="w-3.5 h-3.5 text-[#8F6E38]" strokeWidth={1.75} aria-hidden="true" />
                <span className="hidden sm:inline">Порівняння</span>
                <span className="px-1.5 py-0.5 bg-[#ECE8E0] text-[#1C1B19] text-[11px] font-semibold">
                  {compareList.length}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={openWishlist}
              aria-label={`Обрані товари (${wishlist.length})`}
              className="inline-flex items-center gap-1.5 h-10 px-3 border border-[#DDD7CC] bg-white hover:border-[#1C1B19] text-xs font-medium text-[#1C1B19] rounded-[2px] transition-colors"
            >
              <Bookmark className="w-3.5 h-3.5 text-[#8F6E38]" strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden sm:inline">Обране</span>
              <span className="px-1.5 py-0.5 bg-[#ECE8E0] text-[#1C1B19] text-[11px] font-semibold">
                {wishlist.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => openConsult()}
              className="hidden sm:inline-flex items-center justify-center h-10 px-4 md:px-5 bg-[#1C1B19] hover:bg-[#312F2C] text-[#F7F5F0] text-xs md:text-[13px] font-medium tracking-[0.02em] rounded-[2px] transition-colors whitespace-nowrap"
            >
              Допомогти з вибором
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Відкрити меню навігації"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#DDD7CC] bg-white text-[#1C1B19] rounded-[2px]"
            >
              <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* ==================== ОСНОВНИЙ ВМІСТ ==================== */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* ==================== 11. ФУТЕР ==================== */}
      <footer className="bg-[#1C1B19] text-[#EAE5DC] border-t border-[#2E2C28]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#2E2C28]">
            <div className="md:col-span-5 space-y-4">
              <Link href="/" className="inline-flex items-center gap-3">
                <img
                  src={AQUASTYLE_CONFIG.monogramLogo}
                  alt=""
                  width={36}
                  height={36}
                  className="w-9 h-9 rounded-full shrink-0"
                />
                <span className="font-editorial text-2xl font-semibold text-[#F7F5F0]">
                  {AQUASTYLE_CONFIG.brandName}
                </span>
              </Link>
              <p className="text-sm text-[#B8B2A7] max-w-md leading-relaxed">
                Магазин сантехніки та рішень для ванної кімнати у Чернівцях. Змішувачі, душові
                системи, тумби з умивальниками, дзеркала з LED-підсвіткою, унітази з інсталяціями та
                рушникосушки.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-xs uppercase tracking-[0.16em] text-[#C9A86A]">Розділи</p>
              <ul className="space-y-2.5 text-sm text-[#D6D0C5]">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/katalog" className="hover:text-white transition-colors">
                    Увесь демокаталог
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="text-xs uppercase tracking-[0.16em] text-[#C9A86A]">Зв&apos;язок</p>
              <div className="space-y-2.5 text-sm">
                <a
                  href={AQUASTYLE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 text-[#F7F5F0] font-medium hover:text-[#C9A86A] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C9A86A]" strokeWidth={1.75} aria-hidden="true" />
                  <span>{AQUASTYLE_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={AQUASTYLE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#D6D0C5] hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#C9A86A]" strokeWidth={1.75} aria-hidden="true" />
                  <span>Instagram {AQUASTYLE_CONFIG.instagramHandle}</span>
                </a>
                {AQUASTYLE_CONFIG.showVerifiedLocationDetails && (
                  <a
                    href={AQUASTYLE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2 text-[#B8B2A7] hover:text-white transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-[#C9A86A] shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>{AQUASTYLE_CONFIG.addressLine}</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#9C968B]">
            <p>© {new Date().getFullYear()} {AQUASTYLE_CONFIG.brandName} · {AQUASTYLE_CONFIG.city}</p>
            <p className="inline-flex items-center gap-2 px-3 py-1 border border-[#35322D] bg-[#24221F] text-[#C9C3B8] rounded-[2px] w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C9A86A]" aria-hidden="true" />
              <span>Демонстраційна версія сайту · асортимент і ціни уточнюйте у магазині</span>
            </p>
          </div>
        </div>
      </footer>

      {/* ==================== КОМПАКТНА МОБІЛЬНА ПАНЕЛЬ ДІЙ ==================== */}
      <div
        aria-label="Швидкий зв'язок на мобільному"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#F7F5F0]/95 backdrop-blur border-t border-[#DDD7CC] px-3 py-2 grid grid-cols-2 gap-2"
      >
        <a
          href={AQUASTYLE_CONFIG.phoneHref}
          className="inline-flex items-center justify-center gap-2 h-11 bg-[#1C1B19] text-[#F7F5F0] text-xs font-medium rounded-[2px]"
        >
          <Phone className="w-3.5 h-3.5 text-[#C9A86A]" strokeWidth={1.8} aria-hidden="true" />
          <span>Зателефонувати</span>
        </a>
        <a
          href={AQUASTYLE_CONFIG.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 h-11 bg-white border border-[#1C1B19] text-[#1C1B19] text-xs font-medium rounded-[2px]"
        >
          <Instagram className="w-3.5 h-3.5 text-[#8F6E38]" strokeWidth={1.8} aria-hidden="true" />
          <span>Написати</span>
        </a>
      </div>

      {/* ==================== МОБІЛЬНЕ МЕНЮ ==================== */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Меню сайту AquaStyle"
          className="fixed inset-0 z-50 bg-black/45 flex justify-end lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-full max-w-xs bg-[#F7F5F0] h-full p-6 flex flex-col justify-between border-l border-[#DDD7CC]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-8">
              <div className="flex items-center justify-between pb-4 border-b border-[#DDD7CC]">
                <span className="font-editorial text-2xl font-semibold">
                  {AQUASTYLE_CONFIG.brandName}
                </span>
                <button
                  ref={mobileCloseRef}
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Закрити меню"
                  className="w-10 h-10 inline-flex items-center justify-center border border-[#DDD7CC] bg-white rounded-[2px]"
                >
                  <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Мобільна навігація" className="space-y-1">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-3 text-base font-medium text-[#1C1B19] border-b border-[#ECE8E0]"
                  >
                    {link.label}
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    openWishlist()
                  }}
                  className="w-full text-left py-3 text-base font-medium text-[#1C1B19] border-b border-[#ECE8E0] flex items-center justify-between"
                >
                  <span>Список обраного</span>
                  <span className="text-xs px-2 py-0.5 bg-[#ECE8E0]">{wishlist.length}</span>
                </button>
              </nav>
            </div>

            <div className="space-y-3 pt-6 border-t border-[#DDD7CC]">
              <a
                href={AQUASTYLE_CONFIG.phoneHref}
                className="flex items-center justify-center gap-2 w-full h-11 bg-[#1C1B19] text-[#F7F5F0] text-sm font-medium rounded-[2px]"
              >
                <Phone className="w-4 h-4 text-[#C9A86A]" strokeWidth={1.75} aria-hidden="true" />
                <span>{AQUASTYLE_CONFIG.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false)
                  openConsult()
                }}
                className="w-full h-11 border border-[#1C1B19] bg-white text-[#1C1B19] text-sm font-medium rounded-[2px]"
              >
                Допомогти з вибором
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== ВИСУВНИЙ СПИСОК ОБРАНОГО (З КОПІЮВАННЯМ ДЛЯ КОНСУЛЬТАЦІЇ) ==================== */}
      {isWishlistOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="wishlist-drawer-title"
          className="fixed inset-0 z-50 bg-black/45 flex justify-end"
          onClick={closeWishlist}
        >
          <div
            className="w-full max-w-md bg-[#F7F5F0] h-full flex flex-col border-l border-[#DDD7CC]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-[#DDD7CC] bg-white flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.15em] text-[#8F6E38]">
                  Ваша добірка для консультації
                </p>
                <h2 id="wishlist-drawer-title" className="font-editorial text-2xl font-semibold">
                  Обрані позиції ({wishedProducts.length})
                </h2>
              </div>
              <button
                ref={wishlistCloseRef}
                type="button"
                onClick={closeWishlist}
                aria-label="Закрити список обраного"
                className="w-10 h-10 inline-flex items-center justify-center border border-[#DDD7CC] bg-[#F7F5F0] hover:border-[#1C1B19] rounded-[2px]"
              >
                <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-3">
              {wishedProducts.length === 0 ? (
                <div className="py-14 text-center space-y-3">
                  <p className="text-sm text-[#5C5953]">
                    У списку обраного поки немає товарів.
                  </p>
                  <p className="text-xs text-[#5C5953] max-w-xs mx-auto leading-relaxed">
                    Зберігайте моделі з демокаталогу, щоб скопіювати перелік одним натисканням і
                    надіслати менеджеру AquaStyle для уточнення наявності й цін.
                  </p>
                </div>
              ) : (
                wishedProducts.map((item) => (
                  <div
                    key={item.sku}
                    className="flex items-center gap-3.5 p-3.5 bg-white border border-[#DDD7CC] rounded-[2px]"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      width={64}
                      height={64}
                      className="w-16 h-16 object-contain bg-[#F7F5F0] p-1.5 border border-[#ECE8E0] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeWishlist}
                        className="text-sm font-medium text-[#1C1B19] hover:text-[#8F6E38] line-clamp-2"
                      >
                        {item.title}
                      </Link>
                      {item.colors.length > 0 && (
                        <p className="text-xs text-[#5C5953] mt-0.5 truncate">
                          {item.colors.join(' · ')}
                        </p>
                      )}
                      <p className="text-xs font-medium text-[#8F6E38] mt-1">
                        {formatProductPriceLabel(item.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(item.sku)}
                      aria-label={`Видалити ${item.title} з обраного`}
                      className="w-9 h-9 inline-flex items-center justify-center text-[#5C5953] hover:text-[#1C1B19] border border-transparent hover:border-[#DDD7CC] rounded-[2px]"
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {wishedProducts.length > 0 && (
              <div className="p-6 bg-white border-t border-[#DDD7CC] space-y-2.5">
                <button
                  type="button"
                  onClick={handleCopyWishlist}
                  className="w-full h-11 px-4 bg-[#ECE8E0] hover:bg-[#E0DAD0] text-[#1C1B19] text-xs font-medium inline-flex items-center justify-center gap-2 rounded-[2px] transition-colors"
                >
                  {copiedWishlist ? (
                    <>
                      <Check className="w-4 h-4 text-[#8F6E38]" strokeWidth={2} aria-hidden="true" />
                      <span>Назви товарів скопійовано</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#8F6E38]" strokeWidth={1.75} aria-hidden="true" />
                      <span>Скопіювати список назв для консультації</span>
                    </>
                  )}
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={AQUASTYLE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 px-3 bg-[#1C1B19] hover:bg-[#312F2C] text-[#F7F5F0] text-xs font-medium inline-flex items-center justify-center gap-1.5 rounded-[2px] transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5 text-[#C9A86A]" strokeWidth={1.75} aria-hidden="true" />
                    <span>Написати в Direct</span>
                  </a>
                  <a
                    href={AQUASTYLE_CONFIG.phoneHref}
                    className="h-11 px-3 border border-[#1C1B19] hover:bg-[#F7F5F0] text-[#1C1B19] text-xs font-medium inline-flex items-center justify-center gap-1.5 rounded-[2px] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#8F6E38]" strokeWidth={1.75} aria-hidden="true" />
                    <span>Зателефонувати</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== МОДАЛЬНЕ ВІКНО ПРЯМОЇ КОНСУЛЬТАЦІЇ (БЕЗ ФЕЙКОВИХ ФОРМ) ==================== */}
      {isConsultOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="consult-modal-title"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={closeConsult}
        >
          <div
            className="w-full max-w-lg bg-[#F7F5F0] border border-[#DDD7CC] p-6 sm:p-8 rounded-[2px] space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DDD7CC]">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#8F6E38]">
                  Прямий зв&apos;язок із магазином
                </p>
                <h2 id="consult-modal-title" className="font-editorial text-2xl sm:text-3xl font-semibold mt-1">
                  Уточнити наявність та варіанти
                </h2>
              </div>
              <button
                ref={consultCloseRef}
                type="button"
                onClick={closeConsult}
                aria-label="Закрити вікно консультації"
                className="w-10 h-10 inline-flex items-center justify-center border border-[#DDD7CC] bg-white hover:border-[#1C1B19] rounded-[2px] shrink-0"
              >
                <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            {consultContextTitle && (
              <div className="p-3.5 bg-white border border-[#DDD7CC] text-xs space-y-1">
                <span className="text-[#5C5953] block">Обрана позиція:</span>
                <strong className="text-sm font-medium text-[#1C1B19] block">
                  {consultContextTitle}
                </strong>
              </div>
            )}

            <p className="text-sm text-[#5C5953] leading-relaxed">
              Надішліть у Direct фото вашої ванної кімнати, орієнтовні розміри або список потрібних
              позицій — або зателефонуйте, щоб одразу уточнити актуальні моделі та ціни у Чернівцях.
            </p>

            {(consultContextTitle || wishedProducts.length > 0) && (
              <div className="p-3.5 bg-[#ECE8E0]/70 border border-[#DDD7CC] space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#1C1B19]">
                    Підготовлений текст для повідомлення:
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyWishlist}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-[#DDD7CC] hover:border-[#1C1B19] text-xs font-medium rounded-[2px]"
                  >
                    <Copy className="w-3.5 h-3.5 text-[#8F6E38]" strokeWidth={1.75} aria-hidden="true" />
                    <span>{copiedWishlist ? 'Скопійовано' : 'Скопіювати'}</span>
                  </button>
                </div>
                <pre className="text-xs text-[#5C5953] whitespace-pre-wrap font-sans max-h-28 overflow-y-auto">
                  {buildConsultationClipboardText()}
                </pre>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-3">
              <a
                href={AQUASTYLE_CONFIG.phoneHref}
                className="h-12 px-4 bg-[#1C1B19] hover:bg-[#312F2C] text-[#F7F5F0] text-sm font-medium inline-flex items-center justify-center gap-2 rounded-[2px] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C9A86A]" strokeWidth={1.75} aria-hidden="true" />
                <span>{AQUASTYLE_CONFIG.phoneDisplay}</span>
              </a>

              <a
                href={AQUASTYLE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-4 bg-white border border-[#1C1B19] hover:bg-[#ECE8E0]/60 text-[#1C1B19] text-sm font-medium inline-flex items-center justify-center gap-2 rounded-[2px] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#8F6E38]" strokeWidth={1.75} aria-hidden="true" />
                <span>Instagram {AQUASTYLE_CONFIG.instagramHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>

            {AQUASTYLE_CONFIG.showVerifiedLocationDetails && (
              <div className="pt-3 border-t border-[#DDD7CC] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C5953]">
                <span>{AQUASTYLE_CONFIG.addressLine}</span>
                <a
                  href={AQUASTYLE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1C1B19] font-medium underline underline-offset-4 hover:text-[#8F6E38]"
                >
                  Прокласти маршрут →
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== МОДАЛЬНЕ ВІКНО ПОРІВНЯННЯ ХАРАКТЕРИСТИК ==================== */}
      {isCompareOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="compare-modal-title"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={closeCompare}
        >
          <div
            className="w-full max-w-5xl max-h-[88vh] overflow-auto bg-[#F7F5F0] border border-[#DDD7CC] p-6 sm:p-8 rounded-[2px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#DDD7CC]">
              <h2 id="compare-modal-title" className="font-editorial text-2xl sm:text-3xl font-semibold">
                Порівняння моделей ({comparedProducts.length})
              </h2>
              <button
                ref={compareCloseRef}
                type="button"
                onClick={closeCompare}
                aria-label="Закрити порівняння"
                className="w-10 h-10 inline-flex items-center justify-center border border-[#DDD7CC] bg-white rounded-[2px]"
              >
                <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            {comparedProducts.length === 0 ? (
              <p className="text-sm text-[#5C5953] py-10 text-center">
                Додайте 2–4 позиції з каталогу, щоб зіставити їхні параметри.
              </p>
            ) : (
              <div className="overflow-x-auto mt-5">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#DDD7CC]">
                      <th className="py-3 pr-4 text-[#5C5953] font-medium w-40">Параметр</th>
                      {comparedProducts.map((p) => (
                        <th key={p.sku} className="py-3 px-3 min-w-[190px] align-top">
                          <img
                            src={p.imageUrl}
                            alt={p.title}
                            width={80}
                            height={80}
                            className="w-20 h-20 object-contain mb-2 bg-white border border-[#DDD7CC] p-1.5"
                          />
                          <Link
                            href={`/product/${p.slug}`}
                            onClick={closeCompare}
                            className="font-medium text-[#1C1B19] hover:text-[#8F6E38] block"
                          >
                            {p.title}
                          </Link>
                          <div className="flex items-center justify-between mt-1.5">
                            <span className="text-xs text-[#8F6E38] font-medium">
                              {formatProductPriceLabel(p.price)}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleCompare(p.sku)}
                              className="text-[11px] text-[#5C5953] underline hover:text-[#1C1B19]"
                            >
                              Прибрати
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DDD7CC]">
                    {[
                      { label: 'Категорія', get: (p: StorefrontProduct) => p.categoryTitle },
                      {
                        label: 'Бренд / Добірка',
                        get: (p: StorefrontProduct) =>
                          p.brandTitle && p.brandTitle !== 'AquaStyle добірка' ? p.brandTitle : '—',
                      },
                      { label: 'Колір / Покриття', get: (p: StorefrontProduct) => p.colors.join(', ') || '—' },
                      { label: 'Тип встановлення', get: (p: StorefrontProduct) => p.mount || '—' },
                      { label: 'Матеріал', get: (p: StorefrontProduct) => p.material || '—' },
                    ].map((row) => (
                      <tr key={row.label}>
                        <td className="py-3 pr-4 font-medium text-[#5C5953]">{row.label}</td>
                        {comparedProducts.map((p) => (
                          <td key={p.sku} className="py-3 px-3 text-[#1C1B19]">
                            {row.get(p)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* СПОВІЩЕННЯ */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 md:bottom-6 right-4 md:right-6 z-50 px-4 py-3 bg-[#1C1B19] text-[#F7F5F0] border border-[#8F6E38]/60 text-xs sm:text-sm rounded-[2px]"
        >
          {toastMessage}
        </div>
      )}
    </div>
  )
}
