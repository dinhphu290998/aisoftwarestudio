import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { UaGlobalDonate } from '@/components/UaGlobalDonate';
import { resolveUaLocale } from '@/lib/uaLocale';
import { ArrowLeft, BookOpen, Cpu, Globe2, ShieldCheck } from 'lucide-react';

interface DonatePageProps {
  searchParams: Promise<{ lang?: string }>;
}

export async function generateMetadata({ searchParams }: DonatePageProps): Promise<Metadata> {
  const { lang } = await searchParams;
  const { locale } = await resolveUaLocale(lang);
  const isVi = locale === 'vi';

  const title = isVi
    ? 'Ủng Hộ Khóa Học UA Growth Academy Toàn Cầu | AI Software Studio'
    : 'Sponsor & Support UA Growth Academy Globally | AI Software Studio';
  const description = isVi
    ? 'Chung tay cùng AI Software Studio duy trì miễn phí trọn bộ giáo trình UA Marketing, trình giả lập 1:1 Ads Manager, công cụ ASO Keyword Sniper và kho tri thức QA.'
    : 'Support AI Software Studio to keep the entire Mobile App UA curriculum, 1:1 Ads Manager simulators, ASO Keyword Sniper, and bilingual QA Knowledge Base free worldwide.';

  return {
    title,
    description,
    alternates: {
      canonical: 'https://aisoftwarestudio.co/ua-marketing-course/donate',
      languages: {
        en: 'https://aisoftwarestudio.co/ua-marketing-course/donate?lang=en',
        vi: 'https://aisoftwarestudio.co/ua-marketing-course/donate?lang=vi',
        'x-default': 'https://aisoftwarestudio.co/ua-marketing-course/donate',
      },
    },
  };
}

export default async function UaDonatePage({ searchParams }: DonatePageProps) {
  const { lang } = await searchParams;
  const { locale } = await resolveUaLocale(lang);
  const isVi = locale === 'vi';

  const pillars = isVi
    ? [
        {
          icon: BookOpen,
          title: 'Giáo trình 7 Chuyên đề + SKAN 4.0',
          desc: 'Cập nhật liên tục kiến thức chuẩn Studio từ Trainee đến Senior-Ready Junior UA.',
        },
        {
          icon: Cpu,
          title: 'Máy chủ ASO & Giả lập 1:1',
          desc: 'Duy trì API phân tích từ khóa Google Play trực tiếp & 4 trình giả lập Ads không thu phí.',
        },
        {
          icon: Globe2,
          title: 'Tri thức đa ngôn ngữ toàn cầu',
          desc: 'Mở rộng thư viện giải đáp lỗi thực chiến bằng cả Tiếng Anh lẫn Tiếng Việt.',
        },
      ]
    : [
        {
          icon: BookOpen,
          title: '7 Modules + SKAN 4.0 Curriculum',
          desc: 'Maintained at modern mobile studio standards from Fresher foundations to Studio P&L.',
        },
        {
          icon: Cpu,
          title: 'Free ASO API & 1:1 Simulators',
          desc: 'Keeps live Google Play SERP keyword scraping and 4 ad console sandboxes online free.',
        },
        {
          icon: Globe2,
          title: 'Bilingual Global Access',
          desc: 'Expands verified StackOverflow-style troubleshooting playbooks across English & Vietnamese.',
        },
      ];

  return (
    <main className="min-h-screen bg-[#050505] text-slate-50 flex flex-col font-sans relative overflow-x-hidden">
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#8080800e_1px,transparent_1px),linear-gradient(to_bottom,#8080800e_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />
      <div className="fixed top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-amber-500/10 blur-[180px] pointer-events-none" />

      <Header />

      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-28 pb-16 space-y-8 relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs font-semibold">
            <a
              href="/ua-marketing-course"
              className="text-blue-400 hover:text-blue-300 flex items-center gap-1.5 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isVi ? 'Quay lại Học Viện UA' : 'Back to UA Academy'}</span>
            </a>
            <span className="text-slate-600">•</span>
            <Link
              href={`/ua-marketing-course/kb?lang=${locale}`}
              className="text-slate-300 hover:text-white transition"
            >
              {isVi ? 'Kho QA Knowledge Base' : 'UA Knowledge Base'}
            </Link>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-semibold">
            <Link
              href="/ua-marketing-course/donate?lang=en"
              className={`px-3 py-1 rounded-lg transition ${
                locale === 'en' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              English (Global)
            </Link>
            <Link
              href="/ua-marketing-course/donate?lang=vi"
              className={`px-3 py-1 rounded-lg transition ${
                locale === 'vi' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              Tiếng Việt (VN)
            </Link>
          </div>
        </div>

        <UaGlobalDonate locale={locale} />

        {/* Transparency Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2.5"
              >
                <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-white">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center gap-3 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            {isVi
              ? 'Toàn bộ khoản đóng góp hoàn toàn tự nguyện — học viên vẫn sử dụng miễn phí 100% tính năng học tập và giả lập dù không donate.'
              : 'All sponsorships are strictly voluntary — every lesson, simulator, and ASO workflow remains 100% free without paywalls.'}
          </span>
        </div>
      </div>

      <Footer />
    </main>
  );
}
