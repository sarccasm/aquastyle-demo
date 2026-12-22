import type { Metadata } from 'next'
import React from 'react'
import { StoreProvider } from '@/components/store/StoreContext'
import { StoreShell } from '@/components/store/StoreShell'
import { AQUASTYLE_CONFIG } from '@/lib/aquastyle-data'
import { getStorefrontCatalogData } from '@/lib/catalog-queries'
import './globals.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3005'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'AquaStyle — Сантехніка та рішення для ванної кімнати у Чернівцях',
    template: '%s | AquaStyle Чернівці',
  },
  description:
    'Магазин сантехніки AquaStyle у Чернівцях: змішувачі для ванної та кухні, душові системи, тумби з умивальниками, дзеркала з LED-підсвіткою, унітази з інсталяціями та рушникосушки. Консультація: 067 851 4409.',
  icons: {
    icon: AQUASTYLE_CONFIG.monogramLogo,
  },
  openGraph: {
    type: 'website',
    locale: 'uk_UA',
    siteName: 'AquaStyle',
    title: 'AquaStyle — Сантехніка та рішення для ванної кімнати у Чернівцях',
    description:
      'Добірки змішувачів, душових систем, меблів для ванної кімнати, інсталяцій та дзеркал у Чернівцях. Зв’язок: 067 851 4409 та Instagram @aquastyle.cv.',
    images: [
      {
        url: '/assets/aquastyle/hero-showroom.jpg',
        width: 1400,
        height: 960,
        alt: 'AquaStyle — Сантехніка та рішення для ванної кімнати у Чернівцях',
      },
    ],
  },
}

export default async function StorefrontLayout({ children }: { children: React.ReactNode }) {
  const { products, categoryTree } = await getStorefrontCatalogData()

  return (
    <html lang="uk">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#8F6E38]/20">
        <StoreProvider>
          <StoreShell allProducts={products} categoryTree={categoryTree}>
            {children}
          </StoreShell>
        </StoreProvider>
      </body>
    </html>
  )
}
