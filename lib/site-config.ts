export const siteConfig = {
  name: "diara manicure.",
  legalName: "diara manicure.",
  baseUrl: "https://www.diaramanicure.sk",
  bookingUrl: "https://services.bookio.com/diaramanicure/widget?lang=sk",
  giftCardPageUrl: "https://www.diaramanicure.sk/darcekove-poukazy",
  giftCardUrl: "https://services.bookio.com/diaramanicure/gift-cards#/",
  phone: "+421 902 163 144",
  phoneHref: "tel:+421902163144",
  messengerUrl: "https://m.me/diaramanicure",
  whatsappUrl: "https://wa.me/421902163144",
  instagramUrl: "https://www.instagram.com/diaramanicure",
  facebookUrl: "https://www.facebook.com/diaramanicure",
  googleReviewsUrl: "https://maps.google.com/?cid=5984038043773138982",
  googleWriteReviewUrl: "https://g.page/r/CSZ4hWHlkgtTEBM/review",
  // Google Maps rating, copied by hand from the Maps profile (the API token expired). Last checked 2026-12-10.
  googleRating: { ratingValue: 5, reviewCount: 82 },
  quickbookUrl: "https://quickbook.sk/nechty/diara-manicure",
  // Opening hours, every day. Change here when the salon changes them.
  opens: "08:00",
  closes: "22:00",
  ownerName: "Andrea Hečková",
  addressLine1: "Hospodárska 53",
  postalCode: "917 01",
  city: "Trnava",
  country: "Slovensko",
  contentSignal: "ai-train=no, search=yes, ai-input=yes",
  mcpServerName: "diara-manicure-public",
  mcpServerVersion: "1.0.0",
  mcpProtocolVersion: "2025-06-18",
} as const

// The salon as other pages' structured data refers to it. The full record is in components/schema-markup.tsx.
export const salonSchema = {
  "@type": "NailSalon",
  "@id": `${siteConfig.baseUrl}/#beautysalon`,
  name: siteConfig.name,
  telephone: siteConfig.phone,
  url: siteConfig.baseUrl,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.addressLine1,
    addressLocality: siteConfig.city,
    postalCode: siteConfig.postalCode,
    addressCountry: "SK",
  },
} as const

export const fullAddress = `${siteConfig.addressLine1}, ${siteConfig.postalCode} ${siteConfig.city}, ${siteConfig.country}`
