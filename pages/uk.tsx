import { HomePage } from "@/components/home-page"
import { isGiftCardPromoActive } from "@/lib/gift-card-pages"
import { getReviewsData, type ReviewsData } from "@/lib/bookio-reviews"
import { getServices, type ServiceData } from "@/lib/services"

type UkrainianHomeProps = {
  services: ServiceData[]
  reviewsData: ReviewsData
  showGiftCardPromo: boolean
}

export async function getStaticProps() {
  const [services, reviewsData] = await Promise.all([getServices("uk"), getReviewsData()])

  return {
    props: {
      services,
      reviewsData,
      showGiftCardPromo: isGiftCardPromoActive(),
    },
    revalidate: 30,
  }
}

export default function UkrainianHome({ services, reviewsData, showGiftCardPromo }: UkrainianHomeProps) {
  return <HomePage language="uk" services={services} reviewsData={reviewsData} showGiftCardPromo={showGiftCardPromo} />
}
