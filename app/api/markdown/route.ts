import { getDiscoveryLinkHeader } from "@/lib/discovery-links"
import { getMarkdownForPath, getMarkdownTokenEstimate } from "@/lib/markdown-content"
import { fillPrices } from "@/lib/prices"
import { getServices } from "@/lib/services"
import { siteConfig } from "@/lib/site-config"

export async function GET(request: Request) {
  // After the rewrite in proxy.ts, request.url is still the address the visitor asked for, without ?path=.
  const url = new URL(request.url)
  const pathname = url.searchParams.get("path") ?? url.pathname
  const template = getMarkdownForPath(pathname)

  if (!template) {
    return new Response("Markdown version not available for this path.", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    })
  }

  // Lines with a price that is no longer in the price list are left out.
  const priceList = template.includes("{price:") ? await getServices() : []
  const markdown = template
    .split("\n")
    .flatMap((line) => fillPrices(line, priceList) ?? [])
    .join("\n")

  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "X-Markdown-Tokens": getMarkdownTokenEstimate(markdown),
      "Vary": "Accept",
      "Link": getDiscoveryLinkHeader(),
      "Content-Signal": siteConfig.contentSignal,
      "Cache-Control": "public, max-age=300",
    },
  })
}
