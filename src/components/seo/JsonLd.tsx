import { env } from "@/lib/env";
import type { Service } from "@/data/services";
import {
  CATEGORY_LABEL,
  getHighestPrice,
  getLowestPrice,
} from "@/data/services";

function parseHours(range: string): { opens: string; closes: string } | null {
  const [opens, closes] = range.split("-");
  if (!opens || !closes) return null;
  return { opens: opens.trim(), closes: closes.trim() };
}

function jsonLd(data: unknown) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function LocalBusinessJsonLd() {
  const monSat = parseHours(env.hours.mondayToSaturday);
  const sun = parseHours(env.hours.sunday);

  const data = {
    "@context": "https://schema.org",
    "@type": ["DaySpa", "HealthAndBeautyBusiness"],
    "@id": `${env.siteUrl}#business`,
    name: env.business.name,
    alternateName: env.business.shortName,
    description:
      "Authentic Traditional Thai massage, aromatherapy oil massage, hot stone rituals, spa packages and HICAPS-eligible remedial therapy in Sherwood, Brisbane (QLD 4075).",
    url: env.siteUrl,
    telephone: env.business.phone,
    email: env.business.email,
    image: `${env.siteUrl}/images/Hero.webp`,
    priceRange: "$35–$349 AUD",
    currenciesAccepted: "AUD",
    address: {
      "@type": "PostalAddress",
      streetAddress: "4/675 Sherwood Rd",
      addressLocality: "Sherwood",
      addressRegion: "QLD",
      postalCode: "4075",
      addressCountry: "AU",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: env.business.lat,
      longitude: env.business.lng,
    },
    sameAs: [env.business.facebook, env.freshaUrl],
    areaServed: ["Sherwood", "Graceville", "Corinda", "Jindalee", "Brisbane"],
    openingHoursSpecification: [
      monSat && {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: monSat.opens,
        closes: monSat.closes,
      },
      sun && {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: sun.opens,
        closes: sun.closes,
      },
    ].filter(Boolean),
  };

  return jsonLd(data);
}

export function ServiceJsonLd({ service }: { service: Service }) {
  const lowPrice = getLowestPrice(service);
  const highPrice = getHighestPrice(service);

  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.longDescription,
    image: `${env.siteUrl}${service.image}`,
    category: CATEGORY_LABEL[service.category],
    provider: {
      "@type": "HealthAndBeautyBusiness",
      "@id": `${env.siteUrl}#business`,
      name: env.business.name,
    },
    areaServed: "Sherwood, Brisbane",
    offers: {
      "@type": "AggregateOffer",
      lowPrice,
      highPrice,
      priceCurrency: "AUD",
      offerCount: service.variants.length,
      availability: "https://schema.org/InStock",
      url: `${env.siteUrl}/services/${service.slug}`,
    },
  };
  return jsonLd(data);
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${env.siteUrl}${it.url}`,
    })),
  };
  return jsonLd(data);
}

export function FaqJsonLd({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.question,
      acceptedAnswer: { "@type": "Answer", text: it.answer },
    })),
  };
  return jsonLd(data);
}
