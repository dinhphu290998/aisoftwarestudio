import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { UaAcademyLayout } from '@/components/UaAcademyLayout';
import { UaGlobalDonate } from '@/components/UaGlobalDonate';
import { UA_SITE_URLS } from '@/data/uaCourseConfig';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Ủng Hộ Khóa Học UA Growth Academy | AI Software Studio',
  description:
    'Ủng hộ tự nguyện cùng AI Software Studio duy trì miễn phí trọn bộ giáo trình UA Marketing, trình giả lập 1:1 Ads Manager, công cụ ASO và kho bài viết song ngữ.',
  alternates: {
    canonical: UA_SITE_URLS.donateVi,
    languages: {
      en: UA_SITE_URLS.donate,
      vi: UA_SITE_URLS.donateVi,
      'x-default': UA_SITE_URLS.donate,
    },
  },
  openGraph: {
    title: 'Ủng Hộ Khóa Học UA Growth Academy | AI Software Studio',
    description:
      'Chung tay duy trì miễn phí khóa học UA Marketing, giả lập 1:1 Ads Manager và kho tài liệu SEO song ngữ.',
    url: UA_SITE_URLS.donateVi,
    siteName: 'AI Software Studio',
    images: [{ url: UA_SITE_URLS.ogImage, width: 1200, height: 630, alt: 'UA Growth Academy - AI Software Studio' }],
    locale: 'vi_VN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ủng Hộ Khóa Học UA Growth Academy | AI Software Studio',
    description: 'Duy trì miễn phí khóa học UA Marketing & trình giả lập Ads 1:1.',
    images: [UA_SITE_URLS.ogImage],
  },
};

export default function UaDonatePageVi() {
  return (
    <UaAcademyLayout
      locale="vi"
      activeSection="donate"
      enHref="/ua-marketing-course/donate"
      viHref="/ua-marketing-course/vi/donate"
    >
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500">
          <a
            href="/ua-marketing-course/vi"
            className="text-slate-700 hover:text-slate-900 flex items-center gap-1.5 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Quay lại Khóa học UA</span>
          </a>
          <span className="text-slate-300">•</span>
          <Link href="/ua-marketing-course/vi/guides" className="hover:text-slate-900 transition">
            Tài liệu UA
          </Link>
          <span className="text-slate-300">•</span>
          <Link href="/ua-marketing-course/vi/kb" className="hover:text-slate-900 transition">
            Hỏi đáp &amp; Xử lý lỗi
          </Link>
        </div>

        <UaGlobalDonate locale="vi" />
      </div>
    </UaAcademyLayout>
  );
}
