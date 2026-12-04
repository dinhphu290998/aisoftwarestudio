'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  ThumbsUp,
  AlertTriangle,
  Play,
  Terminal,
  Tag,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';
import { KB_CATEGORIES, UA_KB_ARTICLES, type UaKbArticle } from '@/data/uaKnowledgeBase';
import type { UaLocale } from '@/data/uaCourseConfig';
import { UaGlobalDonate } from './UaGlobalDonate';

interface UaKbArticleViewProps {
  article: UaKbArticle;
  initialLocale: UaLocale;
}

export function UaKbArticleView({ article, initialLocale }: UaKbArticleViewProps) {
  const [locale, setLocale] = useState<UaLocale>(initialLocale);
  const [hasVoted, setHasVoted] = useState(false);

  const isVi = locale === 'vi';
  const loc = article[locale];

  useEffect(() => {
    try {
      const voted = localStorage.getItem(`ua_kb_voted_${article.slug}`) === '1';
      setHasVoted(voted);
    } catch {
      // ignore
    }
  }, [article.slug]);

  const handleVote = () => {
    const next = !hasVoted;
    setHasVoted(next);
    try {
      localStorage.setItem(`ua_kb_voted_${article.slug}`, next ? '1' : '0');
    } catch {
      // ignore
    }
  };

  const handleLocaleChange = (nextLocale: UaLocale) => {
    setLocale(nextLocale);
    try {
      document.cookie = `ua_locale=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
      const url = new URL(window.location.href);
      url.searchParams.set('lang', nextLocale);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore
    }
  };

  const relatedArticles = UA_KB_ARTICLES.filter(
    (a) => a.slug !== article.slug && (a.category === article.category || a.level === article.level)
  ).slice(0, 4);

  const labParams = new URLSearchParams();
  if (article.relatedLessonId) labParams.set('lesson', article.relatedLessonId);
  if (article.relatedTab && article.relatedTab !== 'ua-academy') labParams.set('tab', article.relatedTab);
  const labUrl = labParams.toString() ? `/ua-marketing-course?${labParams.toString()}` : '/ua-marketing-course';

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-16 space-y-8 relative z-10">
      {/* Breadcrumb & Locale Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <Link href="/" className="hover:text-white transition">
            AI Software Studio
          </Link>
          <span>/</span>
          <Link
            href={`/ua-marketing-course/kb?lang=${locale}`}
            className="hover:text-white transition flex items-center gap-1 text-blue-400 font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isVi ? 'UA Knowledge Base' : 'UA Knowledge Base'}</span>
          </Link>
          <span>/</span>
          <span className="text-slate-200 font-medium">{KB_CATEGORIES[article.category][locale]}</span>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-semibold">
          <button
            type="button"
            onClick={() => handleLocaleChange('en')}
            className={`px-3 py-1 rounded-lg transition cursor-pointer ${
              locale === 'en' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => handleLocaleChange('vi')}
            className={`px-3 py-1 rounded-lg transition cursor-pointer ${
              locale === 'vi' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            VI
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main StackOverflow Question + Accepted Answer Column */}
        <div className="lg:col-span-8 space-y-6">
          {/* Question Card */}
          <div className="rounded-3xl border border-white/10 bg-[#0b0c10]/95 p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-blue-500/15 border border-blue-500/30 text-blue-300 font-bold">
                {KB_CATEGORIES[article.category][locale]}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white/[0.06] text-slate-300 font-mono uppercase">
                {article.level}
              </span>
              <span className="text-slate-500 font-mono ml-auto">
                {isVi ? 'Cập nhật:' : 'Updated:'} {article.updatedAt} · {article.viewsLabel}{' '}
                {isVi ? 'lượt xem' : 'views'}
              </span>
            </div>

            <div className="flex items-start gap-4">
              {/* Upvote Column */}
              <button
                type="button"
                onClick={handleVote}
                aria-label="Upvote helpful question"
                className={`flex flex-col items-center justify-center px-3 py-2.5 rounded-2xl border transition shrink-0 cursor-pointer ${
                  hasVoted
                    ? 'bg-blue-600/25 border-blue-400 text-blue-200'
                    : 'bg-white/[0.04] border-white/10 text-slate-300 hover:border-white/30'
                }`}
              >
                <ThumbsUp className="w-4 h-4 mb-1" />
                <span className="font-mono text-sm font-bold">{article.votes + (hasVoted ? 1 : 0)}</span>
              </button>

              <div className="space-y-3">
                <h1 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                  {loc.title}
                </h1>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed bg-white/[0.03] border border-white/10 rounded-2xl p-4">
                  {loc.questionDetail}
                </p>
              </div>
            </div>

            {/* Root Cause Diagnosis */}
            <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/25 space-y-2.5">
              <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4" />
                <span>{loc.rootCauseTitle}</span>
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                {loc.rootCausePoints.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-1">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-300"
                >
                  <Tag className="w-3 h-3 text-slate-500" />
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Accepted Solution Card */}
          <div className="rounded-3xl border border-emerald-500/35 bg-gradient-to-b from-[#0b1411] to-[#0a0c10] p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-500/20 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    {isVi ? 'Giải pháp chuẩn xác đã kiểm chứng' : 'Verified Accepted Solution'}
                  </div>
                  <div className="text-xs text-slate-400">
                    {isVi ? 'Quy trình chuẩn AI Software Studio UA Team' : 'AI Software Studio Production SOP'}
                  </div>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold">
                100% Practical SOP
              </span>
            </div>

            <p className="text-sm sm:text-base text-slate-200 font-medium leading-relaxed">
              {loc.acceptedAnswerIntro}
            </p>

            {/* Step-by-step fix blocks */}
            <div className="space-y-4">
              {loc.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-black/45 border border-white/10 space-y-2.5"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <div className="space-y-2 flex-1">
                      <h2 className="text-sm sm:text-base font-bold text-white leading-snug">
                        {step.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{step.detail}</p>
                      {step.formulaOrCode && (
                        <pre className="p-3.5 rounded-xl bg-[#050608] border border-white/15 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
                          <code>{step.formulaOrCode}</code>
                        </pre>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Common Pitfalls */}
            <div className="p-5 rounded-2xl bg-rose-500/10 border border-rose-500/25 space-y-2">
              <div className="flex items-center gap-2 text-rose-300 font-bold text-xs uppercase tracking-wider">
                <ShieldAlert className="w-4 h-4" />
                <span>{isVi ? 'Sai lầm cần tránh' : 'Common Mistakes to Avoid'}</span>
              </div>
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-rose-100/90 leading-relaxed">
                {loc.avoidMistakes.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </div>
          </div>

          <UaGlobalDonate locale={locale} compact />
        </div>

        {/* Right Sidebar: Interactive Simulator CTA + Related Questions */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          {/* Interactive Lab Deep Link */}
          <div className="rounded-2xl border border-indigo-500/35 bg-gradient-to-br from-indigo-950/60 to-[#0b0c10] p-6 space-y-4">
            <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase tracking-wider">
              <Terminal className="w-4 h-4" />
              <span>{isVi ? 'Thực hành trực tiếp 1:1' : 'Hands-On Interactive Sandbox'}</span>
            </div>
            <h3 className="text-base font-bold text-white leading-snug">
              {isVi
                ? 'Áp dụng ngay vào Học viện UA & Trình giả lập Ads 1:1'
                : 'Test This Solution Inside Our Live UA Simulators'}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {isVi
                ? 'Mở bài học chuyên đề hoặc bảng điều khiển giả lập Google Ads, Meta AAA, TikTok Ads, MMP Adjust và ASO Sniper hoàn toàn miễn phí.'
                : 'Jump directly into the matching Academy module or practice safely on 1:1 Google Ads AC, Meta AAA, TikTok, MMP Adjust & ASO Sniper tools.'}
            </p>
            <a
              href={labUrl}
              className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-indigo-500/25"
            >
              <Play className="w-4 h-4" />
              <span>{isVi ? 'Mở Bài Học / Công Cụ Ngay' : 'Launch Interactive Lesson / Tool'}</span>
            </a>
          </div>

          {/* Related StackOverflow Articles */}
          <div className="rounded-2xl border border-white/10 bg-[#0b0c10]/95 p-5 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {isVi ? 'Câu hỏi & Lỗi UA liên quan' : 'Related UA Questions'}
            </h3>
            <div className="space-y-3">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/ua-marketing-course/kb/${rel.slug}?lang=${locale}`}
                  className="block p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-blue-500/35 transition space-y-1.5 group"
                >
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span className="text-emerald-400 font-semibold">{rel.votes} votes</span>
                    <span>{KB_CATEGORIES[rel.category][locale]}</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-100 group-hover:text-blue-400 transition-colors leading-snug">
                    {rel[locale].title}
                  </div>
                  <div className="text-[11px] text-blue-400 flex items-center gap-1 pt-0.5">
                    <span>{isVi ? 'Đọc ngay' : 'Read answer'}</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
