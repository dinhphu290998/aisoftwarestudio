import React from 'react';
import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { UaGuidesExplorer } from '@/components/UaGuidesExplorer';
import { UA_SEO_GUIDES } from '@/data/uaSeoGuides';
import { UA_SITE_URLS } from '@/data/uaCourseConfig';

export const metadata: Metadata = {
  title: 'Cẩm Nang UA Marketing & Tăng Trưởng Mobile App 2026 | AI Software Studio',
  description:
    '10 bài viết chuyên sâu chuẩn Studio về User Acquisition Mobile App: Google App Campaigns, Meta AAA, TikTok Spark Ads, Adjust vs AppsFlyer, SKAN 4.0, ASO & P&L.',
  alternates: {
    canonical: UA_SITE_URLS.guidesVi,
    languages: {
      en: UA_SITE_URLS.guides,
      vi: UA_SITE_URLS.guidesVi,
      'x-default': UA_SITE_URLS.guides,
    },
  },
  openGraph: {
    title: 'Cẩm Nang UA Marketing & Tăng Trưởng Mobile App 2026 | AI Software Studio',
    description:
      'Thư viện 10 cẩm nang chuyên sâu chuẩn SEO về UA Marketing Mobile App kèm bảng so sánh, công thức và FAQ thực chiến.',
    url: UA_SITE_URLS.guidesVi,
    siteName: 'AI Software Studio',
    images: [{ url: UA_SITE_URLS.ogImage, width: 1200, height: 630, alt: 'Cẩm Nang UA Marketing' }],
    locale: 'vi_VN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cẩm Nang UA Marketing Mobile App 2026',
    description: '10 bài viết chuyên sâu Google AC, Meta AAA, TikTok, MMP, SKAN 4.0 & ASO.',
    images: [UA_SITE_URLS.ogImage],
  },
};

export default function UaGuidesIndexVi() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Thư Viện Cẩm Nang UA Marketing & Tăng Trưởng Mobile App',
    url: UA_SITE_URLS.guidesVi,
    inLanguage: 'vi',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: UA_SEO_GUIDES.length,
      itemListElement: UA_SEO_GUIDES.map((g, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: g.vi.h1,
        url: `${UA_SITE_URLS.guidesVi}/${g.slug}`,
      })),
    },
  };

  return (
    <main className="min-h-screen bg-[#050505] text-slate-50 flex flex-col font-sans relative overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#8080800e_1px,transparent_1px),linear-gradient(to_bottom,#8080800e_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />
      <div className="fixed top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-emerald-600/10 blur-[180px] pointer-events-none" />
      <Header />
      <UaGuidesExplorer locale="vi" />
      <Footer />
    </main>
  );
}
