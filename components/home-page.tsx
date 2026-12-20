import Head from "next/head"
import SchemaMarkup from "@/components/schema-markup"
import { AnalyticsRuntime } from "@/components/analytics-runtime"
import { CookieConsentMarkup } from "@/components/cookie-consent-markup"
import { Navbar } from "@/components/navbar"
import { SnowfallScript } from "@/components/snowfall-script"
import { WebMcpScript } from "@/components/webmcp-script"
import { MobileBookingBar } from "@/components/mobile-booking-bar"
import { About } from "@/components/sections/About"
import { Contact } from "@/components/sections/Contact"
import { FAQ } from "@/components/sections/FAQ"
import { Footer } from "@/components/sections/Footer"
import { GalleryShell } from "@/components/sections/GalleryShell"
import { GiftCards } from "@/components/sections/GiftCards"
import { Hero } from "@/components/sections/Hero"
import { Services } from "@/components/sections/Services"
import { GoogleReviewsMarquee } from "@/components/sections/Testimonials"
import { defaultLanguage, getLanguageMeta, languages, translations, type Language } from "@/lib/i18n"
import type { ReviewsData } from "@/lib/bookio-reviews"
import type { ServiceData } from "@/lib/services"
import { siteConfig } from "@/lib/site-config"

type HomePageProps = {
  language: Language
  services: ServiceData[]
  reviewsData: ReviewsData
  showGiftCardPromo: boolean
}

const seoByLanguage: Record<Language, { title: string; description: string; ogLocale: string }> = {
  sk: {
    title: "Nechty Trnava – jemné gélové nechty a manikúra | diara manicure.",
    description:
      "Jemné gélové nechty v Trnave: prirodzený vzhľad, francúzska aj zdobenie. Fotky na inšpiráciu, 5,0 ★ na Google aj Bookio, voľné termíny online.",
    ogLocale: "sk_SK",
  },
  en: {
    title: "Gel nails and manicure in Trnava | diara manicure.",
    description:
      "Natural-looking gel nails and manicure in Trnava. See photos of our work, prices and free appointments online.",
    ogLocale: "en_US",
  },
  uk: {
    title: "Гелеві нігті та манікюр у Трнаві | diara manicure.",
    description:
      "Ніжні гелеві нігті та манікюр у Трнаві. Перегляньте фото наших робіт, ціни та вільні терміни онлайн.",
    ogLocale: "uk_UA",
  },
  sr: {
    title: "Gel nokti i manikir u Trnavi | diara manicure.",
    description:
      "Prirodni gel nokti i manikir u Trnavi. Pogledajte fotografije naših radova, cenovnik i slobodne termine online.",
    ogLocale: "sr_RS",
  },
}

function languagePath(language: Language) {
  return language === defaultLanguage ? "" : `/${language}`
}

export function HomePage({ language, services, reviewsData, showGiftCardPromo }: HomePageProps) {
  const t = translations[language]
  const meta = getLanguageMeta(language)
  const seo = seoByLanguage[language]
  const path = languagePath(language)
  const canonicalUrl = `${siteConfig.baseUrl}${path}`
  // Bookio has sk, en and uk; Serbian visitors get English.
  const bookingUrl = siteConfig.bookingUrl.replace("lang=sk", `lang=${language === "sr" ? "en" : language}`)
  const socialImageUrl = `${siteConfig.baseUrl}/og-image.jpg?v=20260407`

  return (
    <>
      <Head>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta httpEquiv="content-language" content={meta.htmlLang} />
        <link rel="canonical" href={canonicalUrl} />
        {languages.map((item) => (
          <link
            key={item.code}
            rel="alternate"
            hrefLang={item.htmlLang}
            href={`${siteConfig.baseUrl}${languagePath(item.code)}`}
          />
        ))}
        <link rel="alternate" hrefLang="x-default" href={siteConfig.baseUrl} />
        <link rel="icon" href="/favicon.ico?v=dm-20260516-d" sizes="any" />
        <link rel="icon" href="/favicon.svg?v=dm-20260516-d" type="image/svg+xml" />
        <link rel="icon" href="/favicon.png?v=dm-20260516-d" sizes="180x180" type="image/png" />
        <link rel="apple-touch-icon" href="/favicon.png?v=dm-20260516-d" />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content={seo.ogLocale} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:site_name" content="diara manicure." />
        <meta property="og:image" content={socialImageUrl} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="diara manicure. - gélové nechty a manikúra v Trnave" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content={socialImageUrl} />
      </Head>
      <div className="min-h-screen bg-background pb-20 text-foreground selection:bg-primary/20 md:pb-0">
        <Navbar language={language} t={t} />

        <main id="main-content" tabIndex={-1}>
          <Hero bookingUrl={bookingUrl} t={t} showGiftCardPromo={showGiftCardPromo} />
          <Services services={services} bookingUrl={bookingUrl} t={t} />
          <GalleryShell t={t} />
          <GoogleReviewsMarquee t={t} reviewsData={reviewsData} />
          <About t={t} />
          <FAQ t={t} />
          <GiftCards t={t} />
          <Contact bookingUrl={bookingUrl} t={t} />
        </main>

        <Footer t={t} />
        <MobileBookingBar href={bookingUrl} label={t.hero.bookingCta} />
      </div>
      <SchemaMarkup />
      <WebMcpScript />
      <AnalyticsRuntime />
      <SnowfallScript />
      <CookieConsentMarkup t={t.cookie} />
    </>
  )
}
