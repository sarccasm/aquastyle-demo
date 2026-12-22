# AquaStyle — Демосайт магазину сантехніки (м. Чернівці)

Сучасний адаптивний демосайт **AquaStyle** (магазин сантехніки та рішень для ванної кімнати у Чернівцях) поверх рушія **Payload CMS 3 + Next.js App Router + SQLite**.

- **Живе прев'ю (GitHub Pages):** https://sarccasm.github.io/aquastyle-demo/
- **Телефон магазину:** `067 851 4409` (`tel:+380678514409`)
- **Instagram:** [@aquastyle.cv](https://www.instagram.com/aquastyle.cv/)
- **Google Maps:** https://maps.app.goo.gl/Z8rfPcyEZEC9Sgwv6?g_st=ac

## Основні файли даних та дизайну

- `src/lib/aquastyle-data.ts` — єдиний конфігураційний файл контактів, адреси/графіка, категорій, ідей для ванної кімнати, рубрик Instagram та палітри покриттів.
- `data/products.csv` — демонстраційний каталог (19 прикладів позицій у 7 підтверджених категоріях, ціни «Уточнити ціну»).
- `src/components/store/AquaStyleShowroomClient.tsx` — головна вітрина шоуруму (перший екран, асиметрична сітка категорій, ідеї для ванної, допомога з комплектацією, про магазин, вітрина Instagram, контакти й карта).
- `src/components/store/CatalogInteractive.tsx` — демокаталог із пошуком, фільтрами (категорія, покриття, тип встановлення, бренд), порожнім станом та модальним переглядом моделі.
- `src/components/store/StoreShell.tsx` — шапка, футер, мобільне меню, компактна мобільна панель дій, список обраного (`localStorage`) з копіюванням переліку для консультації та вікно прямого зв'язку.

## Локальний запуск (повна версія з CRM/адмінкою)

```sh
npm ci
cp .env.example .env
npm run dev
```

- Вітрина: `http://localhost:3000/`
- Адмінка / CRM Payload CMS: `http://localhost:3000/panel-7h2q9k`
- Тести: `npm test`
- Перевірка типів: `npm run typecheck`

## Оновлення статичного прев'ю на GitHub Pages

```sh
DEMO_BASE_PATH=/aquastyle-demo node scripts/build-static-demo.mjs <тека-призначення> --clean
```

Далі вміст теки (разом із файлом `.nojekyll` для роздачі `_next/`) публікується в гілку `gh-pages`.
