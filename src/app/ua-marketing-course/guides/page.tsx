import React from 'react';
import type { Metadata } from 'next';
import { UaAcademyLayout } from '@/components/UaAcademyLayout';
import { UaGuidesExplorer } from '@/components/UaGuidesExplorer';
import { UA_SEO_GUIDES } from '@/data/uaSeoGuides';
import { UA_SITE_URLS } from '@/data/uaCourseConfig';

export const metadata: Metadata = {
  title: 'Mobile App UA Marketing Playbooks & SEO Guides 2026 | AI Software Studio',
  description:
    '25 deep-dive Mobile App User Acquisition playbooks: Google App Campaigns tCPI/tROAS, Meta AAA, TikTok Spark Ads, SDK Networks, Web2App, ATT & SKAN 4.0, BigQuery LTV, ASO & Studio P&L.',
  alternates: {
    canonical: UA_SITE_URLS.guides,
    languages: {
      en: UA_SITE_URLS.guides,
      vi: UA_SITE_URLS.guidesVi,
      'x-default': UA_SITE_URLS.guides,
    },
  },
  openGraph: {
    title: 'Mobile App UA Marketing Playbooks & Guides 2026 | AI Software Studio',
    description:
      '10 comprehensive studio-grade Mobile App User Acquisition playbooks with formulas, benchmarks, comparison tables & FAQs.',
    url: UA_SITE_URLS.guides,
    siteName: 'AI Software Studio',
    images: [{ url: UA_SITE_URLS.ogImage, width: 1200, height: 630, alt: 'UA Growth Academy Playbooks' }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mobile App UA Marketing Playbooks 2026',
    description: '10 studio-grade Mobile UA guides covering Google AC, Meta AAA, TikTok, MMP, SKAN 4.0 & ASO.',
    images: [UA_SITE_URLS.ogImage],
  },
};

export default function UaGuidesIndexEn() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Mobile App User Acquisition Playbooks & Studio Guides',
    url: UA_SITE_URLS.guides,
    inLanguage: 'en',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: UA_SEO_GUIDES.length,
      itemListElement: UA_SEO_GUIDES.map((g, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: g.en.h1,
        url: `${UA_SITE_URLS.guides}/${g.slug}`,
      })),
    },
  };

  return (
    <UaAcademyLayout
      locale="en"
      activeSection="guides"
      enHref="/ua-marketing-course/guides"
      viHref="/ua-marketing-course/vi/guides"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <UaGuidesExplorer locale="en" />
    </UaAcademyLayout>
  );
}
