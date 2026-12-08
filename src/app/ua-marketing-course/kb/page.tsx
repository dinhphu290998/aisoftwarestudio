import React from 'react';
import type { Metadata } from 'next';
import { UaAcademyLayout } from '@/components/UaAcademyLayout';
import { UaKbExplorer } from '@/components/UaKbExplorer';
import { UA_KB_ARTICLES } from '@/data/uaKnowledgeBase';
import { UA_SITE_URLS } from '@/data/uaCourseConfig';

export const metadata: Metadata = {
  title: 'Mobile UA Troubleshooting & Q&A Knowledge Base | AI Software Studio',
  description:
    '67 verified Mobile App User Acquisition Q&A guides: Google App Campaign 0-spend fixes, Meta AEM, TikTok VBO, Adjust/AppsFlyer ILRD, SKAN 4.0, AdMob limits, Playables, ASO & Studio P&L.',
  alternates: {
    canonical: UA_SITE_URLS.kb,
    languages: {
      en: UA_SITE_URLS.kb,
      vi: UA_SITE_URLS.kbVi,
      'x-default': UA_SITE_URLS.kb,
    },
  },
  openGraph: {
    title: 'Mobile UA Troubleshooting & Q&A Knowledge Base | AI Software Studio',
    description:
      '28 verified StackOverflow-style Mobile App UA playbooks covering Google AC, Meta AAA, TikTok Ads, MMP Attribution, SKAN 4.0, ASO & Mediation.',
    url: UA_SITE_URLS.kb,
    siteName: 'AI Software Studio',
    images: [{ url: UA_SITE_URLS.ogImage, width: 1200, height: 630, alt: 'UA Growth Academy Knowledge Base' }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mobile UA Troubleshooting & Q&A Knowledge Base',
    description: '28 verified Mobile App User Acquisition Q&A playbooks.',
    images: [UA_SITE_URLS.ogImage],
  },
};

export default function UaKnowledgeBasePageEn() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'UA Growth Academy Knowledge Base & Troubleshooting Q&A',
    description:
      'Mobile App User Acquisition Q&A and practical troubleshooting guides covering Google Ads AC, Meta AAA, TikTok Ads, MMP Attribution, SKAN 4.0, ASO, and Studio P&L.',
    url: UA_SITE_URLS.kb,
    inLanguage: 'en',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: UA_KB_ARTICLES.length,
      itemListElement: UA_KB_ARTICLES.map((art, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: art.en.title,
        url: `${UA_SITE_URLS.kb}/${art.slug}`,
      })),
    },
  };

  return (
    <UaAcademyLayout
      locale="en"
      activeSection="kb"
      enHref="/ua-marketing-course/kb"
      viHref="/ua-marketing-course/vi/kb"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <UaKbExplorer initialLocale="en" detectedRegion="GLOBAL" />
    </UaAcademyLayout>
  );
}
