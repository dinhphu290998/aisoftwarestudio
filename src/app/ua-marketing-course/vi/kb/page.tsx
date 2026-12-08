import React from 'react';
import type { Metadata } from 'next';
import { UaAcademyLayout } from '@/components/UaAcademyLayout';
import { UaKbExplorer } from '@/components/UaKbExplorer';
import { UA_KB_ARTICLES } from '@/data/uaKnowledgeBase';
import { UA_SITE_URLS } from '@/data/uaCourseConfig';

export const metadata: Metadata = {
  title: 'Giải Đáp Lỗi UA Marketing, Google AC & SKAN 4.0 | AI Software Studio',
  description:
    '67 bài viết giải đáp lỗi thực chiến khi chạy Mobile App User Acquisition: Google AC không cắn tiền, Meta AEM, TikTok VBO, lệch ILRD MMP, SKAN 4.0, giới hạn AdMob, ASO và tối ưu P&L.',
  alternates: {
    canonical: UA_SITE_URLS.kbVi,
    languages: {
      en: UA_SITE_URLS.kb,
      vi: UA_SITE_URLS.kbVi,
      'x-default': UA_SITE_URLS.kb,
    },
  },
  openGraph: {
    title: 'Giải Đáp Lỗi UA Marketing, Google AC & SKAN 4.0 | AI Software Studio',
    description:
      'Kho tri thức Q&A xử lý sự cố User Acquisition chuẩn Studio: Google AC, Meta AAA, TikTok Ads, Adjust/AppsFlyer, SKAN 4.0 và ASO.',
    url: UA_SITE_URLS.kbVi,
    siteName: 'AI Software Studio',
    images: [{ url: UA_SITE_URLS.ogImage, width: 1200, height: 630, alt: 'Kho Q&A UA Growth Academy' }],
    locale: 'vi_VN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Giải Đáp Lỗi UA Marketing & SKAN 4.0 | AI Software Studio',
    description: '28 bài giải đáp lỗi chạy Ads Mobile App chuẩn Studio.',
    images: [UA_SITE_URLS.ogImage],
  },
};

export default function UaKnowledgeBasePageVi() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Kho Giải Đáp Lỗi UA Marketing (Knowledge Base) - AI Software Studio',
    description:
      'Tổng hợp bài viết giải đáp lỗi User Acquisition thực chiến cho Mobile App & Game bằng Tiếng Việt.',
    url: UA_SITE_URLS.kbVi,
    inLanguage: 'vi',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: UA_KB_ARTICLES.length,
      itemListElement: UA_KB_ARTICLES.map((art, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: art.vi.title,
        url: `${UA_SITE_URLS.kbVi}/${art.slug}`,
      })),
    },
  };

  return (
    <UaAcademyLayout
      locale="vi"
      activeSection="kb"
      enHref="/ua-marketing-course/kb"
      viHref="/ua-marketing-course/vi/kb"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <UaKbExplorer initialLocale="vi" detectedRegion="VN" />
    </UaAcademyLayout>
  );
}
