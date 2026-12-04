import React from 'react';
import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { UaKbExplorer } from '@/components/UaKbExplorer';
import { resolveUaLocale } from '@/lib/uaLocale';
import { UA_KB_ARTICLES } from '@/data/uaKnowledgeBase';

interface KbPageProps {
  searchParams: Promise<{ lang?: string }>;
}

export async function generateMetadata({ searchParams }: KbPageProps): Promise<Metadata> {
  const { lang } = await searchParams;
  const { locale } = await resolveUaLocale(lang);
  const isVi = locale === 'vi';

  const title = isVi
    ? 'Giải Đáp UA Marketing, Lỗi Chạy Ads & SKAN 4.0 (Knowledge Base) | AI Software Studio'
    : 'Mobile UA Troubleshooting, StackOverflow Q&A & SKAN Playbooks | AI Software Studio';
  const description = isVi
    ? 'Tổng hợp bài viết chuyên sâu giải đáp các lỗi hay gặp khi chạy User Acquisition: Google App Campaign không cắn tiền, lệch MMP, SKAN 4.0 Null, Ad Fatigue và tối ưu Studio P&L.'
    : 'Verified StackOverflow-style Q&A guides for Mobile App User Acquisition: Google AC 0-spend troubleshooting, Adjust/AppsFlyer discrepancy, SKAN 4.0, Meta AAA Creative Fatigue & Studio P&L.';

  return {
    title,
    description,
    alternates: {
      canonical: 'https://aisoftwarestudio.co/ua-marketing-course/kb',
      languages: {
        en: 'https://aisoftwarestudio.co/ua-marketing-course/kb?lang=en',
        vi: 'https://aisoftwarestudio.co/ua-marketing-course/kb?lang=vi',
        'x-default': 'https://aisoftwarestudio.co/ua-marketing-course/kb',
      },
    },
    openGraph: {
      title,
      description,
      url: 'https://aisoftwarestudio.co/ua-marketing-course/kb',
      siteName: 'AI Software Studio',
      type: 'website',
    },
  };
}

export default async function UaKnowledgeBasePage({ searchParams }: KbPageProps) {
  const { lang } = await searchParams;
  const { locale, detectedRegion } = await resolveUaLocale(lang);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'UA Growth Academy Knowledge Base & Troubleshooting Q&A',
    description:
      'Bilingual Mobile App User Acquisition Q&A and practical troubleshooting guides covering Google Ads AC, Meta AAA, TikTok Ads, MMP Attribution, SKAN 4.0, ASO, and Studio P&L.',
    url: 'https://aisoftwarestudio.co/ua-marketing-course/kb',
    inLanguage: locale,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: UA_KB_ARTICLES.length,
      itemListElement: UA_KB_ARTICLES.map((art, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: art[locale].title,
        url: `https://aisoftwarestudio.co/ua-marketing-course/kb/${art.slug}?lang=${locale}`,
      })),
    },
  };

  return (
    <main className="min-h-screen bg-[#050505] text-slate-50 flex flex-col font-sans relative overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#8080800e_1px,transparent_1px),linear-gradient(to_bottom,#8080800e_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />
      <div className="fixed top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[180px] pointer-events-none" />

      <Header />
      <UaKbExplorer initialLocale={locale} detectedRegion={detectedRegion} />
      <Footer />
    </main>
  );
}
