import { fullAddress, openHours, siteConfig } from "@/lib/site-config"
import { servicePages, servicePageUrl, type ServicePage } from "@/lib/service-pages"
import { blogAuthor, blogPostUrl, blogPosts, formatBlogDate, type BlogPost } from "@/lib/blog-posts"

const homeMarkdown = `# diara manicure.

> Slovenské nechtové štúdio v Trnave.

diara manicure. je nechtové štúdio na Hospodárskej 53 v Trnave. Ponúka gélové nechty, gél lak, spevnenie prirodzených nechtov, manikúru a darčekové poukazy. Dodržiavame prísne hygienické normy, parkovanie je zdarma a rezervácia je dostupná online.

## Rýchle odkazy

- Rezervácia: ${siteConfig.bookingUrl}
- Darčekové poukazy: ${siteConfig.giftCardPageUrl}
- Kúpiť poukaz online: ${siteConfig.giftCardUrl}
- Telefón: ${siteConfig.phone}
- Messenger: ${siteConfig.messengerUrl}

## Kontakt

- Adresa: ${fullAddress}
- Otváracie hodiny: Po – Pia ${openHours}, cez víkend zatvorené
- Facebook: ${siteConfig.facebookUrl}
- Instagram: ${siteConfig.instagramUrl}

## Služby a ceny

- Nové gélové nechty: {price:nechtov - nové}, 2 h 20 min
- Doplnenie gélových nechtov: {price:nechtov - doplnenie}, 2 h
- Spevnenie prirodzených nechtov gélom: {price:spevnenie prirodzených}, 1 h 45 min
- Gélová báza a gél lak: {price:gélová báza}, 1 h 30 min
- Detailná suchá manikúra: {price:suchá manikúra}, 30 min
- Odstránenie gélových nechtov: {price:odstránenie gélových}, 35 min
- Živý cenník a zoznam služieb je dostupný na ${siteConfig.baseUrl}/api/services
- Dokumentácia API je na ${siteConfig.baseUrl}/docs/api

## Poznámky

- Rezervácia prebieha cez Bookio.
- Platba kartou je podporovaná.
- Parkovanie a káva sú zdarma.
`

const blogIndexMarkdown = `# Blog

Tipy, trendy a praktické odpovede o nechtoch od diara manicure. v Trnave.

## Články

${blogPosts.map((post, index) => `${index + 1}. [${post.shortTitle}](${blogPostUrl(post.slug)}) - ${post.description}`).join("\n")}
`

const blogPostMarkdown = (post: BlogPost) => `# ${post.title}

- Autor: ${blogAuthor}
- Publikované: ${formatBlogDate(post.published)}
- Aktualizované: ${formatBlogDate(post.modified)}
- Čas čítania: ${post.readMinutes} minút

${post.description}

## V skratke

${post.keyPoints.map((point) => `- ${point}`).join("\n")}

## Odkazy

- Celý článok: ${blogPostUrl(post.slug)}
- Objednanie: ${siteConfig.bookingUrl}
- Cenník: ${siteConfig.baseUrl}/#cennik
`

const giftCardsMarkdown = `# Darček pre ženu v Trnave

diara manicure. ponúka darčekové poukazy na manikúru, gél lak a gélové nechty v Trnave.
Poukaz je vhodný ako darček pre manželku, priateľku, mamu, sestru alebo kolegyňu z Trnavy a okolia.

## Dostupné hodnoty

- 40 €
- 50 €
- 100 €

## Ako to funguje

- Poukaz sa kupuje online cez Bookio.
- Platba prebieha kartou.
- Poukaz príde emailom.
- Pri objednávke je možné pridať osobné venovanie.

## Vhodné vyhľadávania

- darček pre ženu Trnava
- darček pre manželku Trnava
- darček pre priateľku Trnava
- darček pre mamu Trnava
- poukaz na manikúru Trnava
- poukaz na nechty Trnava

## Odkazy

- Informácie o poukazoch: ${siteConfig.giftCardPageUrl}
- Kúpiť poukaz online: ${siteConfig.giftCardUrl}
- Cenník služieb: ${siteConfig.baseUrl}/#cennik
`

// One line per question: a line with a price that is no longer in the price list is left out whole.
const servicePageMarkdown = (page: ServicePage) => `# ${page.title}

${page.intro}

- Salón: ${siteConfig.name}, ${fullAddress}
- Otváracie hodiny: Po – Pia ${openHours}, cez víkend zatvorené
- Rezervácia: ${siteConfig.bookingUrl}

${(page.details ?? []).map(({ title, text }) => `- **${title}:** ${text}`).join("\n")}

## Časté otázky

${page.faqs.map(({ question, answer }) => `- **${question}** ${answer}`).join("\n")}

## Odkazy

- Celá stránka: ${servicePageUrl(page.slug)}
- Cenník: ${siteConfig.baseUrl}/#cennik
`

const apiDocsMarkdown = `# Public API and Agent Discovery

## Base URL

${siteConfig.baseUrl}

## Public HTTP endpoints

- \`GET /api/services\` - live services and pricing
- \`GET /api/health\` - health status
- \`GET /.well-known/api-catalog\` - RFC 9727 API catalog
- \`GET /.well-known/agent-skills/index.json\` - agent skills index
- \`GET /.well-known/mcp/server-card.json\` - MCP server card
- \`POST /mcp\` - public MCP endpoint

## Authentication

The published HTTP endpoints are public and currently do not require OAuth or OIDC.

## Booking and contact

- Booking: ${siteConfig.bookingUrl}
- Gift cards: ${siteConfig.giftCardUrl}
- Phone: ${siteConfig.phone}
- Address: ${fullAddress}
`

const markdownByPath = new Map<string, string>([
  ["/", homeMarkdown],
  ["/blog", blogIndexMarkdown],
  ...blogPosts.map((post): [string, string] => [`/blog/${post.slug}`, blogPostMarkdown(post)]),
  ["/darcekove-poukazy", giftCardsMarkdown],
  ...servicePages.map((page): [string, string] => [`/sluzby/${page.slug}`, servicePageMarkdown(page)]),
  ["/docs/api", apiDocsMarkdown],
])

export function getMarkdownForPath(pathname: string) {
  return markdownByPath.get(pathname) ?? null
}

export function getMarkdownTokenEstimate(markdown: string) {
  return String(Math.max(1, Math.ceil(markdown.length / 4)))
}

export const supportedMarkdownPaths = Array.from(markdownByPath.keys())
