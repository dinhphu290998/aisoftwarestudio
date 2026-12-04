import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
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
    <main className="min-h-screen bg-[#050505] text-slate-50 flex flex-col font-sans relative overflow-x-hidden">
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#8080800e_1px,transparent_1px),linear-gradient(to_bottom,#8080800e_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />
      <Header />

      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 pt-28 pb-16 space-y-6 relative z-10 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs font-semibold">
            <a
              href="/ua-marketing-course/vi"
              className="text-blue-400 hover:text-blue-300 flex items-center gap-1.5 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Quay lại Học Viện UA</span>
            </a>
            <span className="text-slate-600">•</span>
            <Link href="/ua-marketing-course/vi/guides" className="text-slate-300 hover:text-white transition">
              Bài viết SEO UA
            </Link>
            <span className="text-slate-600">•</span>
            <Link href="/ua-marketing-course/vi/kb" className="text-slate-300 hover:text-white transition">
              Kho Q&amp;A
            </Link>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-semibold">
            <Link
              href="/ua-marketing-course/donate"
              className="px-3 py-1 rounded-lg text-slate-300 hover:text-white transition"
            >
              English
            </Link>
            <Link href="/ua-marketing-course/vi/donate" className="px-3 py-1 rounded-lg bg-blue-600 text-white">
              Tiếng Việt
            </Link>
          </div>
        </div>

        <UaGlobalDonate locale="vi" />
      </div>

      <Footer />
    </main>
  );
}
