/**
 * Structured data (schema.org JSON-LD) builders.
 * These help Google understand the business and products, enabling rich
 * results (business info, product listings with prices) in search.
 */
import { site } from "@/lib/site";
import type { Product } from "@/lib/products";

/** LocalBusiness — used site-wide for local SEO. */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    description: site.description,
    url: site.url,
    email: site.email,
    telephone: site.phonePrimary,
    image: `${site.url}/logo.svg`,
    priceRange: "KSh",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: site.address.countryCode,
    },
    areaServed: {
      "@type": "Country",
      name: "Kenya",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "08:00",
      closes: "17:00",
    },
  };
}

/** Product schema with price offer — enables product rich results. */
export function productSchema(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.summary,
    image: product.image ? `${site.url}${product.image}` : `${site.url}/logo.svg`,
    brand: {
      "@type": "Brand",
      name: site.name,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: site.currency.code,
      price: product.price,
      availability: "https://schema.org/InStock",
      url: `${site.url}/products/${product.slug}`,
      seller: {
        "@type": "Organization",
        name: site.name,
      },
    },
  };
}

/** Breadcrumb trail for a page. */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}
