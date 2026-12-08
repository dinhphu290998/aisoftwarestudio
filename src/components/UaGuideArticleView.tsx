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

  return (
    <article className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <Link href="/" className="hover:text-slate-900 transition">
          AI Software Studio
        </Link>
        <span>/</span>
        <Link
          href={guidesBase}
          className="hover:text-slate-900 transition inline-flex items-center gap-1 text-slate-700 font-semibold"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{isVi ? 'Tài liệu UA' : 'UA Playbooks'}</span>
        </Link>
        <span>/</span>
        <span className="text-slate-900 font-medium">{UA_GUIDE_CATEGORIES[guide.category][locale]}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Main Long-Form Editorial Content */}
        <div className="lg:col-span-8 space-y-6">
          {/* Header & Intro */}
          <header className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5 shadow-sm">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-700 font-semibold">
                {UA_GUIDE_CATEGORIES[guide.category][locale]}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-500 font-mono">
                <Clock className="w-3.5 h-3.5" />
                <span>
                  {guide.readingMinutes} {isVi ? 'phút đọc' : 'min read'}
                </span>
              </span>
              <span className="text-slate-400 font-mono ml-auto">
                {isVi ? 'Cập nhật:' : 'Updated:'} {guide.updatedAt}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {loc.h1}
            </h1>

            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">{loc.intro}</p>

            {/* Key Takeaways Box */}
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div className="flex items-center gap-2 text-slate-900 text-xs font-bold uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{isVi ? 'Điểm cốt lõi cần nắm nhanh' : 'Key Studio Takeaways'}</span>
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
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
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5 shadow-sm"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">{sec.h2}</h2>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">{sec.intro}</p>

              {sec.table && (
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                        {sec.table.headers.map((h, i) => (
                          <th key={i} className="py-3 px-4 font-semibold whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-slate-600 bg-white">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50/70">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-3 px-4 leading-relaxed ${
                                cIdx === 0 ? 'font-semibold text-slate-900 whitespace-nowrap' : ''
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
                      className="p-5 rounded-xl bg-slate-50/80 border border-slate-200/90 space-y-3"
                    >
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">{sub.h3}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{sub.body}</p>
                      {sub.formula && (
                        <pre className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
                          <code>{sub.formula}</code>
                        </pre>
                      )}
                      {sub.bullets && (
                        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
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
          <section className="rounded-2xl border border-rose-200 bg-rose-50/60 p-6 sm:p-8 space-y-4">
            <h2 className="text-lg sm:text-xl font-bold text-rose-900 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0" />
              <span>{loc.mistakesTitle}</span>
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-rose-950/85 leading-relaxed">
              {loc.commonMistakes.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </section>

          {/* FAQ Section */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-slate-700" />
              <span>{isVi ? 'Câu Hỏi Thường Gặp (FAQ)' : 'Frequently Asked Questions (FAQ)'}</span>
            </h2>
            <div className="space-y-3.5">
              {loc.faqs.map((faq, idx) => (
                <div key={idx} className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">{faq.q}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Conclusion + Action CTA */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 shadow-sm">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              {isVi ? 'Kết Luận & Bước Thực Hành Tiếp Theo' : 'Conclusion & Next Hands-On Step'}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{loc.conclusion}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={labUrl}
                className="px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs inline-flex items-center gap-2 transition"
              >
                <Play className="w-3.5 h-3.5" />
                <span>{isVi ? 'Mở Bài Học & Giả Lập 1:1 Miễn Phí' : 'Launch Free Lesson & 1:1 Simulator'}</span>
              </a>
              <Link
                href={kbBase}
                className="px-5 py-2.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold text-xs inline-flex items-center gap-2 transition"
              >
                <Terminal className="w-3.5 h-3.5 text-slate-500" />
                <span>{isVi ? `Xem ${UA_KB_ARTICLES.length} bài Hỏi đáp & Xử lý lỗi` : `Browse ${UA_KB_ARTICLES.length} UA Q&A Fixes`}</span>
              </Link>
            </div>
          </section>

          <UaGlobalDonate locale={locale} compact />
        </div>

        {/* Sticky Sidebar */}
        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-20">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 text-slate-500 text-[11px] font-semibold uppercase tracking-wider">
              <Play className="w-3.5 h-3.5 text-slate-700" />
              <span>{isVi ? 'Thực hành trực tiếp 1:1' : '1:1 Interactive Ads Sandbox'}</span>
            </div>
            <h3 className="text-base font-bold text-slate-900 leading-snug">
              {isVi
                ? 'Áp dụng ngay vào Học Viện UA Growth Academy'
                : 'Practice This Playbook Live Inside UA Growth Academy'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isVi
                ? 'Mở khóa 29 bài học song ngữ + trình giả lập Google Ads, Meta AAA, TikTok Ads, Adjust/AppsFlyer và AppStore Spy hoàn toàn miễn phí.'
                : 'Unlock 29 bilingual lessons + live 1:1 Google Ads, Meta AAA, TikTok Ads, Adjust/AppsFlyer & AppStore Spy tools 100% free.'}
            </p>
            <a
              href={labUrl}
              className="w-full py-2.5 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs flex items-center justify-center gap-2 transition"
            >
              <BookOpen className="w-4 h-4" />
              <span>{isVi ? `Mở Bài ${guide.relatedLessonId} Ngay` : `Open Lesson ${guide.relatedLessonId} Now`}</span>
            </a>
          </div>

          {relatedKb.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {isVi ? 'Hỏi đáp & Xử lý lỗi liên quan' : 'Related Troubleshooting Q&A'}
              </h3>
              <div className="space-y-2.5">
                {relatedKb.map((k) => (
                  <Link
                    key={k.slug}
                    href={`${kbBase}/${k.slug}`}
                    className="block p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 transition space-y-1 group"
                  >
                    <div className="text-xs font-semibold text-slate-900 group-hover:text-blue-600 leading-snug">
                      {k[locale].title}
                    </div>
                    <div className="text-[11px] text-slate-500 inline-flex items-center gap-1">
                      <span>{isVi ? 'Xem lời giải' : 'Read SOP'}</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {isVi ? 'Tài liệu chuyên sâu khác' : 'More UA Playbooks'}
            </h3>
            <div className="space-y-2.5">
              {relatedGuides.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`${guidesBase}/${rel.slug}`}
                  className="block p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 transition space-y-1 group"
                >
                  <div className="text-xs font-semibold text-slate-900 group-hover:text-blue-600 leading-snug">
                    {rel[locale].seoTitle}
                  </div>
                  <div className="text-[11px] text-slate-500 font-mono">
                    {rel.readingMinutes} {isVi ? 'phút đọc' : 'min read'}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <UaGlobalDonate locale={locale} variant="sidebar" />
        </aside>
      </div>
    </article>
  );
}
