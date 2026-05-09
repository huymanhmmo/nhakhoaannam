import { clinicInfo } from "./data/clinic";
import { SITE_URL, absoluteUrl } from "./site";

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Nha Khoa Tâm An Nam Định",
    url: SITE_URL,
    description: clinicInfo.description,
    inLanguage: "vi-VN",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/kien-thuc-nha-khoa?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function getClinicSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Dentist", "LocalBusiness", "MedicalOrganization"],
    "@id": `${SITE_URL}/#organization`,
    name: clinicInfo.name,
    alternateName: clinicInfo.shortName,
    description: clinicInfo.description,
    url: clinicInfo.website,
    telephone: clinicInfo.phone,
    email: clinicInfo.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "233B Trần Nhật Duật",
      addressLocality: "TP Nam Định",
      addressRegion: "Nam Định",
      addressCountry: "VN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "20.415",
      longitude: "106.165",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "08:00",
        closes: "11:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "14:00",
        closes: "19:00",
      },
    ],
    priceRange: "$$",
    currenciesAccepted: "VND",
    paymentAccepted: "Cash, Bank Transfer",
    areaServed: {
      "@type": "State",
      name: "Nam Định",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Dịch vụ nha khoa",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Nha khoa tổng quát" } },
        { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Trồng răng Implant" } },
        { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Niềng răng chỉnh nha" } },
        { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Răng sứ thẩm mỹ" } },
        { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Tẩy trắng răng" } },
        { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Nhổ răng khôn" } },
        { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Điều trị nha chu" } },
        { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Điều trị cười hở lợi" } },
      ],
    },
    sameAs: [
      "https://www.facebook.com/nhakhoanamdinh",
      "https://zalo.me/0912606258",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "127",
      bestRating: "5",
      worstRating: "1",
    },
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getFAQSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

export function getArticleSchema({
  title,
  description,
  url,
  datePublished,
  image,
}: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    datePublished,
    author: {
      "@type": "Organization",
      name: clinicInfo.name,
    },
    publisher: {
      "@type": "Organization",
      name: clinicInfo.name,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/logo.png"),
      },
    },
    ...(image && { image }),
  };
}
