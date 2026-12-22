import {
  AQUASTYLE_CONFIG,
  FINISH_SWATCH_HEX,
  formatProductPriceLabel,
  getFinishSwatchHex,
} from './aquastyle-data.ts'

export const STORE_INFO = {
  brand: AQUASTYLE_CONFIG.brandName,
  tagline: AQUASTYLE_CONFIG.tagline,
  city: AQUASTYLE_CONFIG.city,
  address: AQUASTYLE_CONFIG.showVerifiedLocationDetails ? AQUASTYLE_CONFIG.addressLine : '',
  fullAddress: AQUASTYLE_CONFIG.showVerifiedLocationDetails ? AQUASTYLE_CONFIG.addressLine : AQUASTYLE_CONFIG.city,
  schedule: AQUASTYLE_CONFIG.showVerifiedLocationDetails
    ? AQUASTYLE_CONFIG.scheduleLines.map((s) => `${s.days}: ${s.hours}`).join(' · ')
    : '',
  phoneDisplay: AQUASTYLE_CONFIG.phoneDisplay,
  phoneHref: AQUASTYLE_CONFIG.phoneHref,
  email: AQUASTYLE_CONFIG.email ?? '',
  instagramUrl: AQUASTYLE_CONFIG.instagramUrl,
  instagramHandle: AQUASTYLE_CONFIG.instagramHandle,
  googleMapsUrl: AQUASTYLE_CONFIG.googleMapsUrl,
  coordinates: AQUASTYLE_CONFIG.coordinates ?? { lat: 48.3103996, lng: 25.9649995 },
} as const

export const OWNER_PAYMENT_DETAILS = {
  recipient: 'ДЕМО (оплата на сайті не підключена)',
  edrpou: '0000000000',
  iban: 'Уточнюйте реквізити у менеджера AquaStyle',
  bank: 'Демонстраційна версія',
  mfo: '000000',
  purpose: 'Демонстраційна версія сайту',
} as const

export const LEGAL_DRAFT_NOTICE = true

export const COLOR_SWATCHES: Record<string, string> = FINISH_SWATCH_HEX

export function getColorHex(colorName: string): string {
  return getFinishSwatchHex(colorName)
}

export function formatUah(amount: number): string {
  return formatProductPriceLabel(amount)
}

export function getStorePageUrl(prefix: '/c/' | '/product/', slug: string): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3005'
  return new URL(prefix + encodeURIComponent(slug), siteUrl).href
}
