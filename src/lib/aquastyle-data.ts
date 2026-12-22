/**
 * Окремий конфігураційний файл даних бренду AquaStyle (м. Чернівці).
 * Містить лише перевірені дані з наданого запиту, публічного профілю Instagram @aquastyle.cv
 * та наданого посилання Google Maps. Непідтверджені поля вимкнені або порожні — власник може
 * увімкнути чи доповнити їх у цьому файлі без правок компонентів.
 */

export interface AquaStyleContactConfig {
  brandName: string
  instagramProfileTitle: string
  monogramLogo: string
  tagline: string
  city: string
  /** Основний номер телефону (з запиту клієнта) */
  phoneDisplay: string
  phoneHref: string
  /** Посилання на Instagram та Google Maps */
  instagramUrl: string
  instagramHandle: string
  googleMapsUrl: string
  /**
   * Локація та графік із наданої точки Google Maps (вул. Калинівська, 13б, ТЦ «Добробут»).
   * Оскільки на самій картці Google Maps точка підписана як Lux Santehnika (з прив'язаним сайтом instagram.com/aquastyle.cv
   * та тим самим номером 067 851 4409), ці поля винесені з прапорцем `showVerifiedLocationDetails` для легкого уточнення з власником.
   */
  showVerifiedLocationDetails: boolean
  addressLine: string
  venueDetail: string
  scheduleLines: Array<{ days: string; hours: string }>
  coordinates: { lat: number; lng: number } | null
  email: string | null
}

export const AQUASTYLE_CONFIG: AquaStyleContactConfig = {
  brandName: 'AquaStyle',
  instagramProfileTitle: 'Aqua StyleCv',
  monogramLogo: '/assets/aquastyle/aquastyle-monogram.svg',
  tagline: 'Сантехніка та рішення для ванної кімнати · Чернівці',
  city: 'м. Чернівці',
  phoneDisplay: '067 851 4409',
  phoneHref: 'tel:+380678514409',
  instagramUrl: 'https://www.instagram.com/aquastyle.cv/',
  instagramHandle: '@aquastyle.cv',
  googleMapsUrl: 'https://maps.app.goo.gl/Z8rfPcyEZEC9Sgwv6?g_st=ac',
  showVerifiedLocationDetails: true,
  addressLine: 'м. Чернівці, вул. Калинівська, 13б',
  venueDetail: 'ТЦ «Добробут» (орієнтир за точкою Google Maps)',
  scheduleLines: [
    { days: 'Вівторок – Неділя', hours: '09:00 – 15:00' },
    { days: 'Понеділок', hours: 'Вихідний' },
  ],
  coordinates: { lat: 48.3103996, lng: 25.9649995 },
  email: null,
}

export interface ShowroomCategoryCard {
  slug: string
  filterMatchTitle: string
  title: string
  subtitle: string
  image: string
  aspectClass?: string
}

/**
 * Категорії узгоджені виключно з підтвердженими рубриками публічного профілю @aquastyle.cv:
 * «Змішувач», «Кухонний кран», «Мат золото», «Комплекти3в1», «Унітази», «Тумби», «Дзеркала», «Сушки Електро», «Сушки»
 * та видимими публікаціями (ванни, тумби з умивальниками, аксесуари). Без опалення чи басейнів.
 */
export const SHOWROOM_CATEGORIES: ShowroomCategoryCard[] = [
  {
    slug: 'zmishuvachi',
    filterMatchTitle: 'Змішувачі',
    title: 'Змішувачі для ванної та кухні',
    subtitle: 'Хром, графіт, чорний матовий, бронза та матове золото',
    image: '/assets/faucets/14188.jpg',
  },
  {
    slug: 'dushovi-systemy',
    filterMatchTitle: 'Душові системи',
    title: 'Душові системи',
    subtitle: 'Настінні душові колони, верхні та ручні лійки',
    image: '/assets/shower-system.jpg',
  },
  {
    slug: 'tumby-ta-umyvalnyky',
    filterMatchTitle: 'Тумби та умивальники',
    title: 'Тумби та умивальники',
    subtitle: 'Підвісні меблі для ванної кімнати та керамічні чаші',
    image: '/assets/vanity-basin.jpg',
  },
  {
    slug: 'unitazy-ta-instalyatsiyi',
    filterMatchTitle: 'Унітази та інсталяції',
    title: 'Унітази та комплекти 3-в-1',
    subtitle: 'Підвісна кераміка, приховані рами інсталяцій та клавіші',
    image: '/assets/toilet-wallhung.jpg',
  },
  {
    slug: 'vanny-ta-dushovi-ohorozhi',
    filterMatchTitle: 'Ванни та душові огорожі',
    title: 'Ванни та душові зони',
    subtitle: 'Окремостоячі й пристінні чаші та скляні перегородки',
    image: '/assets/bathtub-freestanding.jpg',
  },
  {
    slug: 'dzerkala',
    filterMatchTitle: 'Дзеркала',
    title: 'Дзеркала з LED-підсвіткою',
    subtitle: 'Круглі та прямокутні моделі з контурним світлом',
    image: '/assets/aquastyle/cat-vanity-mirror.jpg',
  },
  {
    slug: 'rushnykosushky-ta-aksesuary',
    filterMatchTitle: 'Рушникосушки та аксесуари',
    title: 'Рушникосушки та аксесуари',
    subtitle: 'Електричні сушки, тримачі та деталі щоденного комфорту',
    image: '/assets/towel-warmer.jpg',
  },
]

export interface BathroomIdeaItem {
  id: string
  eyebrow: string
  title: string
  materials: string
  description: string
  image: string
  suggestedFilterFinish?: string
}

/**
 * Ілюстративна інтер'єрна добірка поєднань матеріалів (чесно позначена як референси стилю,
 * а не власні реалізовані об'єкти).
 */
export const BATHROOM_IDEAS: BathroomIdeaItem[] = [
  {
    id: 'warm-light',
    eyebrow: '01 · Світлий камінь і кераміка',
    title: 'Світла ванна з теплими фактурами',
    materials: 'Матова біла кераміка · Теплий пісковик · Латунь / Матове золото',
    description:
      'Спокійна база зі світлого керамограніту та білої овальної чаші добре працює з теплими металевими акцентами — змішувачами й рушникосушками у відтінку латуні або матового золота.',
    image: '/assets/aquastyle/idea-compact.jpg',
    suggestedFilterFinish: 'Латунь',
  },
  {
    id: 'graphite-black',
    eyebrow: '02 · Контрастна графіка',
    title: 'Графіт і чорні матові акценти',
    materials: 'Темний сланець · Сатиноване скло · Чорний матовий метал',
    description:
      'Чіткі лінії чорних або графітових змішувачів, тонких профілів душової перегородки та підлогового виливу додають інтер’єру архітектурної зібраності без зайвого декору.',
    image: '/assets/aquastyle/idea-dark-accent.jpg',
    suggestedFilterFinish: 'Чорний матовий',
  },
  {
    id: 'natural-wood',
    eyebrow: '03 · Природна рівновага',
    title: 'Деревні фасади та спокійний сірий камінь',
    materials: 'Шпон дуба · Світло-сірий керамограніт · Хром або сатин',
    description:
      'Підвісна тумба з текстурою натурального дерева пом’якшує холодну плитку та скло, а дзеркало з м’якою контурною LED-підсвіткою підкреслює рельєф стіни.',
    image: '/assets/aquastyle/cat-bathtub-glass.jpg',
    suggestedFilterFinish: 'Хром',
  },
  {
    id: 'compact-space',
    eyebrow: '04 · Ергономіка невеликої площі',
    title: 'Продуманий компактний простір',
    materials: 'Прозоре скло Walk-in · Підвісна інсталяція · Настінний монтаж',
    description:
      'Підвісний унітаз на прихованій інсталяції, тумба над підлогою та прозора скляна душова зона звільняють підлогу й візуально розширюють невеликий санвузол.',
    image: '/assets/aquastyle/idea-warm-stone.jpg',
    suggestedFilterFinish: 'Білий',
  },
]

export interface InstagramTopicCard {
  id: string
  rubric: string
  title: string
  note: string
  image: string
}

/**
 * Статична вітрина підтверджених рубрик (Highlights та публікацій) із профілю @aquastyle.cv,
 * доступна без авторизації в Instagram.
 */
export const INSTAGRAM_SHOWCASE: InstagramTopicCard[] = [
  {
    id: 'ig-1',
    rubric: 'Рубрика профілю · Тумби та Дзеркала',
    title: 'Підвісні тумби з умивальниками та LED-дзеркала',
    note: 'Огляди комплектів меблів для ванної кімнати в різних розмірах.',
    image: '/assets/aquastyle/ig-vanity-led.jpg',
  },
  {
    id: 'ig-2',
    rubric: 'Рубрика профілю · Мат золото & Змішувачі',
    title: 'Змішувачі для ванної та кухонні крани',
    note: 'Добірки моделей у покриттях матове золото, графіт, чорний матовий і хром.',
    image: '/assets/faucets/11270.jpg',
  },
  {
    id: 'ig-3',
    rubric: 'Рубрика профілю · Комплекти 3в1 & Унітази',
    title: 'Інсталяції з підвісними унітазами',
    note: 'Готові комплекти прихованого монтажу з чашею та клавішею змиву.',
    image: '/assets/toilet-wallhung.jpg',
  },
  {
    id: 'ig-4',
    rubric: 'Рубрика профілю · Сушки Електро',
    title: 'Електричні та водяні рушникосушки',
    note: 'Моделі в чорному, білому, графітовому та золотистому виконанні.',
    image: '/assets/towel-warmer.jpg',
  },
]

export const FINISH_SWATCH_HEX: Record<string, string> = {
  Хром: '#D6D9DC',
  'Нержавіюча сталь': '#AEB3B8',
  Сатин: '#BFC3C6',
  'Чорний матовий': '#232220',
  Графіт: '#525558',
  'Графіт (GunGrey)': '#4C4F52',
  Латунь: '#B5945B',
  'Матове золото': '#C5A367',
  Золото: '#C9A86A',
  Бронза: '#8C6746',
  Мідь: '#A86544',
  Білий: '#F9F8F6',
  'Дуб натуральний': '#B8976E',
}

export function getFinishSwatchHex(name: string): string {
  return FINISH_SWATCH_HEX[name.trim()] ?? '#CFCAC2'
}

export function formatProductPriceLabel(price: number | null | undefined): string {
  if (!price || price <= 0) {
    return 'Уточнити ціну'
  }
  return `${price.toLocaleString('uk-UA', { maximumFractionDigits: 0 })} ₴`
}
