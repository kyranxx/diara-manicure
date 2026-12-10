import { blogPostUrl, blogPosts } from "@/lib/blog-posts"
import { galleryImages } from "@/lib/gallery"
import { fullAddress, siteConfig } from "@/lib/site-config"

export const dynamic = "force-static"

// Built from the same data as the pages, so hours, posts and photo count cannot go stale.
const { baseUrl, bookingUrl } = siteConfig
const hours = `Po–Ne ${siteConfig.opens.replace(/^0/, "")}–${siteConfig.closes}`

const llmsTxt = `# ${siteConfig.name}

> Slovenský nechtový salón v Trnave. Gélové nechty, manikúra, darčekové poukazy. Zakladateľka ${siteConfig.ownerName}. Adresa: ${fullAddress}.

Vítame vás v našom salóne, kde sa staráme o krásu a zdravie vašich nechtov s láskou a profesionalitou. Dodržiavame prísne hygienické normy a pracujeme precízne. Parkovanie zdarma priamo pred vchodom. U nás môžete platiť aj kartou.

- Jazyk webu: Slovenčina (sk)
- Otváracie hodiny: ${hours}
- Rezervačný systém: Bookio (${bookingUrl})
- Telefón: ${siteConfig.phone}
- Facebook Messenger: ${siteConfig.messengerUrl}
- Instagram: ${siteConfig.instagramUrl}
- Facebook: ${siteConfig.facebookUrl}

## Služby a cenník

- [Cenník služieb](${baseUrl}/#cennik): Kompletný cenník služieb nechtového štúdia – gélové nechty, gél lak, klasická manikúra. Ceny sa načítavajú dynamicky z Google Sheets.
- [Pozrieť voľné termíny](${bookingUrl}): Online rezervácia termínu cez systém Bookio. Nezáväzná rezervácia.
- [Gélové nechty Trnava](${baseUrl}/sluzby/gelove-nechty-trnava): Sprievodca gélovou modeláciou vrátane jemných gélových nechtov, priebehom návštevy a starostlivosťou po návšteve.
- [Gél lak Trnava](${baseUrl}/sluzby/gel-lak-trnava): Informácie pre klientky, ktoré chcú prirodzenejší výsledok bez predlžovania.
- [Manikúra Trnava](${baseUrl}/sluzby/manikura-trnava): Suchá manikúra, úprava prirodzených nechtov a nechtového okolia.

## Galéria prác

- [Galéria gélových nechtov](${baseUrl}/galeria): Ukážky našej práce – ${galleryImages.length} fotografií gélových nechtov a nail artu z nášho štúdia v Trnave.

## O nás

- [O nás](${baseUrl}/#o-nas): ${siteConfig.ownerName}, zakladateľka diara manicure. Staráme sa o krásu a zdravie vašich nechtov s láskou a profesionalitou. Používame len najkvalitnejšie materiály a neustále sa vzdelávame v nových trendoch.

## Darčekové poukazy

- [Darčekové poukazy](${siteConfig.giftCardPageUrl}): Darčekový poukaz v Trnave na profesionálnu manikúru, gél lak a gélové nechty. Vhodné ako kozmetický poukaz, narodeninový darček, darček na meniny, darček pre manželku, priateľku, mamu, sestru alebo kolegyňu z Trnavy a okolia. Hodnoty 30 €, 40 €, 50 € a 100 €. Doručenie emailom.
- [Kúpiť poukaz online](${siteConfig.giftCardUrl}): Priamy odkaz na nákup darčekového poukazu cez Bookio.

## Kontakt a navigácia

- [Kde nás nájdete](${baseUrl}/#visit): Adresa – ${fullAddress}. Mapa s navigáciou. Vlastné parkovanie zdarma priamo pred vchodom.

## Časté otázky (FAQ)

- [Kde nájdem vaše nechtové štúdio v Trnave?](${baseUrl}/#faq): Náš salón diara manicure. Trnava sa nachádza na Hospodárskej 53. Máme vlastné parkovanie zdarma priamo pred vchodom.
- [Musím sa objednať telefonicky?](${baseUrl}/#faq): Nie, preferujeme online rezervácie. Kliknite na tlačidlo "Pozrieť voľné termíny" a vyberte si čas, ktorý vám vyhovuje. Objednanie na nechty trvá menej ako minútu.
- [Robíte aj iné služby ako gélové nechty?](${baseUrl}/#faq): Áno, špecializujeme sa na gélové nechty, ale v ponuke je aj gél lak a klasická manikúra Trnava.

## Blog

- [Blog](${baseUrl}/blog): Publikované tipy a články o gélových nechtoch, starostlivosti a výbere služby.
${blogPosts.map((post) => `- [${post.shortTitle}](${blogPostUrl(post.slug)}): ${post.description}`).join("\n")}
`

export function GET() {
  return new Response(llmsTxt, { headers: { "Content-Type": "text/plain; charset=UTF-8" } })
}
