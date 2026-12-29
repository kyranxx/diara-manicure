import fs from "node:fs"
import path from "node:path"

const root = process.cwd()
const baseUrl = "https://www.diaramanicure.sk"

function readBuiltFile(relativePath) {
  const fullPath = path.join(root, relativePath)
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing built file: ${relativePath}`)
  }
  return fs.readFileSync(fullPath, "utf8")
}

function expectIncludes(haystack, needle, label) {
  if (!haystack.includes(needle)) {
    throw new Error(`${label}: expected to find ${needle}`)
  }
}

function expectNotIncludes(haystack, needle, label) {
  if (haystack.includes(needle)) {
    throw new Error(`${label}: expected not to find ${needle}`)
  }
}

function expectCanonical(html, url, label) {
  expectIncludes(html, `<link rel="canonical" href="${url}"`, label)
}

function expectOgUrl(html, url, label) {
  expectIncludes(html, `<meta property="og:url" content="${url}"`, label)
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function expectTitle(html, title, label) {
  const pattern = new RegExp(`<title(?:\\s[^>]*)?>${escapeRegExp(title)}</title>`)
  if (!pattern.test(html)) {
    throw new Error(`${label}: expected title ${title}`)
  }
}

function expectMatchCount(html, pattern, expected, label) {
  const count = (html.match(pattern) ?? []).length
  if (count !== expected) {
    throw new Error(`${label}: expected ${expected}, found ${count}`)
  }
}

function visibleWordCount(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
}

const navbarSource = fs.readFileSync(path.join(root, "components/navbar.tsx"), "utf8")
expectIncludes(navbarSource, "<details", "language switcher stays collapsed by default")
expectNotIncludes(navbarSource, "manicure.</span>", "navbar has no wordmark (the hero logo carries the brand)")
expectNotIncludes(navbarSource, "winter-decor", "navbar has no seasonal SVG decorations")

const home = readBuiltFile(".next/server/pages/index.html")
expectTitle(home, "Nechty Trnava – jemné gélové nechty a manikúra | diara manicure.", "home Slovak title with brand")
expectNotIncludes(home, "name=\"keywords\"", "home has no keyword meta")
expectNotIncludes(home, "\"Nechty Trnava\"", "salon schema has no keyword alternate names")
expectIncludes(home, "application/ld+json", "home JSON-LD")
expectIncludes(home, "NailSalon", "home LocalBusiness schema")
expectIncludes(home, "#beautysalon", "home stable business id")
expectNotIncludes(home, "Nail Studio Trnava", "home schema has no English keyword alias")
expectNotIncludes(home, "Nails Trnava služby", "home Slovak description avoids mixed English copy")
expectNotIncludes(home, "Professional Nails &amp; Manicure in Trnava", "home Slovak footer tagline")
expectNotIncludes(home, "najkrajšie nails v Trnave", "home Slovak about copy")
expectIncludes(home, 'href="/galeria"', "home links to full gallery page")
expectIncludes(home, `content="${baseUrl}/og-image.jpg?v=20260407"`, "home social images use absolute URLs")
expectIncludes(home, 'href="#main-content"', "home exposes a skip link")
expectIncludes(home, '<main id="main-content" tabindex="-1">', "home skip link has a focusable target")
expectMatchCount(home, /<h1\b/gi, 1, "home has one H1")

const blog = readBuiltFile(".next/server/app/blog.html")
expectTitle(blog, "Blog o nechtoch v Trnave", "blog title")
expectCanonical(blog, `${baseUrl}/blog`, "blog canonical")
expectOgUrl(blog, `${baseUrl}/blog`, "blog og:url")
expectIncludes(blog, "CollectionPage", "blog collection schema")
expectIncludes(blog, "BreadcrumbList", "blog breadcrumb schema")
if (visibleWordCount(blog) < 170) {
  throw new Error("blog content: expected at least 170 visible words")
}

const articles = [
  {
    file: ".next/server/app/blog/vianocne-nechty-2026.html",
    url: `${baseUrl}/blog/vianocne-nechty-2026`,
    title: "Vianočné nechty 2026: nápady na sviatky | diara manicure.",
  },
  {
    file: ".next/server/app/blog/ako-dlho-vydrzia-gelove-nechty.html",
    url: `${baseUrl}/blog/ako-dlho-vydrzia-gelove-nechty`,
    title: "Ako dlho vydržia gélové nechty? | diara manicure.",
  },
  {
    file: ".next/server/app/blog/rozdiel-gel-lak-gelova-modelacia.html",
    url: `${baseUrl}/blog/rozdiel-gel-lak-gelova-modelacia`,
    title: "Gél lak alebo gélová modelácia? | diara manicure.",
  },
]

for (const article of articles) {
  const html = readBuiltFile(article.file)
  expectTitle(html, article.title, article.url)
  expectCanonical(html, article.url, article.url)
  expectOgUrl(html, article.url, article.url)
  expectIncludes(html, "Article", `${article.url} Article schema`)
  expectIncludes(html, "BreadcrumbList", `${article.url} breadcrumb schema`)
  expectNotIncludes(html, `<link rel="canonical" href="${baseUrl}"`, `${article.url} no home canonical`)
}

const giftCard = readBuiltFile(".next/server/app/darcekove-poukazy.html")
expectCanonical(giftCard, `${baseUrl}/darcekove-poukazy`, "gift card canonical")
expectOgUrl(giftCard, `${baseUrl}/darcekove-poukazy`, "gift card og:url")
expectIncludes(giftCard, '<meta name="twitter:title" content="Darčekový poukaz na nechty Trnava | diara manicure."', "gift card twitter title")
expectIncludes(giftCard, "darcekovy-poukaz-na-nechty-trnava.jpg", "gift card uses SEO image filename")
expectIncludes(giftCard, "utm_campaign=darcekove_poukazy", "gift card outbound links carry campaign attribution")
expectIncludes(giftCard, "Darčekový poukaz od 40", "gift card has sticky buy bar copy")
expectIncludes(giftCard, "gift_card_sticky_bar", "gift card has sticky buy bar tracking source")
expectIncludes(giftCard, "Kúpiť poukaz teraz", "gift card hero has prominent buy button")
expectIncludes(giftCard, "Darčekový poukaz v Trnave na nechty a manikúru", "gift card H1 targets voucher plus local service")
expectIncludes(giftCard, "kozmetický poukaz", "gift card targets beauty voucher")
expectIncludes(giftCard, "darčekový poukaz na nechty", "gift card targets voucher for nails")
expectIncludes(giftCard, "poukaz na nechty v Trnave", "gift card targets local nail voucher")
expectIncludes(giftCard, "poukaz na manikúru Trnava", "gift card targets local manicure voucher")
expectIncludes(giftCard, "darček pre ženu Trnava a okolie", "gift card targets nearby gift search")
expectIncludes(giftCard, "Narodeninový darček pre ženu", "gift card targets birthday gift intent")
expectIncludes(giftCard, "Darček na meniny pre ženu", "gift card targets name-day gift intent")
expectIncludes(giftCard, "Darček pre kolegyňu", "gift card targets colleague gift intent")
expectIncludes(giftCard, "darček pre manželku", "gift card targets wife gift intent")
expectIncludes(giftCard, "darček pre priateľku", "gift card targets girlfriend gift intent")
expectIncludes(giftCard, "Hlohovca", "gift card mentions nearby towns")
expectIncludes(giftCard, "Serede", "gift card mentions nearby towns")
expectIncludes(giftCard, "Najjednoduchšia voľba: poukaz 50", "gift card recommends one simple value")
expectIncludes(giftCard, "Vyberte hodnotu, zaplaťte kartou a poukaz príde emailom", "gift card explains fast purchase flow")
expectNotIncludes(home, "Najjednoduchšia voľba: poukaz 50", "home does not carry gift-card buyer copy")


const galleryLanding = readBuiltFile(".next/server/app/galeria.html")
expectTitle(galleryLanding, "Gélové nechty obrázky: 110 inšpirácií z Trnavy", "gallery title")
expectCanonical(galleryLanding, `${baseUrl}/galeria`, "gallery canonical")
expectOgUrl(galleryLanding, `${baseUrl}/galeria`, "gallery og:url")
expectIncludes(galleryLanding, "ImageGallery", "gallery ImageGallery schema")
expectIncludes(galleryLanding, "gelove-nechty-trnava-gallery-76.jpg", "gallery includes newest image")

const servicePages = [
  {
    file: ".next/server/app/sluzby/gelove-nechty-trnava.html",
    url: `${baseUrl}/sluzby/gelove-nechty-trnava`,
    title: "Gélové nechty v Trnave | diara manicure.",
  },
  {
    file: ".next/server/app/sluzby/gel-lak-trnava.html",
    url: `${baseUrl}/sluzby/gel-lak-trnava`,
    title: "Gél lak v Trnave | diara manicure.",
  },
  {
    file: ".next/server/app/sluzby/manikura-trnava.html",
    url: `${baseUrl}/sluzby/manikura-trnava`,
    title: "Manikúra v Trnave | diara manicure.",
  },
  {
    file: ".next/server/app/sluzby/panska-manikura-trnava.html",
    url: `${baseUrl}/sluzby/panska-manikura-trnava`,
    title: "Pánska manikúra v Trnave | diara manicure.",
  },
]

for (const page of servicePages) {
  const html = readBuiltFile(page.file)
  expectTitle(html, page.title, page.url)
  expectCanonical(html, page.url, page.url)
  expectOgUrl(html, page.url, page.url)
  expectIncludes(html, "Service", `${page.url} Service schema`)
  expectNotIncludes(html, "Nails Trnava", `${page.url} has no keyword aliases in schema`)
  expectIncludes(html, "BreadcrumbList", `${page.url} breadcrumb schema`)
  expectIncludes(html, "Túto službu môžete darovať ako poukaz", `${page.url} links service to gift card`)
  expectIncludes(html, 'href="/darcekove-poukazy"', `${page.url} has internal gift-card link`)
  expectIncludes(html, "FAQPage", `${page.url} FAQ schema`)
  expectIncludes(html, "Časté otázky", `${page.url} shows FAQ`)
  if (visibleWordCount(html) < 400) {
    throw new Error(`${page.url}: expected at least 400 visible words`)
  }
}

// Men's manicure: its own page, and a mention wherever people and AI tools look for services.
const mensManicure = readBuiltFile(".next/server/app/sluzby/panska-manikura-trnava.html")
expectMatchCount(mensManicure, /<h1\b/gi, 1, "men's manicure page has one H1")
expectIncludes(mensManicure, "Robíte aj pánsku manikúru?", "men's manicure page answers the main question")
expectIncludes(mensManicure, "bez lakovania", "men's manicure page says there is no polish")
expectIncludes(mensManicure, "Manikúra pre mužov bez laku", "men's manicure page uses the second common search phrase")
expectIncludes(mensManicure, "Pre mužov z Trnavy a okolia", "men's manicure page covers the towns around Trnava")
expectIncludes(home, "Prijímame nových klientov", "home page welcomes men too")
expectNotIncludes(mensManicure, "klientky", "men's manicure page does not speak to women only")
expectMatchCount(mensManicure, /\d\s*€/g, 0, "men's manicure page shows no price: men book the normal manicure")
expectIncludes(home, "Robíte aj pánsku manikúru?", "home FAQ covers men's manicure")
expectIncludes(home, 'href="/sluzby/panska-manikura-trnava"', "home links to men's manicure")
expectIncludes(readBuiltFile(".next/server/app/sluzby/manikura-trnava.html"), "Je manikúra aj pre mužov?", "manicure page points men to their page")
expectIncludes(giftCard, "pánsku manikúru", "gift card mentions men's manicure")
expectIncludes(
  readBuiltFile(".next/server/app/llms.txt.body"),
  `[Pánska manikúra Trnava](${baseUrl}/sluzby/panska-manikura-trnava)`,
  "llms.txt lists men's manicure"
)

expectIncludes(
  readBuiltFile(".next/server/app/blog/ako-dlho-vydrzia-gelove-nechty.html"),
  'href="/darcekove-poukazy"',
  "gel nails article links gift cards"
)
expectIncludes(
  readBuiltFile(".next/server/app/blog/rozdiel-gel-lak-gelova-modelacia.html"),
  'href="/darcekove-poukazy"',
  "comparison article links gift cards"
)

const sitemap = readBuiltFile(".next/server/app/sitemap.xml.body")
for (const page of servicePages) {
  expectIncludes(sitemap, `<loc>${page.url}</loc>`, `sitemap includes ${page.url}`)
}
expectIncludes(sitemap, `<loc>${baseUrl}/galeria</loc>`, "sitemap includes gallery")
expectNotIncludes(sitemap, `${baseUrl}/galeria/`, "sitemap drops merged gallery subpages")
expectNotIncludes(sitemap, `${baseUrl}/darcekove-poukazy/`, "sitemap drops merged gift subpages")
expectIncludes(sitemap, "gelove-nechty-trnava-gallery-76.jpg", "sitemap includes newest gallery image")

const imageSitemap = readBuiltFile(".next/server/app/image-sitemap.xml.body")
expectIncludes(imageSitemap, `<loc>${baseUrl}/galeria</loc>`, "image sitemap includes gallery page")
expectIncludes(imageSitemap, "gelove-nechty-trnava-gallery-76.jpg", "image sitemap includes newest gallery photo")
expectIncludes(imageSitemap, "<image:title>Jemné zdobenie</image:title>", "image sitemap includes image title")
expectIncludes(imageSitemap, "<image:geo_location>Trnava, Slovakia</image:geo_location>", "image sitemap includes local geo signal")

const robots = readBuiltFile(".next/server/app/robots.txt.body")
expectNotIncludes(robots.toLowerCase(), "nosnippet", "robots keeps snippets enabled")
expectIncludes(robots, `${baseUrl}/image-sitemap.xml`, "robots advertises image sitemap")

for (const page of ["ako-dlho-vydrzia-gelove-nechty", "vianocne-nechty-2026"]) {
  expectIncludes(readBuiltFile(`.next/server/app/blog/${page}.html`), '"streetAddress":"Hospodárska 53"', `${page}: publisher has an address`)
}
expectIncludes(readBuiltFile(".next/server/app/site-map.html"), 'content="noindex, follow"', "HTML site map stays out of search")

// Opening hours, prices and questions: the same facts in the text and in the structured data.
expectIncludes(home, "Po – Pia 8:00 – 20:00", "home shows the opening hours")
expectIncludes(home, '"dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday"],"opens":"08:00","closes":"20:00"', "salon schema hours")
function expectVisibleQuestions(html, label) {
  const visible = html.replace(/<script[\s\S]*?<\/script>/g, "")
  for (const [, question] of html.matchAll(/"@type":"Question","name":"([^"]+)"/g)) {
    expectIncludes(visible, question, `${label} shows every question from its FAQ schema`)
  }
}
expectVisibleQuestions(home, "home")
const priceArticle = readBuiltFile(".next/server/app/blog/kolko-stoja-gelove-nechty-trnava.html")
expectTitle(priceArticle, "Gélové nechty v Trnave: cena a cenník | diara manicure.", "price article title")
expectIncludes(priceArticle, "<table", "price article has the price table")
expectMatchCount(priceArticle.replace(/<script[\s\S]*?<\/script>/g, ""), /Nové gélové nechty u nás v Trnave stoja \d+ €/g, 1, "price article says the price in its summary")
expectTitle(readBuiltFile(".next/server/app/blog/nechty-na-svadbu-a-ples.html"), "Nechty na svadbu a ples v Trnave | diara manicure.", "wedding article title")
expectIncludes(readBuiltFile(servicePages[0].file), "Spevnenie prirodzených nechtov gélom</h2>", "gel page explains strengthening")

// Every gallery photo a built page points to must exist in public/ (some files are .jpg, some .jpeg).
for (const file of fs.readdirSync(".next/server/app", { recursive: true })) {
  if (!String(file).endsWith(".html")) continue
  const html = readBuiltFile(`.next/server/app/${String(file).replaceAll("\\", "/")}`)
  expectNotIncludes(html, "{price:", `${file}: price placeholder left in the page`)
  expectVisibleQuestions(html, file)
  for (const [photo] of html.matchAll(/gelove-nechty-trnava-gallery-\d+\.jpe?g/g)) {
    if (!fs.existsSync(`public/${photo}`)) throw new Error(`${file}: missing photo ${photo}`)
  }
}

console.log("SEO regression checks passed.")
