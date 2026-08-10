import { SITE } from './site';

export function physicianSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: SITE.physician,
    medicalSpecialty: 'Psychiatric',
    url: SITE.url,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.streetAddress,
      addressLocality: SITE.address.addressLocality,
      addressRegion: SITE.address.addressRegion,
      addressCountry: SITE.address.addressCountry,
    },
    areaServed: ['台中市', '彰化縣'],
  };
}

export function medicalOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalOrganization',
    name: SITE.name,
    url: SITE.url,
    telephone: SITE.telephone,
    medicalSpecialty: 'Psychiatric',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.streetAddress,
      addressLocality: SITE.address.addressLocality,
      addressRegion: SITE.address.addressRegion,
      addressCountry: SITE.address.addressCountry,
    },
    areaServed: ['台中市', '彰化縣'],
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: new URL(item.path, SITE.url).toString(),
    })),
  };
}

export function faqSchema(faq: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function medicalWebPageSchema(opts: {
  title: string;
  description: string;
  path: string;
  datePublished: Date;
  dateModified?: Date;
  keywords?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    headline: opts.title,
    description: opts.description,
    url: new URL(opts.path, SITE.url).toString(),
    inLanguage: 'zh-Hant',
    datePublished: opts.datePublished.toISOString(),
    dateModified: (opts.dateModified ?? opts.datePublished).toISOString(),
    keywords: opts.keywords?.join('、'),
    author: {
      '@type': 'Physician',
      name: SITE.physician,
    },
    publisher: {
      '@type': 'MedicalOrganization',
      name: SITE.name,
      url: SITE.url,
    },
  };
}
