import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { UaKbArticleView } from '@/components/UaKbArticleView';
import { getKbArticleBySlug, UA_KB_ARTICLES } from '@/data/uaKnowledgeBase';
import { resolveUaLocale } from '@/lib/uaLocale';

interface KbArticlePageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
}

export async function generateStaticParams() {
  return UA_KB_ARTICLES.map((art) => ({ slug: art.slug }));
}

export async function generateMetadata({ params, searchParams }: KbArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const { lang } = await searchParams;
  const article = getKbArticleBySlug(slug);
  if (!article) {
    return { title: 'UA Question Not Found | AI Software Studio' };
  }

  const { locale } = await resolveUaLocale(lang);
  const content = article[locale];
  const canonicalUrl = `https://aisoftwarestudio.co/ua-marketing-course/kb/${article.slug}`;

  return {
    title: `${content.title} | UA Knowledge Base`,
    description: content.summary,
    keywords: article.tags,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${canonicalUrl}?lang=en`,
        vi: `${canonicalUrl}?lang=vi`,
        'x-default': canonicalUrl,
      },
    },
    openGraph: {
      title: content.title,
      description: content.summary,
      url: canonicalUrl,
      siteName: 'AI Software Studio',
      type: 'article',
    },
  };
}

export default async function UaKbDetailPage({ params, searchParams }: KbArticlePageProps) {
  const { slug } = await params;
  const { lang } = await searchParams;
  const article = getKbArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const { locale } = await resolveUaLocale(lang);
  const content = article[locale];
  const pageUrl = `https://aisoftwarestudio.co/ua-marketing-course/kb/${article.slug}`;

  const answerText = [
    content.acceptedAnswerIntro,
    ...content.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.detail}`),
  ].join('\n');

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'QAPage',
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
            url: `${pageUrl}?lang=${locale}`,
            dateCreated: article.updatedAt,
            author: { '@type': 'Organization', name: 'AI Software Studio' },
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'AI Software Studio', item: 'https://aisoftwarestudio.co' },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'UA Knowledge Base',
            item: 'https://aisoftwarestudio.co/ua-marketing-course/kb',
          },
          { '@type': 'ListItem', position: 3, name: content.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#050505] text-slate-50 flex flex-col font-sans relative overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#8080800e_1px,transparent_1px),linear-gradient(to_bottom,#8080800e_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />
      <div className="fixed top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-600/10 blur-[180px] pointer-events-none" />

      <Header />
      <UaKbArticleView article={article} initialLocale={locale} />
      <Footer />
    </main>
  );
}
