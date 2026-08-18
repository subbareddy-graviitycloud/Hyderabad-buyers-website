import { BRAND, SITE } from '../data/site';

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function articleSchema(opts: {
  title: string;
  description: string;
  url: string;
  datePublished: Date;
  author: string;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.title,
    description: opts.description,
    mainEntityOfPage: opts.url,
    datePublished: opts.datePublished.toISOString(),
    author: { '@type': 'Organization', name: opts.author },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      logo: { '@type': 'ImageObject', url: `${SITE.url}${BRAND.logoFull}` },
    },
    ...(opts.image ? { image: new URL(opts.image, SITE.url).href } : {}),
  };
}

export function listingSchema(opts: {
  name: string;
  description: string;
  url: string;
  price: number;
  unitText?: string;
  category?: string;
  locality: string;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    ...(opts.image ? { image: new URL(opts.image, SITE.url).href } : {}),
    category: opts.category ?? 'Residential land / plot',
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: opts.price,
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: opts.price,
        priceCurrency: 'INR',
        unitText: opts.unitText ?? 'per square yard',
      },
      availability: 'https://schema.org/InStock',
      seller: { '@type': 'RealEstateAgent', name: SITE.name, telephone: SITE.phone },
      areaServed: opts.locality,
    },
  };
}

export function webPageSchema(opts: { name: string; description: string; url: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    isPartOf: { '@type': 'WebSite', name: SITE.name, url: SITE.url },
  };
}
