export const giftCardImagePath = "/darcekovy-poukaz-na-nechty-trnava.jpg"

// Christmas 2026: the voucher block under the homepage logo disappears after 24 December.
const giftCardPromoEnd = Date.parse("2026-12-25T00:00:00+01:00")

export function isGiftCardPromoActive() {
  return Date.now() < giftCardPromoEnd
}
