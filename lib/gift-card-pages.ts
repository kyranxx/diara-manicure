export const giftCardImagePath = "/darcekovy-poukaz-na-nechty-trnava.jpg"
// Same photo as the Christmas 2026 Facebook ad, shown while the promo below is active.
export const giftCardPromoImagePath = "/darcekovy-poukaz-gelove-nechty-trnava-vianoce.jpg"

// Christmas 2026: the voucher block under the homepage logo disappears after 24 December.
const giftCardPromoEnd = Date.parse("2026-12-25T00:00:00+01:00")

export function isGiftCardPromoActive() {
  return Date.now() < giftCardPromoEnd
}
