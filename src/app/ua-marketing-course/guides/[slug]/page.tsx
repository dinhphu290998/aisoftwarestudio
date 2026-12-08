import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { UaAcademyLayout } from '@/components/UaAcademyLayout';
import { UaGuideArticleView } from '@/components/UaGuideArticleView';
import { getUaSeoGuideBySlug, UA_SEO_GUIDES } from '@/data/uaSeoGuides';
import { UA_SITE_URLS } from '@/data/uaCourseConfig';

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return UA_SEO_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getUaSeoGuideBySlug(slug);
  if (!guide) return { title: 'UA Guide Not Found | AI Software Studio' };

  const loc = guide.en;
  const enUrl = `${UA_SITE_URLS.guides}/${guide.slug}`;
  const viUrl = `${UA_SITE_URLS.guidesVi}/${guide.slug}`;

  return {
    title: loc.seoTitle,
    description: loc.metaDescription,
    keywords: guide.keywords.en,
    alternates: {
      canonical: enUrl,
      languages: {
        en: enUrl,
        vi: viUrl,
        'x-default': enUrl,
      },
    },
    openGraph: {
      title: loc.seoTitle,
      description: loc.metaDescription,
      url: enUrl,
      siteName: 'AI Software Studio',
      images: [{ url: UA_SITE_URLS.ogImage, width: 1200, height: 630, alt: loc.h1 }],
      locale: 'en_US',
      type: 'article',
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
    },
    twitter: {
      card: 'summary_large_image',
      title: loc.seoTitle,
      description: loc.metaDescription,
      images: [UA_SITE_URLS.ogImage],
    },
  };
}

export default async function UaGuideDetailEn({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getUaSeoGuideBySlug(slug);
  if (!guide) notFound();

  const loc = guide.en;
  const pageUrl = `${UA_SITE_URLS.guides}/${guide.slug}`;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: loc.h1,
        description: loc.metaDescription,
        inLanguage: 'en',
        image: UA_SITE_URLS.ogImage,
        datePublished: guide.publishedAt,
        dateModified: guide.updatedAt,
        author: { '@type': 'Organization', name: 'AI Software Studio', url: 'https://aisoftwarestudio.co' },
        publisher: {
          '@type': 'Organization',
          name: 'AI Software Studio',
          logo: { '@type': 'ImageObject', url: 'https://aisoftwarestudio.co/og-studio.png' },
        },
        mainEntityOfPage: pageUrl,
      },
      {
        '@type': 'FAQPage',
        inLanguage: 'en',
        mainEntity: loc.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'AI Software Studio', item: 'https://aisoftwarestudio.co' },
          { '@type': 'ListItem', position: 2, name: 'UA Deep Guides', item: UA_SITE_URLS.guides },
          { '@type': 'ListItem', position: 3, name: loc.seoTitle, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <UaAcademyLayout
      locale="en"
      activeSection="guides"
      enHref={`/ua-marketing-course/guides/${guide.slug}`}
      viHref={`/ua-marketing-course/vi/guides/${guide.slug}`}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <UaGuideArticleView guide={guide} locale="en" />
    </UaAcademyLayout>
  );
}
