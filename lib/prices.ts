// Live prices inside texts: `{price:text}` becomes the price of the price list item whose title contains the text.

export type Faq = { question: string; answer: string }

type PriceList = Array<{ title: string; price: string }>

/** Fills in the live prices of one text; null when a price is no longer in the price list. */
export function fillPrices(text: string, priceList: PriceList): string | null {
  let missing = false
  const filled = text.replace(/\{price:([^}]+)\}/g, (_, name: string) => {
    const price = priceList.find((item) => item.title.toLowerCase().includes(name.toLowerCase()))?.price.trim()
    if (!price) missing = true
    return (price ?? "").replace(/\s*€$/, " €")
  })
  return missing ? null : filled
}

/** Fills in live prices; a question whose price is no longer in the price list is left out. */
export function fillFaqPrices(faqs: Faq[], priceList: PriceList): Faq[] {
  return faqs.flatMap((faq) => {
    const answer = fillPrices(faq.answer, priceList)
    return answer === null ? [] : [{ question: faq.question, answer }]
  })
}

// How long Bookio reserves for each service. Checked in the booking widget on 2026-12-29.
const serviceTimes: Array<[RegExp, string]> = [
  [/suchá manikúra/i, "30 min"],
  [/gélová báza/i, "1 h 30 min"],
  [/spevnenie prirodzených/i, "1 h 45 min"],
  [/gélových nechtov - nové/i, "2 h 20 min"],
  [/gélových nechtov - doplnenie/i, "2 h"],
  [/odstránenie gélových/i, "35 min"],
  [/odstránenie akrylových/i, "45 min"],
]

export function serviceTime(title: string) {
  return serviceTimes.find(([pattern]) => pattern.test(title))?.[1] ?? ""
}
