import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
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
    return { title: 'Không tìm thấy bài viết | AI Software Studio' };
  }

  const content = article.vi;
  const enUrl = `${UA_SITE_URLS.kb}/${article.slug}`;
  const viUrl = `${UA_SITE_URLS.kbVi}/${article.slug}`;

  return {
    title: `${content.title} | Kho Q&A UA`,
    description: content.summary,
    keywords: article.tags,
    alternates: {
      canonical: viUrl,
      languages: {
        en: enUrl,
        vi: viUrl,
        'x-default': enUrl,
      },
    },
    openGraph: {
      title: content.title,
      description: content.summary,
      url: viUrl,
      siteName: 'AI Software Studio',
      images: [{ url: UA_SITE_URLS.ogImage, width: 1200, height: 630, alt: content.title }],
      locale: 'vi_VN',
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

export default async function UaKbDetailPageVi({ params }: KbArticlePageProps) {
  const { slug } = await params;
  const article = getKbArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const content = article.vi;
  const pageUrl = `${UA_SITE_URLS.kbVi}/${article.slug}`;

  const answerText = [
    content.acceptedAnswerIntro,
    ...content.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.detail}`),
  ].join('\n');

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'QAPage',
        inLanguage: 'vi',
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
          { '@type': 'ListItem', position: 2, name: 'Kho Q&A UA Marketing', item: UA_SITE_URLS.kbVi },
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
      <UaKbArticleView article={article} initialLocale="vi" />
      <Footer />
    </main>
  );
}
