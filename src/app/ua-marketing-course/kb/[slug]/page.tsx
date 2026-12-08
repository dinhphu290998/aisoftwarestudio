import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { UaAcademyLayout } from '@/components/UaAcademyLayout';
import { UaKbArticleView } from '@/components/UaKbArticleView';
import { getKbArticleBySlug, UA_KB_ARTICLES } from '@/data/uaKnowledgeBase';
import { UA_SITE_URLS } from '@/data/uaCourseConfig';

interface KbArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return UA_KB_ARTICLES.map((art) => ({ slug: art.slug }));
}

export async function generateMetadata({ params }: KbArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getKbArticleBySlug(slug);
  if (!article) {
    return { title: 'UA Question Not Found | AI Software Studio' };
  }

  const content = article.en;
  const enUrl = `${UA_SITE_URLS.kb}/${article.slug}`;
  const viUrl = `${UA_SITE_URLS.kbVi}/${article.slug}`;

  return {
    title: `${content.title} | UA Knowledge Base`,
    description: content.summary,
    keywords: article.tags,
    alternates: {
      canonical: enUrl,
      languages: {
        en: enUrl,
        vi: viUrl,
        'x-default': enUrl,
      },
    },
    openGraph: {
      title: content.title,
      description: content.summary,
      url: enUrl,
      siteName: 'AI Software Studio',
      images: [{ url: UA_SITE_URLS.ogImage, width: 1200, height: 630, alt: content.title }],
      locale: 'en_US',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: content.title,
      description: content.summary,
      images: [UA_SITE_URLS.ogImage],
    },
  };
}

export default async function UaKbDetailPageEn({ params }: KbArticlePageProps) {
  const { slug } = await params;
  const article = getKbArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const content = article.en;
  const pageUrl = `${UA_SITE_URLS.kb}/${article.slug}`;

  const answerText = [
    content.acceptedAnswerIntro,
    ...content.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.detail}`),
  ].join('\n');

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'QAPage',
        inLanguage: 'en',
        mainEntity: {
          '@type': 'Question',
          name: content.title,
          text: content.questionDetail,
          answerCount: 1,
          upvoteCount: article.votes,
          dateCreated: article.updatedAt,
          author: { '@type': 'Organization', name: 'AI Software Studio' },
          acceptedAnswer: {
            '@type': 'Answer',
            text: answerText,
            upvoteCount: article.votes,
            url: pageUrl,
            dateCreated: article.updatedAt,
            author: { '@type': 'Organization', name: 'AI Software Studio' },
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'AI Software Studio', item: 'https://aisoftwarestudio.co' },
          { '@type': 'ListItem', position: 2, name: 'UA Knowledge Base', item: UA_SITE_URLS.kb },
          { '@type': 'ListItem', position: 3, name: content.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <UaAcademyLayout
      locale="en"
      activeSection="kb"
      enHref={`/ua-marketing-course/kb/${article.slug}`}
      viHref={`/ua-marketing-course/vi/kb/${article.slug}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <UaKbArticleView article={article} initialLocale="en" />
    </UaAcademyLayout>
  );
}
