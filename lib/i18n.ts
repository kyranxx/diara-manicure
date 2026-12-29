import { openHours } from "@/lib/site-config"

export const languages = [
  { code: "sk", label: "Slovenčina", shortLabel: "SK", flag: "sk", htmlLang: "sk" },
  { code: "en", label: "English", shortLabel: "EN", flag: "gb", htmlLang: "en" },
  { code: "uk", label: "Українська", shortLabel: "UA", flag: "ua", htmlLang: "uk" },
  { code: "sr", label: "Srpski", shortLabel: "SR", flag: "rs", htmlLang: "sr-Latn" },
] as const

export type Language = (typeof languages)[number]["code"]

export const defaultLanguage = "sk" satisfies Language

const sk = {
  languageSwitcher: {
    label: "Jazyk stránky",
    changeTo: "Prepnúť jazyk na",
  },
  theme: {
    toggle: "Prepnúť tému",
  },
  nav: {
    skipToContent: "Preskočiť na hlavný obsah",
    openMenu: "Otvoriť menu",
    closeMenu: "Zavrieť menu",
    items: {
      services: "Cenník",
      giftCards: "Poukazy",
      gallery: "Galéria",
      faq: "FAQ",
      contact: "Kontakt",
      blog: "Blog",
    },
  },
  hero: {
    logoAlt: "Logo diara manicure.",
    titlePrefix: "Jemné gélové nechty a manikúra v Trnave",
    titleBrand: "",
    subtitleMain: "Nechtové štúdio na Hospodárskej 53 v Trnave. Prirodzený vzhľad, francúzska manikúra aj jemné zdobenie. Termín si vyberiete online.",
    subtitleHighlight: "Slovenský nechtový salón.",
    newClientsBadge: "Prijímame nové klientky",
    bookingCta: "Pozrieť voľné termíny",
    cardPayment: "💳 U nás môžete platiť aj kartou",
    softReservation: "Nezáväzná rezervácia",
    parkingCoffee: "🅿️ Parkovanie a káva zdarma",
    hygieneStandards: "🧼 Prísne hygienické normy",
    giftCardsCta: "Darčekové poukazy",
    phoneLabel: "Rezervácie telefonicky",
    contactUsLabel: "Kontaktujte nás",
    messengerLabel: "Facebook Messenger",
    whatsappLabel: "WhatsApp",
    visitCta: "Kde nás nájdete",
    founderImageAlt: "Andrea Hečková - Zakladateľka Diara Manicure Trnava",
    qualityStart: "Našou prioritou sú",
    qualityHighlight: "kvalitné európske gély",
    qualityEnd: "a precízna práca.",
    conceptStart: "Nie sme expresný salón,",
    conceptHighlight: "na kvalite si dávame záležať",
    founderName: "Andrea Hečková",
  },
  services: {
    heading: "Cenník služieb",
    validFrom: "Cenník platný od 18.9.2026",
    intro:
      "Aktuálny cenník pre manikúru v Trnave, gélové nechty, gél lak a doplnenie nechtov. Po kliknutí na službu si môžete rovno pozrieť voľné termíny.",
    mostRequested: "Najžiadanejšie",
    unavailable: "Žiadne služby nie sú momentálne dostupné.",
  },
  gallery: {
    heading: "Nechty našich klientiek",
    description: "",
    categories: {
      french: "Francúzska manikúra",
      singleColor: "Jednofarebné",
      delicateArt: "Jemné zdobenie",
    },
    imageAltPrefix: "Gélové nechty Trnava - ukážka práce",
    openImageAria: "Otvoriť obrázok:",
    instagramCta: "Sledujte nás na Instagrame",
    fullGalleryCta: "Pozrieť celú galériu",
  },
  reviews: {
    eyebrow: "Google Maps recenzie",
    heading: "Čo hovoria klientky",
    description:
      "Výber zo skutočných recenzií, ktoré sme overili na Google Maps.",
    googleCta: "Pozrieť recenzie na Google Maps",
    writeReviewCta: "Napísať recenziu",
  },
  lightbox: {
    dialogLabel: "Prehliadač galérie",
    close: "Zavrieť",
    zoomIn: "Priblížiť",
    zoomOut: "Oddialiť",
    previous: "Predchádzajúci obrázok",
    next: "Nasledujúci obrázok",
  },
  about: {
    imageAlt: "Interiér salónu Diara Manicure",
    heading: "O nás",
    subheading: "Andrea Hečková & diara manicure.",
    paragraph1Start:
      "Vítame vás v našom nechtovom štúdiu v Trnave, kde sa staráme o krásu a zdravie vašich nechtov s láskou a profesionalitou. Ako zakladateľka",
    paragraph1End:
      "som si splnila sen o vytvorení miesta, kde sa každá klientka bude cítiť výnimočne.",
    paragraph2:
      "Používame len tie najkvalitnejšie materiály a neustále sa vzdelávame v nových trendoch, aby sme vám priniesli tú najlepšiu starostlivosť a najkrajšie nechty v Trnave.",
    founderLabel: "Zakladateľka",
  },
  faq: {
    titleLine1: "Časté otázky",
    titleLine2: "o našom nechtovom štúdiu",
    items: [
      {
        question: "Kde nájdem vaše nechtové štúdio v Trnave?",
        answer:
          "Nechtové štúdio diara manicure. nájdete v Trnave na Hospodárskej 53. Máme vlastné parkovanie zdarma priamo pred vchodom.",
      },
      {
        question: "Koľko stoja gélové nechty v Trnave?",
        answer:
          "Nové gélové nechty u nás stoja {price:nechtov - nové}, doplnenie {price:nechtov - doplnenie}, gélová báza s gél lakom {price:gélová báza} a suchá manikúra {price:suchá manikúra}. Pri gélových službách je detailná manikúra v cene.",
      },
      {
        question: "Kedy máte otvorené?",
        answer:
          `Od pondelka do piatka ${openHours}, cez víkend je zatvorené. Na nechty tak môžete prísť aj podvečer po práci.`,
      },
      {
        question: "Musím sa objednať telefonicky?",
        answer:
          "Nie, preferujeme online rezervácie. Kliknite na tlačidlo \"Pozrieť voľné termíny\" a vyberte si čas, ktorý vám vyhovuje. Objednanie na nechty trvá menej ako minútu.",
      },
      {
        question: "Robíte aj iné služby ako gélové nechty?",
        answer:
          "Áno, špecializujeme sa na gélové nechty, ale v ponuke je aj gél lak, spevnenie prirodzených nechtov a klasická manikúra.",
      },
      {
        question: "Robíte aj pánsku manikúru?",
        answer:
          "Áno, muži sú u nás vítaní. Detailná suchá manikúra zahŕňa čistenie nechtov, odstránenie kožičky, úpravu tvaru a olejček. Je bez lakovania a trvá približne 30 minút.",
      },
    ],
  },
  giftCards: {
    label: "Darčekové poukazy",
    heading: "Poukaz na manikúru v Trnave",
    description:
      "Hľadáte praktický darček pre mamu, sestru, priateľku či kolegyňu? Poukaz sa dá kúpiť online a doručiť emailom.",
    buyCta: "Kúpiť poukaz",
    moreInfoCta: "Viac informácií",
    delivery: "Doručenie emailom",
    imageAlt: "Darčekový poukaz Diara Manicure",
  },
  contact: {
    heading: "Kde nás nájdete",
    addressLabel: "Adresa",
    phoneLabel: "Telefón",
    hoursLabel: "Otváracie hodiny",
    hoursDays: "Po – Pia",
    bookingCta: "Pozrieť voľné termíny",
  },
  footer: {
    logoAlt: "Logo diara manicure.",
    tagline: "Nechtové štúdio a manikúra v Trnave",
    rights: "© 2026 diara manicure. Všetky práva vyhradené.",
    giftCards: "Darčekové poukazy",
    blog: "Blog",
    serviceGuides: "Služby",
    gelNails: "Gélové nechty",
    gelPolish: "Gél lak",
    manicure: "Manikúra",
    mensManicure: "Pánska manikúra",
    siteMap: "Mapa stránky",
    cookieSettings: "Nastavenia cookies",
  },
  cookie: {
    title: "Cookie nastavenia",
    summary: "Cookies používame iba na meranie a zlepšenie webu.",
    descriptionStart:
      "Používame súbory cookie na analýzu návštevnosti, zobrazenie personalizovaných reklám a zlepšenie vášho zážitku. Viac v",
    privacyLink: "Zásadách ochrany súkromia",
    reject: "Odmietnuť",
    essentialOnly: "Len nevyhnutné",
    acceptAll: "Prijať všetky",
    showDetails: "Zobraziť podrobnosti",
    hideDetails: "Skryť podrobnosti",
    details: [
      {
        title: "Nevyhnutné",
        description: "Prevádzkové cookies potrebné pre fungovanie stránky. Vždy aktívne.",
      },
      {
        title: "Analytické",
        description: "Google Analytics — anonymné štatistiky návštevnosti a správania. Microsoft Clarity — nahrávky správania a heatmapy.",
      },
      {
        title: "Marketingové",
        description: "Google Ads — sledovanie konverzií a personalizácia reklám.",
      },
    ],
  },
}

export type TranslationMessages = typeof sk

const en: TranslationMessages = {
  languageSwitcher: {
    label: "Page language",
    changeTo: "Switch language to",
  },
  theme: {
    toggle: "Toggle theme",
  },
  nav: {
    skipToContent: "Skip to main content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    items: {
      services: "Prices",
      giftCards: "Vouchers",
      gallery: "Gallery",
      faq: "FAQ",
      contact: "Contact",
      blog: "Blog",
    },
  },
  hero: {
    logoAlt: "diara manicure. logo",
    titlePrefix: "Gel nails and manicure in Trnava",
    titleBrand: "",
    subtitleMain: "Natural looks, French manicure and delicate nail art. Browse photos of our work and book online.",
    subtitleHighlight: "Slovak nail salon.",
    newClientsBadge: "Accepting new clients",
    bookingCta: "See available appointments",
    cardPayment: "💳 Card payment available",
    softReservation: "Non-binding reservation",
    parkingCoffee: "🅿️ Free parking and coffee",
    hygieneStandards: "🧼 Strict hygiene standards",
    giftCardsCta: "Gift vouchers",
    phoneLabel: "Phone reservations",
    contactUsLabel: "Contact us",
    messengerLabel: "Facebook Messenger",
    whatsappLabel: "WhatsApp",
    visitCta: "Where to find us",
    founderImageAlt: "Andrea Hečková - Founder of Diara Manicure Trnava",
    qualityStart: "Our priority is",
    qualityHighlight: "quality European gels",
    qualityEnd: "and precise work.",
    conceptStart: "We are not an express salon,",
    conceptHighlight: "we focus on quality",
    founderName: "Andrea Hečková",
  },
  services: {
    heading: "Service prices",
    validFrom: "Price list valid from 18 Sep 2026",
    intro:
      "Current prices for manicure in Trnava, gel nails, gel polish and nail refills. Click a service to view available appointments right away.",
    mostRequested: "Most requested",
    unavailable: "No services are currently available.",
  },
  gallery: {
    heading: "Nails of our clients",
    description: "",
    categories: {
      french: "French manicure",
      singleColor: "Single color",
      delicateArt: "Delicate nail art",
    },
    imageAltPrefix: "Gel nails Trnava - work example",
    openImageAria: "Open image:",
    instagramCta: "Follow us on Instagram",
    fullGalleryCta: "View the full gallery",
  },
  reviews: {
    eyebrow: "Google Maps reviews",
    heading: "What clients say",
    description:
      "A selection of real reviews verified on Google Maps.",
    googleCta: "View reviews on Google Maps",
    writeReviewCta: "Write a review",
  },
  lightbox: {
    dialogLabel: "Gallery viewer",
    close: "Close",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    previous: "Previous image",
    next: "Next image",
  },
  about: {
    imageAlt: "Interior of Diara Manicure salon",
    heading: "About us",
    subheading: "Andrea Hečková & diara manicure.",
    paragraph1Start:
      "Welcome to our salon, where we care for the beauty and health of your nails with love and professionalism. As the founder of",
    paragraph1End:
      "I fulfilled my dream of creating a place where every client feels special.",
    paragraph2:
      "We use only high-quality materials and keep learning new trends so we can bring you the best care and the most beautiful nails in Trnava.",
    founderLabel: "Founder",
  },
  faq: {
    titleLine1: "Frequently asked questions",
    titleLine2: "about our nail studio",
    items: [
      {
        question: "Where can I find your nail studio in Trnava?",
        answer:
          "Our diara manicure. Trnava salon is located at Hospodárska 53. We have free private parking directly in front of the entrance.",
      },
      {
        question: "How much do gel nails cost in Trnava?",
        answer:
          "A new set of gel nails costs {price:nechtov - nové}, a refill {price:nechtov - doplnenie}, gel polish on a gel base {price:gélová báza} and a dry manicure {price:suchá manikúra}. A detailed manicure is included in every gel service.",
      },
      {
        question: "When are you open?",
        answer:
          `Monday to Friday ${openHours}, closed on weekends. You can also come in the early evening after work.`,
      },
      {
        question: "Do I have to book by phone?",
        answer:
          "No, we prefer online reservations. Click \"See available appointments\" and choose a time that suits you. Booking your nail appointment takes less than a minute.",
      },
      {
        question: "Do you offer services other than gel nails?",
        answer:
          "Yes, we specialize in gel nails, and we also offer gel polish and classic manicure in Trnava.",
      },
      {
        question: "Do you do manicures for men?",
        answer:
          "Yes, men are welcome. Our detailed dry manicure includes nail cleaning, cuticle removal, shaping and cuticle oil. There is no polish and it takes about 30 minutes.",
      },
    ],
  },
  giftCards: {
    label: "Gift vouchers",
    heading: "Manicure voucher in Trnava",
    description:
      "Looking for a practical gift for your mum, sister, girlfriend or colleague? A voucher can be purchased online and delivered by email.",
    buyCta: "Buy voucher",
    moreInfoCta: "More information",
    delivery: "Email delivery",
    imageAlt: "Diara Manicure gift voucher",
  },
  contact: {
    heading: "Where to find us",
    addressLabel: "Address",
    phoneLabel: "Phone",
    hoursLabel: "Opening hours",
    hoursDays: "Mon – Fri",
    bookingCta: "See available appointments",
  },
  footer: {
    logoAlt: "diara manicure. logo",
    tagline: "Professional Nails & Manicure in Trnava",
    rights: "© 2026 diara manicure. All rights reserved.",
    giftCards: "Gift vouchers",
    blog: "Blog",
    serviceGuides: "Services",
    gelNails: "Gel nails",
    gelPolish: "Gel polish",
    manicure: "Manicure",
    mensManicure: "Men's manicure",
    siteMap: "Site map",
    cookieSettings: "Cookie settings",
  },
  cookie: {
    title: "Cookie settings",
    summary: "We use cookies to measure and improve the website.",
    descriptionStart:
      "We use cookies to analyze traffic, show personalized ads and improve your experience. More in the",
    privacyLink: "Privacy Policy",
    reject: "Reject",
    essentialOnly: "Essential only",
    acceptAll: "Accept all",
    showDetails: "Show details",
    hideDetails: "Hide details",
    details: [
      {
        title: "Essential",
        description: "Operational cookies needed for the website to work. Always active.",
      },
      {
        title: "Analytics",
        description: "Google Analytics - anonymous traffic and behavior statistics. Microsoft Clarity - behavior recordings and heatmaps.",
      },
      {
        title: "Marketing",
        description: "Google Ads - conversion tracking and ad personalization.",
      },
    ],
  },
}

const uk: TranslationMessages = {
  languageSwitcher: {
    label: "Мова сторінки",
    changeTo: "Перемкнути мову на",
  },
  theme: {
    toggle: "Перемкнути тему",
  },
  nav: {
    skipToContent: "Перейти до основного вмісту",
    openMenu: "Відкрити меню",
    closeMenu: "Закрити меню",
    items: {
      services: "Ціни",
      giftCards: "Сертифікати",
      gallery: "Галерея",
      faq: "FAQ",
      contact: "Контакт",
      blog: "Blog",
    },
  },
  hero: {
    logoAlt: "Логотип diara manicure.",
    titlePrefix: "Гелеві нігті та манікюр у Трнаві",
    titleBrand: "",
    subtitleMain: "Природний вигляд, французький манікюр і ніжний декор. Перегляньте фото наших робіт і запишіться онлайн.",
    subtitleHighlight: "Словацький нігтьовий салон.",
    newClientsBadge: "Приймаємо нових клієнток",
    bookingCta: "Переглянути вільні терміни",
    cardPayment: "💳 Можлива оплата карткою",
    softReservation: "Бронювання без зобов'язань",
    parkingCoffee: "🅿️ Безкоштовне паркування та кава",
    hygieneStandards: "🧼 Суворі гігієнічні стандарти",
    giftCardsCta: "Подарункові сертифікати",
    phoneLabel: "Бронювання телефоном",
    contactUsLabel: "Зв'яжіться з нами",
    messengerLabel: "Facebook Messenger",
    whatsappLabel: "WhatsApp",
    visitCta: "Де нас знайти",
    founderImageAlt: "Andrea Hečková - засновниця Diara Manicure Trnava",
    qualityStart: "Наш пріоритет -",
    qualityHighlight: "якісні європейські гелі",
    qualityEnd: "та точною роботою.",
    conceptStart: "Ми не експрес-салон,",
    conceptHighlight: "ми дбаємо про якість",
    founderName: "Andrea Hečková",
  },
  services: {
    heading: "Ціни на послуги",
    validFrom: "Прайс діє з 18.9.2026",
    intro:
      "Актуальні ціни на манікюр у Трнаві, гелеві нігті, гель-лак та корекцію нігтів. Натисніть на послугу, щоб одразу переглянути вільні терміни.",
    mostRequested: "Найпопулярніше",
    unavailable: "Наразі послуги недоступні.",
  },
  gallery: {
    heading: "Нігті наших клієнток",
    description: "",
    categories: {
      french: "Французький манікюр",
      singleColor: "Однотонні",
      delicateArt: "Ніжний дизайн",
    },
    imageAltPrefix: "Гелеві нігті Трнава - приклад роботи",
    openImageAria: "Відкрити зображення:",
    instagramCta: "Стежте за нами в Instagram",
    fullGalleryCta: "Переглянути всю галерею",
  },
  reviews: {
    eyebrow: "Відгуки Google Maps",
    heading: "Що кажуть клієнтки",
    description:
      "Добірка справжніх відгуків, перевірених у Google Maps.",
    googleCta: "Переглянути відгуки на Google Maps",
    writeReviewCta: "Написати відгук",
  },
  lightbox: {
    dialogLabel: "Перегляд галереї",
    close: "Закрити",
    zoomIn: "Збільшити",
    zoomOut: "Зменшити",
    previous: "Попереднє зображення",
    next: "Наступне зображення",
  },
  about: {
    imageAlt: "Інтер'єр салону Diara Manicure",
    heading: "Про нас",
    subheading: "Andrea Hečková & diara manicure.",
    paragraph1Start:
      "Ласкаво просимо до нашого салону, де ми з любов'ю та професійністю дбаємо про красу і здоров'я ваших нігтів. Як засновниця",
    paragraph1End:
      "я здійснила мрію створити місце, де кожна клієнтка почуватиметься особливою.",
    paragraph2:
      "Ми використовуємо лише якісні матеріали та постійно вивчаємо нові тренди, щоб дати вам найкращий догляд і найкрасивіші нігті у Трнаві.",
    founderLabel: "Засновниця",
  },
  faq: {
    titleLine1: "Часті запитання",
    titleLine2: "про нашу нігтьову студію",
    items: [
      {
        question: "Де знаходиться ваша нігтьова студія в Трнаві?",
        answer:
          "Наш салон diara manicure. Trnava знаходиться на Hospodárska 53. У нас є безкоштовне власне паркування прямо перед входом.",
      },
      {
        question: "Скільки коштують гелеві нігті в Трнаві?",
        answer:
          "Нові гелеві нігті коштують {price:nechtov - nové}, корекція {price:nechtov - doplnenie}, гель-лак на гелевій базі {price:gélová báza}, сухий манікюр {price:suchá manikúra}. Детальний манікюр входить у ціну кожної гелевої послуги.",
      },
      {
        question: "Коли ви працюєте?",
        answer:
          `З понеділка по п'ятницю ${openHours}, у вихідні зачинено. Можна прийти й надвечір після роботи.`,
      },
      {
        question: "Чи потрібно записуватися телефоном?",
        answer:
          "Ні, ми надаємо перевагу онлайн-бронюванню. Натисніть \"Переглянути вільні терміни\" і виберіть зручний час. Запис на нігті займає менше хвилини.",
      },
      {
        question: "Ви робите тільки гелеві нігті?",
        answer:
          "Так, ми спеціалізуємося на гелевих нігтях, але також пропонуємо гель-лак і класичний манікюр у Трнаві.",
      },
      {
        question: "Чи робите ви чоловічий манікюр?",
        answer:
          "Так, ми раді бачити й чоловіків. Детальний сухий манікюр включає чищення нігтів, видалення кутикули, надання форми та олійку для кутикули. Він без покриття лаком і триває приблизно 30 хвилин.",
      },
    ],
  },
  giftCards: {
    label: "Подарункові сертифікати",
    heading: "Сертифікат на манікюр у Трнаві",
    description:
      "Шукаєте практичний подарунок для мами, сестри, подруги чи колеги? Сертифікат можна купити онлайн і отримати на email.",
    buyCta: "Купити сертифікат",
    moreInfoCta: "Більше інформації",
    delivery: "Доставка email",
    imageAlt: "Подарунковий сертифікат Diara Manicure",
  },
  contact: {
    heading: "Де нас знайти",
    addressLabel: "Адреса",
    phoneLabel: "Телефон",
    hoursLabel: "Години роботи",
    hoursDays: "Пн – Пт",
    bookingCta: "Переглянути вільні терміни",
  },
  footer: {
    logoAlt: "Логотип diara manicure.",
    tagline: "Нігтьовий салон і манікюр у Трнаві",
    rights: "© 2026 diara manicure. Усі права захищено.",
    giftCards: "Подарункові сертифікати",
    blog: "Blog",
    serviceGuides: "Послуги",
    gelNails: "Гелеві нігті",
    gelPolish: "Гель-лак",
    manicure: "Манікюр",
    mensManicure: "Чоловічий манікюр",
    siteMap: "Карта сайту",
    cookieSettings: "Налаштування cookie",
  },
  cookie: {
    title: "Налаштування cookie",
    summary: "Ми використовуємо cookie для вимірювання та покращення сайту.",
    descriptionStart:
      "Ми використовуємо cookie для аналізу відвідуваності, показу персоналізованої реклами та покращення вашого досвіду. Більше в",
    privacyLink: "Політиці конфіденційності",
    reject: "Відхилити",
    essentialOnly: "Лише необхідні",
    acceptAll: "Прийняти всі",
    showDetails: "Показати деталі",
    hideDetails: "Сховати деталі",
    details: [
      {
        title: "Необхідні",
        description: "Операційні cookie, потрібні для роботи сайту. Завжди активні.",
      },
      {
        title: "Аналітичні",
        description: "Google Analytics - анонімна статистика відвідуваності та поведінки. Microsoft Clarity - записи поведінки та теплові карти.",
      },
      {
        title: "Маркетингові",
        description: "Google Ads - відстеження конверсій і персоналізація реклами.",
      },
    ],
  },
}

const sr: TranslationMessages = {
  languageSwitcher: {
    label: "Jezik stranice",
    changeTo: "Promeni jezik na",
  },
  theme: {
    toggle: "Promeni temu",
  },
  nav: {
    skipToContent: "Pređi na glavni sadržaj",
    openMenu: "Otvori meni",
    closeMenu: "Zatvori meni",
    items: {
      services: "Cenovnik",
      giftCards: "Vaučeri",
      gallery: "Galerija",
      faq: "FAQ",
      contact: "Kontakt",
      blog: "Blog",
    },
  },
  hero: {
    logoAlt: "Logo diara manicure.",
    titlePrefix: "Gel nokti i manikir u Trnavi",
    titleBrand: "",
    subtitleMain: "Prirodan izgled, francuski manikir i nežni ukrasi. Pogledajte fotografije naših radova i zakažite online.",
    subtitleHighlight: "Slovački salon za nokte.",
    newClientsBadge: "Primamo nove klijentkinje",
    bookingCta: "Pogledajte slobodne termine",
    cardPayment: "💳 Moguće plaćanje karticom",
    softReservation: "Neobavezujuća rezervacija",
    parkingCoffee: "🅿️ Besplatan parking i kafa",
    hygieneStandards: "🧼 Strogi higijenski standardi",
    giftCardsCta: "Poklon vaučeri",
    phoneLabel: "Rezervacije telefonom",
    contactUsLabel: "Kontaktirajte nas",
    messengerLabel: "Facebook Messenger",
    whatsappLabel: "WhatsApp",
    visitCta: "Gde nas možete naći",
    founderImageAlt: "Andrea Hečková - osnivačica Diara Manicure Trnava",
    qualityStart: "Naš prioritet su",
    qualityHighlight: "kvalitetni evropski gelovi",
    qualityEnd: "i preciznim radom.",
    conceptStart: "Nismo ekspresni salon,",
    conceptHighlight: "kvalitet nam je važan",
    founderName: "Andrea Hečková",
  },
  services: {
    heading: "Cenovnik usluga",
    validFrom: "Cenovnik važi od 18.9.2026",
    intro:
      "Aktuelni cenovnik za manikir u Trnavi, gel nokte, gel lak i dopunu noktiju. Kliknite na uslugu i odmah pogledajte slobodne termine.",
    mostRequested: "Najtraženije",
    unavailable: "Trenutno nema dostupnih usluga.",
  },
  gallery: {
    heading: "Nokti naših klijentkinja",
    description: "",
    categories: {
      french: "Francuski manikir",
      singleColor: "Jednobojni",
      delicateArt: "Nežna dekoracija",
    },
    imageAltPrefix: "Gel nokti Trnava - primer rada",
    openImageAria: "Otvori sliku:",
    instagramCta: "Pratite nas na Instagramu",
    fullGalleryCta: "Pogledajte celu galeriju",
  },
  reviews: {
    eyebrow: "Google Maps recenzije",
    heading: "Šta kažu klijentkinje",
    description:
      "Izbor stvarnih recenzija proverenih na Google Maps.",
    googleCta: "Pogledajte recenzije na Google Maps",
    writeReviewCta: "Napišite recenziju",
  },
  lightbox: {
    dialogLabel: "Pregled galerije",
    close: "Zatvori",
    zoomIn: "Uvećaj",
    zoomOut: "Umanji",
    previous: "Prethodna slika",
    next: "Sledeća slika",
  },
  about: {
    imageAlt: "Enterijer salona Diara Manicure",
    heading: "O nama",
    subheading: "Andrea Hečková & diara manicure.",
    paragraph1Start:
      "Dobro došli u naš salon, gde se s ljubavlju i profesionalnošću brinemo o lepoti i zdravlju vaših noktiju. Kao osnivačica",
    paragraph1End:
      "ispunila sam san da napravim mesto u kojem se svaka klijentkinja oseća posebno.",
    paragraph2:
      "Koristimo samo najkvalitetnije materijale i stalno učimo nove trendove kako bismo vam pružili najbolju negu i najlepše nokte u Trnavi.",
    founderLabel: "Osnivačica",
  },
  faq: {
    titleLine1: "Česta pitanja",
    titleLine2: "o našem studiju za nokte",
    items: [
      {
        question: "Gde se nalazi vaš studio za nokte u Trnavi?",
        answer:
          "Naš salon diara manicure. Trnava nalazi se na adresi Hospodárska 53. Imamo besplatan privatni parking direktno ispred ulaza.",
      },
      {
        question: "Koliko koštaju gel nokti u Trnavi?",
        answer:
          "Novi gel nokti koštaju {price:nechtov - nové}, korekcija {price:nechtov - doplnenie}, gel lak na gel bazi {price:gélová báza}, a suvi manikir {price:suchá manikúra}. Detaljan manikir je uključen u cenu svake gel usluge.",
      },
      {
        question: "Kada radite?",
        answer:
          `Od ponedeljka do petka ${openHours}, vikendom je zatvoreno. Možete doći i predveče posle posla.`,
      },
      {
        question: "Da li moram da zakažem telefonom?",
        answer:
          "Ne, preferiramo online rezervacije. Kliknite na \"Pogledajte slobodne termine\" i izaberite vreme koje vam odgovara. Zakazivanje traje manje od jednog minuta.",
      },
      {
        question: "Radite li i druge usluge osim gel noktiju?",
        answer:
          "Da, specijalizovani smo za gel nokte, a u ponudi su i gel lak i klasičan manikir u Trnavi.",
      },
      {
        question: "Radite li i muški manikir?",
        answer:
          "Da, i muškarci su dobrodošli. Detaljan suvi manikir obuhvata čišćenje noktiju, uklanjanje zanoktica, oblikovanje noktiju i ulje za zanoktice. Radi se bez lakiranja i traje oko 30 minuta.",
      },
    ],
  },
  giftCards: {
    label: "Poklon vaučeri",
    heading: "Vaučer za manikir u Trnavi",
    description:
      "Tražite praktičan poklon za mamu, sestru, devojku ili koleginicu? Vaučer možete kupiti online i dobiti emailom.",
    buyCta: "Kupi vaučer",
    moreInfoCta: "Više informacija",
    delivery: "Dostava emailom",
    imageAlt: "Poklon vaučer Diara Manicure",
  },
  contact: {
    heading: "Gde nas možete naći",
    addressLabel: "Adresa",
    phoneLabel: "Telefon",
    hoursLabel: "Radno vreme",
    hoursDays: "Pon – Pet",
    bookingCta: "Pogledajte slobodne termine",
  },
  footer: {
    logoAlt: "Logo diara manicure.",
    tagline: "Salon za nokte i manikir u Trnavi",
    rights: "© 2026 diara manicure. Sva prava zadržana.",
    giftCards: "Poklon vaučeri",
    blog: "Blog",
    serviceGuides: "Usluge",
    gelNails: "Gel nokti",
    gelPolish: "Gel lak",
    manicure: "Manikir",
    mensManicure: "Muški manikir",
    siteMap: "Mapa sajta",
    cookieSettings: "Podešavanja kolačića",
  },
  cookie: {
    title: "Podešavanja kolačića",
    summary: "Koristimo kolačiće za merenje i poboljšanje sajta.",
    descriptionStart:
      "Koristimo kolačiće za analizu poseta, prikaz personalizovanih oglasa i poboljšanje vašeg iskustva. Više u",
    privacyLink: "Politici privatnosti",
    reject: "Odbij",
    essentialOnly: "Samo neophodni",
    acceptAll: "Prihvati sve",
    showDetails: "Prikaži detalje",
    hideDetails: "Sakrij detalje",
    details: [
      {
        title: "Neophodni",
        description: "Operativni kolačići potrebni za rad stranice. Uvek aktivni.",
      },
      {
        title: "Analitički",
        description: "Google Analytics - anonimna statistika poseta i ponašanja. Microsoft Clarity - snimci ponašanja i heatmap analize.",
      },
      {
        title: "Marketing",
        description: "Google Ads - praćenje konverzija i personalizacija oglasa.",
      },
    ],
  },
}

export const translations: Record<Language, TranslationMessages> = {
  sk: sk,
  en: en,
  uk: uk,
  sr: sr,
}

export function getLanguageMeta(language: Language) {
  return languages.find((item) => item.code === language) ?? languages[0]
}
