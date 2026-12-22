'use client'

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

export interface CartItem {
  sku: string
  slug: string
  title: string
  price: number
  imageUrl: string
  color: string
  variantSku?: string
  stock?: number | null
  quantity: number
}

interface StoreContextValue {
  cart: CartItem[]
  wishlist: string[]
  compareList: string[]
  recentlyViewed: string[]
  isCartOpen: boolean
  isCheckoutOpen: boolean
  isCompareOpen: boolean
  isWishlistOpen: boolean
  isConsultOpen: boolean
  consultContextTitle: string | null
  toastMessage: string | null
  openCart: () => void
  closeCart: () => void
  openCheckout: () => void
  closeCheckout: () => void
  openCompare: () => void
  closeCompare: () => void
  openWishlist: () => void
  closeWishlist: () => void
  openConsult: (contextTitle?: string) => void
  closeConsult: () => void
  addToCart: (item: Omit<CartItem, 'quantity'>, qty?: number) => void
  updateCartQty: (sku: string, color: string, delta: number, variantSku?: string) => void
  removeFromCart: (sku: string, color: string, variantSku?: string) => void
  clearCart: () => void
  toggleWishlist: (sku: string) => void
  toggleCompare: (sku: string) => void
  trackRecentlyViewed: (sku: string) => void
  showToast: (msg: string) => void
}

const StoreContext = createContext<StoreContextValue | null>(null)

const STORAGE_KEYS = {
  cart: 'aquastyle_cms_cart_v1',
  wishlist: 'aquastyle_cms_wishlist_v1',
  compare: 'aquastyle_cms_compare_v1',
  recent: 'aquastyle_cms_recent_v1',
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [wishlist, setWishlist] = useState<string[]>([])
  const [compareList, setCompareList] = useState<string[]>([])
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([])
  const [hydrated, setHydrated] = useState(false)

  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [isCompareOpen, setIsCompareOpen] = useState(false)
  const [isWishlistOpen, setIsWishlistOpen] = useState(false)
  const [isConsultOpen, setIsConsultOpen] = useState(false)
  const [consultContextTitle, setConsultContextTitle] = useState<string | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(STORAGE_KEYS.cart)
      const savedWish = localStorage.getItem(STORAGE_KEYS.wishlist)
      const savedComp = localStorage.getItem(STORAGE_KEYS.compare)
      const savedRec = localStorage.getItem(STORAGE_KEYS.recent)

      if (savedCart) setCart(JSON.parse(savedCart))
      if (savedWish) setWishlist(JSON.parse(savedWish))
      if (savedComp) setCompareList(JSON.parse(savedComp))
      if (savedRec) setRecentlyViewed(JSON.parse(savedRec))
    } catch {}
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart))
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist))
      localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareList))
      localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(recentlyViewed))
    } catch {}
  }, [cart, wishlist, compareList, recentlyViewed, hydrated])

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev))
    }, 2600)
  }

  const matchesItem = (item: CartItem, sku: string, color: string, variantSku?: string) =>
    item.sku === sku && (variantSku ? item.variantSku === variantSku : !item.variantSku && item.color === color)

  const addToCart = (item: Omit<CartItem, 'quantity'>, qty = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((x) => matchesItem(x, item.sku, item.color, item.variantSku))
      const quantity = Math.min((prev[idx]?.quantity ?? 0) + qty, item.stock ?? Infinity)
      if (quantity < 1) return prev
      if (idx !== -1) {
        const copy = [...prev]
        copy[idx] = { ...item, quantity }
        return copy
      }
      return [...prev, { ...item, quantity }]
    })
    showToast(`Додано в кошик: ${item.title}`)
  }

  const updateCartQty = (sku: string, color: string, delta: number, variantSku?: string) => {
    setCart((prev) =>
      prev
        .map((x) =>
          matchesItem(x, sku, color, variantSku)
            ? { ...x, quantity: Math.min(x.quantity + delta, x.stock ?? Infinity) }
            : x,
        )
        .filter((x) => x.quantity > 0),
    )
  }

  const removeFromCart = (sku: string, color: string, variantSku?: string) => {
    setCart((prev) => prev.filter((x) => !matchesItem(x, sku, color, variantSku)))
  }

  const clearCart = () => setCart([])

  const toggleWishlist = (sku: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(sku)
      showToast(exists ? 'Видалено з обраного' : 'Додано в обране')
      return exists ? prev.filter((id) => id !== sku) : [...prev, sku]
    })
  }

  const toggleCompare = (sku: string) => {
    setCompareList((prev) => {
      if (prev.includes(sku)) {
        showToast('Прибрано з порівняння')
        return prev.filter((id) => id !== sku)
      }
      if (prev.length >= 4) {
        showToast('Максимум 4 товари для порівняння')
        return prev
      }
      showToast('Додано до порівняння характеристик')
      return [...prev, sku]
    })
  }

  const trackRecentlyViewed = (sku: string) => {
    setRecentlyViewed((prev) => [sku, ...prev.filter((id) => id !== sku)].slice(0, 10))
  }

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      compareList,
      recentlyViewed,
      isCartOpen,
      isCheckoutOpen,
      isCompareOpen,
      isWishlistOpen,
      isConsultOpen,
      consultContextTitle,
      toastMessage,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      openCheckout: () => {
        setIsCartOpen(false)
        setIsCheckoutOpen(true)
      },
      closeCheckout: () => setIsCheckoutOpen(false),
      openCompare: () => setIsCompareOpen(true),
      closeCompare: () => setIsCompareOpen(false),
      openWishlist: () => setIsWishlistOpen(true),
      closeWishlist: () => setIsWishlistOpen(false),
      openConsult: (contextTitle?: string) => {
        setConsultContextTitle(contextTitle ?? null)
        setIsConsultOpen(true)
      },
      closeConsult: () => setIsConsultOpen(false),
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      toggleWishlist,
      toggleCompare,
      trackRecentlyViewed,
      showToast,
    }),
    [cart, wishlist, compareList, recentlyViewed, isCartOpen, isCheckoutOpen, isCompareOpen, isWishlistOpen, isConsultOpen, consultContextTitle, toastMessage],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
