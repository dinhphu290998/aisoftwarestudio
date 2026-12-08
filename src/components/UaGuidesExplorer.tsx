'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { BookOpen, Clock, Search, ArrowRight, Play, Terminal } from 'lucide-react';
import { UA_SEO_GUIDES, UA_GUIDE_CATEGORIES, type UaGuideCategory } from '@/data/uaSeoGuides';
import { UA_KB_ARTICLES } from '@/data/uaKnowledgeBase';
import type { UaLocale } from '@/data/uaCourseConfig';
import { UaGlobalDonate } from './UaGlobalDonate';

interface UaGuidesExplorerProps {
  locale: UaLocale;
}

export function UaGuidesExplorer({ locale }: UaGuidesExplorerProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<UaGuideCategory | 'all'>('all');

  const isVi = locale === 'vi';
  const guidesBase = isVi ? '/ua-marketing-course/vi/guides' : '/ua-marketing-course/guides';
  const kbBase = isVi ? '/ua-marketing-course/vi/kb' : '/ua-marketing-course/kb';
  const courseBase = isVi ? '/ua-marketing-course/vi' : '/ua-marketing-course';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return UA_SEO_GUIDES.filter((g) => {
      if (activeCategory !== 'all' && g.category !== activeCategory) return false;
      if (!q) return true;
      const loc = g[locale];
      const hay = `${loc.h1} ${loc.metaDescription} ${g.keywords[locale].join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [activeCategory, locale, query]);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Clean White Hero Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-semibold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5 text-slate-600" />
              <span>{isVi ? 'Tài liệu UA chuyên sâu' : 'Mobile UA Playbooks'}</span>
            </span>
            <Link
              href={kbBase}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 text-xs font-medium transition"
            >
              <Terminal className="w-3 h-3" />
              <span>{isVi ? `${UA_KB_ARTICLES.length} bài Hỏi đáp & Xử lý lỗi →` : `${UA_KB_ARTICLES.length} Troubleshooting Q&A →`}</span>
            </Link>
          </div>
        </div>

        <div className="space-y-2.5 max-w-3xl">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {isVi
              ? 'Thư Viện Tài Liệu UA Marketing & Tăng Trưởng Mobile App 2026'
              : 'Mobile App User Acquisition Playbooks & Studio Growth Guides 2026'}
          </h1>
          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
            {isVi
              ? `${UA_SEO_GUIDES.length} bài hướng dẫn chuyên sâu chuẩn Studio về Google App Campaigns, Meta AAA, TikTok Ads, SDK Networks, Web2App, ATT/SKAN 4.0, ASO, Paywall, BigQuery Cohort LTV và P&L — kèm bảng so sánh, công thức và FAQ thực chiến.`
              : `${UA_SEO_GUIDES.length} comprehensive studio-grade playbooks covering Google App Campaigns, Meta AAA, TikTok Spark Ads, SDK Networks, Web2App, ATT/SKAN 4.0, Creative & ASO, Paywalls, BigQuery LTV, and Studio P&L.`}
          </p>
        </div>

        {/* Search & Category Pills */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isVi
                  ? 'Tìm theo chủ đề: SKAN 4.0, tROAS, Adjust, AppsFlyer, ASO, AdMob, P&L...'
                  : 'Search playbooks: SKAN 4.0, tROAS, Adjust, AppsFlyer, ASO, AdMob, P&L...'
              }
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-slate-900 transition"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`px-3 py-1.5 rounded-lg font-semibold border transition cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {isVi ? `Tất cả (${UA_SEO_GUIDES.length})` : `All Guides (${UA_SEO_GUIDES.length})`}
            </button>
            {(Object.keys(UA_GUIDE_CATEGORIES) as UaGuideCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg font-medium border transition cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-slate-900 text-white border-slate-900 font-semibold'
                    : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {UA_GUIDE_CATEGORIES[cat][locale]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((guide) => {
          const loc = guide[locale];
          return (
            <article
              key={guide.slug}
              className="rounded-2xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-md transition p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-slate-700 font-semibold">
                    {UA_GUIDE_CATEGORIES[guide.category][locale]}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500 font-mono text-[11px]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>
                      {guide.readingMinutes} {isVi ? 'phút đọc' : 'min read'}
                    </span>
                  </span>
                </div>

                <h2 className="text-lg font-bold text-slate-900 leading-snug">
                  <Link href={`${guidesBase}/${guide.slug}`} className="hover:text-blue-600 transition-colors">
                    {loc.h1}
                  </Link>
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {loc.metaDescription}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {guide.keywords[locale].slice(0, 3).map((kw) => (
                    <span
                      key={kw}
                      className="px-2 py-0.5 rounded bg-slate-50 border border-slate-200 text-[11px] font-mono text-slate-500"
                    >
                      #{kw}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3 text-xs font-semibold">
                <a
                  href={`${courseBase}?lesson=${guide.relatedLessonId}`}
                  className="text-slate-600 hover:text-slate-900 inline-flex items-center gap-1.5 transition"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{isVi ? `Mở Bài ${guide.relatedLessonId}` : `Open Lesson ${guide.relatedLessonId}`}</span>
                </a>
                <Link
                  href={`${guidesBase}/${guide.slug}`}
                  className="text-slate-900 hover:text-blue-600 inline-flex items-center gap-1 transition"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{isVi ? 'Đọc bài đầy đủ' : 'Read Full Playbook'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <UaGlobalDonate locale={locale} compact />
    </div>
  );
}
