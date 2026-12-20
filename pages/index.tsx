import { HomePage } from "@/components/home-page"
import { isGiftCardPromoActive } from "@/lib/gift-card-pages"
import { defaultLanguage } from "@/lib/i18n"
import { getReviewsData, type ReviewsData } from "@/lib/bookio-reviews"
import { getServices, type ServiceData } from "@/lib/services"

type HomeProps = {
  services: ServiceData[]
  reviewsData: ReviewsData
  showGiftCardPromo: boolean
}

export async function getStaticProps() {
  const [services, reviewsData] = await Promise.all([getServices(), getReviewsData()])

  return {
    props: {
      services,
      reviewsData,
      showGiftCardPromo: isGiftCardPromoActive(),
    },
    revalidate: 30,
  }
}

export default function Home({ services, reviewsData, showGiftCardPromo }: HomeProps) {
  return <HomePage language={defaultLanguage} services={services} reviewsData={reviewsData} showGiftCardPromo={showGiftCardPromo} />
}
