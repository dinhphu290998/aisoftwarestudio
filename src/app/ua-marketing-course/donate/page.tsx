import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { UaAcademyLayout } from '@/components/UaAcademyLayout';
import { UaGlobalDonate } from '@/components/UaGlobalDonate';
import { UA_SITE_URLS } from '@/data/uaCourseConfig';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Support UA Growth Academy | AI Software Studio',
  description:
    'Voluntarily support AI Software Studio to keep UA Growth Academy, 1:1 Ads Manager simulators, ASO Keyword Sniper, and bilingual UA guides 100% free worldwide.',
  alternates: {
    canonical: UA_SITE_URLS.donate,
    languages: {
      en: UA_SITE_URLS.donate,
      vi: UA_SITE_URLS.donateVi,
      'x-default': UA_SITE_URLS.donate,
    },
  },
  openGraph: {
    title: 'Support UA Growth Academy | AI Software Studio',
    description:
      'Keep UA Growth Academy, 1:1 Ads Manager sandboxes, and bilingual Mobile UA guides 100% free worldwide.',
    url: UA_SITE_URLS.donate,
    siteName: 'AI Software Studio',
    images: [{ url: UA_SITE_URLS.ogImage, width: 1200, height: 630, alt: 'UA Growth Academy - AI Software Studio' }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Support UA Growth Academy | AI Software Studio',
    description: 'Keep UA Growth Academy and 1:1 Ads Simulators 100% free worldwide.',
    images: [UA_SITE_URLS.ogImage],
  },
};

export default function UaDonatePageEn() {
  return (
    <UaAcademyLayout
      locale="en"
      activeSection="donate"
      enHref="/ua-marketing-course/donate"
      viHref="/ua-marketing-course/vi/donate"
    >
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500">
          <a
            href="/ua-marketing-course?lang=en"
            className="text-slate-700 hover:text-slate-900 flex items-center gap-1.5 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to UA Academy</span>
          </a>
          <span className="text-slate-300">•</span>
          <Link href="/ua-marketing-course/guides" className="hover:text-slate-900 transition">
            UA Playbooks
          </Link>
          <span className="text-slate-300">•</span>
          <Link href="/ua-marketing-course/kb" className="hover:text-slate-900 transition">
            Help &amp; Q&amp;A
          </Link>
        </div>

        <UaGlobalDonate locale="en" />
      </div>
    </UaAcademyLayout>
  );
}
