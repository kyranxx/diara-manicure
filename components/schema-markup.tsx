import { galleryImages } from "@/lib/gallery";
import { galleryLandingUrl } from "@/lib/gallery-pages";
import type { Faq } from "@/lib/prices";
import { siteConfig } from "@/lib/site-config";
import { JsonLd } from "@/components/json-ld";

// `faqs` are the questions shown on the page: Google wants the two to match.
const SchemaMarkup = ({ faqs }: { faqs: Faq[] }) => {
  const galleryImageObjects = galleryImages.map((image) => ({
    "@type": "ImageObject",
    "@id": `${siteConfig.baseUrl}${image.src}#image`,
    "contentUrl": `${siteConfig.baseUrl}${image.src}`,
    "url": galleryLandingUrl,
    "name": image.alt,
    "caption": image.caption,
    "representativeOfPage": false
  }));

  // LocalBusiness Schema with enhanced data
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["NailSalon", "Organization"],
    "@id": "https://www.diaramanicure.sk/#beautysalon",
    "name": "diara manicure.",
    "alternateName": "Diara Manicure",
    "logo": "https://www.diaramanicure.sk/logo_spring_day.jpg",
    "image": [
      "https://www.diaramanicure.sk/logo_spring_day.jpg",
      ...galleryImageObjects.slice(0, 12).map((image) => image.contentUrl)
    ],
    "description": "Slovenské nechtové štúdio v Trnave. Gélové nechty, manikúra, gél lak a darčekové poukazy. Prísne hygienické normy, parkovanie zdarma a online rezervácia.",
    "url": "https://www.diaramanicure.sk",
    "telephone": "+421902163144",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Hospodárska 53",
      "addressLocality": "Trnava",
      "postalCode": "91701",
      "addressRegion": "Trnavský kraj",
      "addressCountry": "SK"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 48.3779,
      "longitude": 17.5813
    },
    "hasMap": siteConfig.googleReviewsUrl,
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": siteConfig.openDays,
        "opens": siteConfig.opens,
        "closes": siteConfig.closes
      }
    ],
    "priceRange": "€€",
    "paymentAccepted": ["Cash", "Credit Card", "Debit Card"],
    "currenciesAccepted": "EUR",
    "amenityFeature": [
      {
        "@type": "LocationFeatureSpecification",
        "name": "Free Parking",
        "value": true
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Free Coffee",
        "value": true
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Card Payment",
        "value": true
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Nechtové služby",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Gélové nechty - nová modelácia",
            "description": "Kompletná modelácia gélových nechtov s kvalitným európskym gélom"
          },
          "priceCurrency": "EUR"
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Doplnenie gélových nechtov",
            "description": "Pravidelné doplnenie a údržba gélových nechtov"
          },
          "priceCurrency": "EUR"
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Gél lak manikúra",
            "description": "Klasická manikúra s gél lakom dlhej výdrže"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Pánska manikúra",
            "description": "Suchá manikúra pre mužov bez lakovania: čistenie nechtov, odstránenie kožičky, úprava tvaru a olejček",
            "url": "https://www.diaramanicure.sk/sluzby/panska-manikura-trnava"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Nail art a zdobenie",
            "description": "Kreatívny nail art a dizajn podľa požiadaviek"
          }
        },
        {
          "@type": "Offer",
          "name": "Darčekový poukaz na manikúru",
          "itemOffered": {
            "@type": "Service",
            "name": "Darčekový poukaz na manikúru",
            "description": "Darčekový poukaz na profesionálnu manikúru a gélové nechty v Trnave. Objednanie online a okamžité doručenie emailom."
          },
          "priceCurrency": "EUR",
          "availability": "https://schema.org/InStock"
        }
      ]
    },
    "sameAs": [
      siteConfig.instagramUrl,
      siteConfig.facebookUrl,
      siteConfig.googleReviewsUrl,
      siteConfig.bookingUrl
    ],
    "areaServed": [
      {
        "@type": "City",
        "name": "Trnava"
      },
      {
        "@type": "City",
        "name": "Piešťany"
      },
      {
        "@type": "City",
        "name": "Hlohovec"
      },
      {
        "@type": "City",
        "name": "Galanta"
      }
    ],
    "founder": {
      "@type": "Person",
      "name": "Andrea Hečková"
    },
    "foundingDate": "2020",
    "slogan": "Slovenský nechtový salón s precíznou prácou."
  };

  const imageGallerySchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "@id": `${galleryLandingUrl}#gallery`,
    "name": "Galéria gélových nechtov v Trnave",
    "description": "Galéria práce nechtového štúdia diara manicure. v Trnave.",
    "url": galleryLandingUrl,
    "image": galleryImageObjects
  };

  // FAQPage Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
    }))
  };

  return (
    <>
      <JsonLd
        id="schema-local-business"
        data={localBusinessSchema}
      />
      <JsonLd
        id="schema-image-gallery"
        data={imageGallerySchema}
      />
      <JsonLd
        id="schema-faq"
        data={faqSchema}
      />
    </>
  );
};

export default SchemaMarkup;
