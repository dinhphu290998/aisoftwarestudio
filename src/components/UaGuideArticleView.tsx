'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  HelpCircle,
  Play,
  ShieldAlert,
  Terminal,
} from 'lucide-react';
import { UA_GUIDE_CATEGORIES, UA_SEO_GUIDES, type UaSeoGuide } from '@/data/uaSeoGuides';
import { UA_KB_ARTICLES } from '@/data/uaKnowledgeBase';
import type { UaLocale } from '@/data/uaCourseConfig';
import { UaGlobalDonate } from './UaGlobalDonate';

interface UaGuideArticleViewProps {
  guide: UaSeoGuide;
  locale: UaLocale;
}

export function UaGuideArticleView({ guide, locale }: UaGuideArticleViewProps) {
  const isVi = locale === 'vi';
  const loc = guide[locale];
  const guidesBase = isVi ? '/ua-marketing-course/vi/guides' : '/ua-marketing-course/guides';
  const kbBase = isVi ? '/ua-marketing-course/vi/kb' : '/ua-marketing-course/kb';
  const courseBase = isVi ? '/ua-marketing-course/vi' : '/ua-marketing-course';

  const labParams = new URLSearchParams();
  if (guide.relatedLessonId) labParams.set('lesson', guide.relatedLessonId);
  if (guide.relatedTab && guide.relatedTab !== 'ua-academy') labParams.set('tab', guide.relatedTab);
  const labUrl = labParams.toString() ? `${courseBase}?${labParams.toString()}` : courseBase;

  const relatedKb = UA_KB_ARTICLES.filter((k) => guide.relatedKbSlugs.includes(k.slug));
  const relatedGuides = UA_SEO_GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  const setLocaleCookie = (nextLocale: UaLocale) => {
    try {
      document.cookie = `ua_locale=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    } catch {
      // ignore
    }
  };

  return (
    <article className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-16 space-y-8 relative z-10">
      {/* Breadcrumb & Clean Path Locale Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-white transition">
            AI Software Studio
          </Link>
          <span>/</span>
          <Link
            href={guidesBase}
            className="hover:text-white transition inline-flex items-center gap-1 text-emerald-400 font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isVi ? 'Cẩm Nang SEO UA' : 'UA Deep Guides'}</span>
          </Link>
          <span>/</span>
          <span className="text-slate-200 font-medium">{UA_GUIDE_CATEGORIES[guide.category][locale]}</span>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-semibold">
          <Link
            href={`/ua-marketing-course/guides/${guide.slug}`}
            onClick={() => setLocaleCookie('en')}
            className={`px-3 py-1 rounded-lg transition ${
              locale === 'en' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            EN
          </Link>
          <Link
            href={`/ua-marketing-course/vi/guides/${guide.slug}`}
            onClick={() => setLocaleCookie('vi')}
            className={`px-3 py-1 rounded-lg transition ${
              locale === 'vi' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            VI
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Long-Form SEO Content */}
        <div className="lg:col-span-8 space-y-7">
          {/* Header & Intro */}
          <header className="rounded-3xl border border-white/10 bg-[#0b0c10]/95 p-6 sm:p-9 space-y-5 shadow-2xl">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold">
                {UA_GUIDE_CATEGORIES[guide.category][locale]}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-400 font-mono">
                <Clock className="w-3.5 h-3.5" />
                <span>
                  {guide.readingMinutes} {isVi ? 'phút đọc' : 'min read'}
                </span>
              </span>
              <span className="text-slate-500 font-mono ml-auto">
                {isVi ? 'Cập nhật:' : 'Updated:'} {guide.updatedAt}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              {loc.h1}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{loc.intro}</p>

            {/* Key Takeaways Box */}
            <div className="p-5 rounded-2xl bg-blue-500/10 border border-blue-500/25 space-y-2.5">
              <div className="flex items-center gap-2 text-blue-300 text-xs font-bold uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>{isVi ? 'Điểm cốt lõi cần nắm nhanh' : 'Key Studio Takeaways'}</span>
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                {loc.keyTakeaways.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          </header>

          {/* H2 / H3 Structured Sections */}
          {loc.sections.map((sec, idx) => (
            <section
              key={idx}
              className="rounded-3xl border border-white/10 bg-[#0b0c10]/95 p-6 sm:p-8 space-y-5 shadow-xl"
            >
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">{sec.h2}</h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{sec.intro}</p>

              {sec.table && (
                <div className="overflow-x-auto rounded-2xl border border-white/10">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-white/[0.05] border-b border-white/10 text-slate-200">
                        {sec.table.headers.map((h, i) => (
                          <th key={i} className="py-3 px-4 font-bold whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-slate-300">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-white/[0.02]">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-3 px-4 leading-relaxed ${
                                cIdx === 0 ? 'font-bold text-white whitespace-nowrap' : ''
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {sec.subsections && (
                <div className="space-y-4">
                  {sec.subsections.map((sub, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3"
                    >
                      <h3 className="text-base sm:text-lg font-bold text-white leading-snug">{sub.h3}</h3>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{sub.body}</p>
                      {sub.formula && (
                        <pre className="p-3.5 rounded-xl bg-black/70 border border-white/15 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
                          <code>{sub.formula}</code>
                        </pre>
                      )}
                      {sub.bullets && (
                        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                          {sub.bullets.map((b, bIdx) => (
                            <li key={bIdx}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}

          {/* Common Mistakes */}
          <section className="rounded-3xl border border-rose-500/30 bg-rose-500/[0.06] p-6 sm:p-8 space-y-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-rose-200 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />
              <span>{loc.mistakesTitle}</span>
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-rose-100/90 leading-relaxed">
              {loc.commonMistakes.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </section>

          {/* FAQ Section */}
          <section className="rounded-3xl border border-white/10 bg-[#0b0c10]/95 p-6 sm:p-8 space-y-5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-blue-400" />
              <span>{isVi ? 'Câu Hỏi Thường Gặp (FAQ)' : 'Frequently Asked Questions (FAQ)'}</span>
            </h2>
            <div className="space-y-4">
              {loc.faqs.map((faq, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                  <h3 className="text-sm sm:text-base font-bold text-white">{faq.q}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Conclusion + Action CTA */}
          <section className="rounded-3xl border border-emerald-500/35 bg-gradient-to-br from-emerald-950/50 to-[#0b0c10] p-6 sm:p-8 space-y-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              {isVi ? 'Kết Luận & Bước Thực Hành Tiếp Theo' : 'Conclusion & Next Hands-On Step'}
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed">{loc.conclusion}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={labUrl}
                className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs inline-flex items-center gap-2 transition"
              >
                <Play className="w-4 h-4" />
                <span>{isVi ? 'Mở Bài Học & Giả Lập 1:1 Miễn Phí' : 'Launch Free Lesson & 1:1 Simulator'}</span>
              </a>
              <Link
                href={kbBase}
                className="px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-slate-100 font-semibold text-xs inline-flex items-center gap-2 transition"
              >
                <Terminal className="w-4 h-4 text-indigo-400" />
                <span>{isVi ? 'Xem 28 bài Q&A xử lý lỗi UA' : 'Browse 28 UA Q&A Fixes'}</span>
              </Link>
            </div>
          </section>

          <UaGlobalDonate locale={locale} compact />
        </div>

        {/* Sticky Sidebar: Prominent Donate Card + Interactive Lab CTA + Related Q&A + Related Guides */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <UaGlobalDonate locale={locale} variant="sidebar" />

          <div className="rounded-2xl border border-indigo-500/35 bg-gradient-to-br from-indigo-950/60 to-[#0b0c10] p-6 space-y-4">
            <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase tracking-wider">
              <Play className="w-4 h-4" />
              <span>{isVi ? 'Thực hành trực tiếp 1:1' : '1:1 Interactive Ads Sandbox'}</span>
            </div>
            <h3 className="text-base font-bold text-white leading-snug">
              {isVi
                ? 'Áp dụng ngay vào Học Viện UA Growth Academy'
                : 'Practice This Playbook Live Inside UA Growth Academy'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isVi
                ? 'Mở khóa 29 bài học song ngữ + trình giả lập Google Ads AC, Meta AAA, TikTok Ads, MMP Adjust và công cụ ASO Sniper hoàn toàn miễn phí.'
                : 'Unlock 29 bilingual lessons + live 1:1 Google Ads AC, Meta AAA, TikTok Ads, MMP Adjust & ASO Keyword Sniper sandboxes 100% free.'}
            </p>
            <a
              href={labUrl}
              className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-indigo-500/25"
            >
              <BookOpen className="w-4 h-4" />
              <span>{isVi ? `Mở Bài ${guide.relatedLessonId} Ngay` : `Open Lesson ${guide.relatedLessonId} Now`}</span>
            </a>
          </div>

          {relatedKb.length > 0 && (
            <div className="rounded-2xl border border-white/10 bg-[#0b0c10]/95 p-5 space-y-3.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {isVi ? 'Q&A Xử Lý Lỗi Liên Quan' : 'Related Troubleshooting Q&A'}
              </h3>
              <div className="space-y-2.5">
                {relatedKb.map((k) => (
                  <Link
                    key={k.slug}
                    href={`${kbBase}/${k.slug}`}
                    className="block p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-indigo-500/40 transition space-y-1 group"
                  >
                    <div className="text-xs font-semibold text-slate-100 group-hover:text-indigo-300 leading-snug">
                      {k[locale].title}
                    </div>
                    <div className="text-[11px] text-indigo-400 inline-flex items-center gap-1">
                      <span>{isVi ? 'Xem lời giải' : 'Read SOP'}</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-white/10 bg-[#0b0c10]/95 p-5 space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {isVi ? 'Cẩm Nang Chuyên Sâu Khác' : 'More UA Deep-Dive Guides'}
            </h3>
            <div className="space-y-2.5">
              {relatedGuides.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`${guidesBase}/${rel.slug}`}
                  className="block p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-emerald-500/40 transition space-y-1 group"
                >
                  <div className="text-xs font-semibold text-slate-100 group-hover:text-emerald-300 leading-snug">
                    {rel[locale].seoTitle}
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono">
                    {rel.readingMinutes} {isVi ? 'phút đọc' : 'min read'}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
