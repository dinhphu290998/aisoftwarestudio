'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { BookOpen, Clock, Search, ArrowRight, Play, Terminal, Sparkles } from 'lucide-react';
import { UA_SEO_GUIDES, UA_GUIDE_CATEGORIES, type UaGuideCategory } from '@/data/uaSeoGuides';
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

  const setLocaleCookie = (nextLocale: UaLocale) => {
    try {
      document.cookie = `ua_locale=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    } catch {
      // ignore
    }
  };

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
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-16 space-y-10 relative z-10">
      {/* Hero Box */}
      <div className="rounded-3xl border border-white/10 bg-[#0b0c10]/90 backdrop-blur-xl p-6 sm:p-9 space-y-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isVi ? 'CẨM NANG UA MARKETING CHUYÊN SÂU' : 'MOBILE UA DEEP-DIVE PLAYBOOKS'}</span>
            </span>
            <Link
              href={kbBase}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 hover:bg-indigo-500/25 text-xs font-semibold transition"
            >
              <Terminal className="w-3 h-3" />
              <span>{isVi ? '28 bài Q&A xử lý lỗi UA →' : '28 Troubleshooting Q&A →'}</span>
            </Link>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-semibold">
            <Link
              href="/ua-marketing-course/guides"
              onClick={() => setLocaleCookie('en')}
              className={`px-3 py-1.5 rounded-lg transition ${
                locale === 'en' ? 'bg-blue-600 text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              English (Global)
            </Link>
            <Link
              href="/ua-marketing-course/vi/guides"
              onClick={() => setLocaleCookie('vi')}
              className={`px-3 py-1.5 rounded-lg transition ${
                locale === 'vi' ? 'bg-blue-600 text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              Tiếng Việt (VN)
            </Link>
          </div>
        </div>

        <div className="space-y-3 max-w-3xl">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            {isVi
              ? 'Thư Viện Cẩm Nang UA Marketing & Tăng Trưởng Mobile App 2026'
              : 'Mobile App User Acquisition Playbooks & Studio Growth Guides 2026'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {isVi
              ? '10 bài hướng dẫn chuyên sâu chuẩn Studio về Google App Campaigns, Meta AAA, TikTok Ads, Adjust vs AppsFlyer, SKAN 4.0, ASO, Ad Mediation và Unit Economics P&L — kèm bảng so sánh, công thức và FAQ thực chiến.'
              : '10 comprehensive studio-grade playbooks covering Google App Campaigns, Meta AAA, TikTok Spark Ads, Adjust vs AppsFlyer, iOS SKAN 4.0, Creative Testing, ASO, Ad Mediation, and Unit Economics P&L.'}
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
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/50 border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`px-3 py-1.5 rounded-lg font-semibold border transition cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-blue-600 text-white border-blue-500'
                  : 'bg-white/[0.03] text-slate-300 border-white/10 hover:text-white'
              }`}
            >
              {isVi ? `Tất cả (${UA_SEO_GUIDES.length})` : `All Guides (${UA_SEO_GUIDES.length})`}
            </button>
            {(Object.keys(UA_GUIDE_CATEGORIES) as UaGuideCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg font-semibold border transition cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white border-blue-500'
                    : 'bg-white/[0.03] text-slate-300 border-white/10 hover:text-white'
                }`}
              >
                {UA_GUIDE_CATEGORIES[cat][locale]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((guide) => {
          const loc = guide[locale];
          return (
            <article
              key={guide.slug}
              className="rounded-3xl border border-white/10 bg-[#0b0c10]/95 hover:border-emerald-500/40 transition p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-xl"
            >
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold">
                    {UA_GUIDE_CATEGORIES[guide.category][locale]}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400 font-mono">
                    <Clock className="w-3.5 h-3.5" />
                    <span>
                      {guide.readingMinutes} {isVi ? 'phút đọc' : 'min read'}
                    </span>
                  </span>
                </div>

                <h2 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
                  <Link href={`${guidesBase}/${guide.slug}`} className="hover:text-emerald-400 transition-colors">
                    {loc.h1}
                  </Link>
                </h2>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                  {loc.metaDescription}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {guide.keywords[locale].slice(0, 3).map((kw) => (
                    <span
                      key={kw}
                      className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-[11px] font-mono text-slate-400"
                    >
                      #{kw}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3 text-xs font-semibold">
                <a
                  href={`${courseBase}?lesson=${guide.relatedLessonId}`}
                  className="text-indigo-300 hover:text-indigo-200 inline-flex items-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{isVi ? `Mở Bài ${guide.relatedLessonId}` : `Open Lesson ${guide.relatedLessonId}`}</span>
                </a>
                <Link
                  href={`${guidesBase}/${guide.slug}`}
                  className="text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1"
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
