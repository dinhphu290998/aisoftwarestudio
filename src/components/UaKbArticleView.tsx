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
  const locale = initialLocale;
  const [hasVoted, setHasVoted] = useState(false);

  const isVi = locale === 'vi';
  const loc = article[locale];
  const kbBasePath = isVi ? '/ua-marketing-course/vi/kb' : '/ua-marketing-course/kb';
  const courseBasePath = isVi ? '/ua-marketing-course/vi' : '/ua-marketing-course';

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

  const relatedArticles = UA_KB_ARTICLES.filter(
    (a) => a.slug !== article.slug && (a.category === article.category || a.level === article.level)
  ).slice(0, 4);

  const labParams = new URLSearchParams();
  if (article.relatedLessonId) labParams.set('lesson', article.relatedLessonId);
  if (article.relatedTab && article.relatedTab !== 'ua-academy') labParams.set('tab', article.relatedTab);
  const labUrl = labParams.toString() ? `${courseBasePath}?${labParams.toString()}` : courseBasePath;

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <Link href="/" className="hover:text-slate-900 transition">
          AI Software Studio
        </Link>
        <span>/</span>
        <Link
          href={kbBasePath}
          className="hover:text-slate-900 transition flex items-center gap-1 text-slate-700 font-semibold"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{isVi ? 'Hỏi đáp & Xử lý lỗi' : 'Help & Q&A'}</span>
        </Link>
        <span>/</span>
        <span className="text-slate-900 font-medium">{KB_CATEGORIES[article.category][locale]}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Main Question + Accepted Answer Column */}
        <div className="lg:col-span-8 space-y-6">
          {/* Question Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5 shadow-sm">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-slate-700 font-semibold">
                {KB_CATEGORIES[article.category][locale]}
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-600 font-mono uppercase">
                {article.level}
              </span>
              <span className="text-slate-400 font-mono ml-auto">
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
                className={`flex flex-col items-center justify-center px-3 py-2.5 rounded-xl border transition shrink-0 cursor-pointer ${
                  hasVoted
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <ThumbsUp className="w-4 h-4 mb-1" />
                <span className="font-mono text-sm font-bold">{article.votes + (hasVoted ? 1 : 0)}</span>
              </button>

              <div className="space-y-3 min-w-0 flex-1">
                <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                  {loc.title}
                </h1>
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-4">
                  {loc.questionDetail}
                </p>
              </div>
            </div>

            {/* Root Cause Diagnosis */}
            <div className="p-5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2.5">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-xs uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <span>{loc.rootCauseTitle}</span>
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-amber-950/85 leading-relaxed">
                {loc.rootCausePoints.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-xs font-mono text-slate-600"
                >
                  <Tag className="w-3 h-3 text-slate-400" />
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Accepted Solution Card */}
          <div className="rounded-2xl border border-emerald-200 bg-white p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    {isVi ? 'Giải pháp chuẩn xác đã kiểm chứng' : 'Verified Accepted Solution'}
                  </div>
                  <div className="text-xs text-slate-500">
                    {isVi ? 'Quy trình chuẩn AI Software Studio UA Team' : 'AI Software Studio Production SOP'}
                  </div>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-semibold">
                100% Practical SOP
              </span>
            </div>

            <p className="text-sm sm:text-[15px] text-slate-700 font-medium leading-relaxed">
              {loc.acceptedAnswerIntro}
            </p>

            {/* Step-by-step fix blocks */}
            <div className="space-y-3.5">
              {loc.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-slate-50/90 border border-slate-200 space-y-2.5"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-slate-900 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <div className="space-y-2 flex-1 min-w-0">
                      <h2 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                        {step.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{step.detail}</p>
                      {step.formulaOrCode && (
                        <pre className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
                          <code>{step.formulaOrCode}</code>
                        </pre>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Common Pitfalls */}
            <div className="p-5 rounded-xl bg-rose-50/70 border border-rose-200 space-y-2">
              <div className="flex items-center gap-2 text-rose-800 font-bold text-xs uppercase tracking-wider">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                <span>{isVi ? 'Sai lầm cần tránh' : 'Common Mistakes to Avoid'}</span>
              </div>
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-rose-950/85 leading-relaxed">
                {loc.avoidMistakes.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </div>
          </div>

          <UaGlobalDonate locale={locale} compact />
        </div>

        {/* Right Sidebar */}
        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-20">
          {/* Interactive Lab Deep Link */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 text-slate-500 text-[11px] font-semibold uppercase tracking-wider">
              <Terminal className="w-3.5 h-3.5 text-slate-700" />
              <span>{isVi ? 'Thực hành trực tiếp 1:1' : 'Hands-On Interactive Sandbox'}</span>
            </div>
            <h3 className="text-base font-bold text-slate-900 leading-snug">
              {isVi
                ? 'Áp dụng ngay vào Học viện UA & Trình giả lập Ads 1:1'
                : 'Test This Solution Inside Our Live UA Simulators'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isVi
                ? 'Mở bài học chuyên đề hoặc bảng điều khiển giả lập Google Ads, Meta AAA, TikTok Ads, Adjust/AppsFlyer và AppStore Spy hoàn toàn miễn phí.'
                : 'Jump directly into the matching Academy module or practice safely on 1:1 Google Ads, Meta AAA, TikTok, Adjust/AppsFlyer & AppStore Spy tools.'}
            </p>
            <a
              href={labUrl}
              className="w-full py-2.5 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs flex items-center justify-center gap-2 transition"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{isVi ? 'Mở Bài Học / Công Cụ Ngay' : 'Launch Interactive Lesson / Tool'}</span>
            </a>
          </div>

          {/* Related Articles */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {isVi ? 'Câu hỏi & Lỗi UA liên quan' : 'Related UA Questions'}
            </h3>
            <div className="space-y-2.5">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`${kbBasePath}/${rel.slug}`}
                  className="block p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 transition space-y-1.5 group"
                >
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span className="text-emerald-700 font-semibold">{rel.votes} votes</span>
                    <span>{KB_CATEGORIES[rel.category][locale]}</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                    {rel[locale].title}
                  </div>
                  <div className="text-[11px] text-slate-500 flex items-center gap-1 pt-0.5">
                    <span>{isVi ? 'Xem lời giải' : 'View solution'}</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <UaGlobalDonate locale={locale} variant="sidebar" />
        </aside>
      </div>
    </div>
  );
}
