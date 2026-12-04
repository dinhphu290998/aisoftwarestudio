'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Search,
  CheckCircle2,
  ThumbsUp,
  Eye,
  BookOpen,
  Play,
  Globe,
  Terminal,
  ArrowRight,
  Tag,
} from 'lucide-react';
import {
  KB_CATEGORIES,
  UA_KB_ARTICLES,
  type KbCategory,
  type KbLevel,
} from '@/data/uaKnowledgeBase';
import type { UaLocale } from '@/data/uaCourseConfig';
import { UaGlobalDonate } from './UaGlobalDonate';

interface UaKbExplorerProps {
  initialLocale: UaLocale;
  detectedRegion: 'VN' | 'GLOBAL';
}

export function UaKbExplorer({ initialLocale, detectedRegion }: UaKbExplorerProps) {
  const [locale, setLocale] = useState<UaLocale>(initialLocale);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<KbCategory | 'all'>('all');
  const [activeLevel, setActiveLevel] = useState<KbLevel | 'all'>('all');

  const isVi = locale === 'vi';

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

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return UA_KB_ARTICLES.filter((art) => {
      if (activeCategory !== 'all' && art.category !== activeCategory) return false;
      if (activeLevel !== 'all' && art.level !== activeLevel) return false;
      if (!q) return true;
      const content = art[locale];
      const haystack = `${content.title} ${content.summary} ${content.questionDetail} ${art.tags.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, activeLevel, locale, query]);

  const tabHrefForArticle = (lessonId?: string, tab?: string) => {
    const params = new URLSearchParams();
    if (lessonId) params.set('lesson', lessonId);
    if (tab && tab !== 'ua-academy') params.set('tab', tab);
    const qs = params.toString();
    return qs ? `/ua-marketing-course?${qs}` : '/ua-marketing-course';
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-16 space-y-10 relative z-10">
      {/* Top Hero & Region Switcher */}
      <div className="rounded-3xl border border-white/10 bg-[#0b0c10]/90 backdrop-blur-xl p-6 sm:p-9 space-y-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-bold">
              <Terminal className="w-3.5 h-3.5" />
              <span>{isVi ? 'UA KNOWLEDGE BASE (KIỂU STACKOVERFLOW)' : 'UA TROUBLESHOOTING & KNOWLEDGE BASE'}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-slate-400 text-[11px] font-medium">
              <Globe className="w-3 h-3 text-emerald-400" />
              <span>
                {detectedRegion === 'VN'
                  ? isVi
                    ? 'Khu vực gợi ý: Việt Nam'
                    : 'Detected Region: Vietnam'
                  : isVi
                  ? 'Khu vực: Toàn cầu'
                  : 'Region: Global'}
              </span>
            </span>
          </div>

          {/* Multilingual Switcher */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-semibold">
            <button
              type="button"
              onClick={() => handleLocaleChange('en')}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                locale === 'en' ? 'bg-blue-600 text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              English (Global)
            </button>
            <button
              type="button"
              onClick={() => handleLocaleChange('vi')}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                locale === 'vi' ? 'bg-blue-600 text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              Tiếng Việt (VN)
            </button>
          </div>
        </div>

        <div className="space-y-3 max-w-3xl">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            {isVi
              ? 'Giải Đáp Chuyên Sâu User Acquisition, Lỗi Chạy Ads & Toán Học ROAS'
              : 'Mobile User Acquisition Solutions, Ad Troubleshooting & SKAN Playbooks'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {isVi
              ? 'Kho tri thức biên soạn sẵn các tình huống thực chiến mà Chuyên viên UA thường xuyên tra cứu nhất: cấp cứu camp 0 cắn tiền, lệch số MMP, cấu hình iOS SKAN 4.0, bắt bệnh Creative Fatigue và hạch toán P&L.'
              : 'Curated, verified StackOverflow-style troubleshooting answers for high-intent UA workflows: fixing 0-spend Google AC campaigns, resolving Adjust/AppsFlyer install discrepancies, SKAN 4.0 Crowd Anonymity, beating Meta AAA Creative Fatigue, and modeling Studio P&L.'}
          </p>
        </div>

        {/* Action Links + Search */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 pt-1">
          <div className="lg:col-span-7 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isVi
                  ? 'Tìm câu hỏi, lỗi hoặc công thức (VD: SKAN 4.0, 0 cắn tiền, IPM, AdMob...)'
                  : 'Search questions, errors, formulas (e.g., SKAN 4.0, 0 spend, IPM, Adjust...)'
              }
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="lg:col-span-5 flex flex-wrap sm:flex-nowrap gap-2.5">
            <a
              href="/ua-marketing-course"
              className="flex-1 px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition shadow-lg shadow-indigo-500/20"
            >
              <Play className="w-4 h-4 shrink-0" />
              <span>{isVi ? 'Mở Học Viện & Giả Lập 1:1' : 'Launch Academy & 1:1 Simulators'}</span>
            </a>
            <Link
              href={`/ua-marketing-course/donate?lang=${locale}`}
              className="px-4 py-3 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/35 text-amber-300 text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition whitespace-nowrap"
            >
              <span>{isVi ? 'Ủng hộ' : 'Donate'}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Filters Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-white text-slate-950 border-white'
                : 'bg-white/[0.03] text-slate-300 border-white/10 hover:border-white/25'
            }`}
          >
            {isVi ? `Tất cả (${UA_KB_ARTICLES.length})` : `All Topics (${UA_KB_ARTICLES.length})`}
          </button>
          {(Object.keys(KB_CATEGORIES) as KbCategory[]).map((catKey) => (
            <button
              key={catKey}
              type="button"
              onClick={() => setActiveCategory(catKey)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                activeCategory === catKey
                  ? 'bg-blue-600 text-white border-blue-500'
                  : 'bg-white/[0.03] text-slate-300 border-white/10 hover:border-white/25'
              }`}
            >
              {KB_CATEGORIES[catKey][locale]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 text-xs">
          {(['all', 'fresher', 'junior', 'advanced'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setActiveLevel(lvl)}
              className={`px-2.5 py-1.5 rounded-lg font-medium border transition cursor-pointer capitalize ${
                activeLevel === lvl
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-white/[0.02] text-slate-400 border-white/10 hover:text-white'
              }`}
            >
              {lvl === 'all' ? (isVi ? 'Mọi cấp độ' : 'All Levels') : lvl}
            </button>
          ))}
        </div>
      </div>

      {/* StackOverflow-Style Thread List */}
      <div className="space-y-4">
        {filteredArticles.length === 0 ? (
          <div className="p-10 rounded-2xl border border-white/10 bg-white/[0.02] text-center text-slate-400 text-sm">
            {isVi
              ? 'Không tìm thấy bài viết phù hợp với từ khóa bạn nhập.'
              : 'No knowledge base articles matched your search filter.'}
          </div>
        ) : (
          filteredArticles.map((art) => {
            const loc = art[locale];
            return (
              <article
                key={art.slug}
                className="rounded-2xl border border-white/10 bg-[#0b0c10]/95 hover:border-blue-500/40 transition p-5 sm:p-6 flex flex-col sm:flex-row gap-5"
              >
                {/* Left Stats Column (StackOverflow Signature) */}
                <div className="flex sm:flex-col items-center sm:items-end justify-start sm:justify-center gap-3 sm:gap-2 sm:w-28 shrink-0 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-200 font-mono font-bold">
                    <ThumbsUp className="w-3.5 h-3.5 text-blue-400" />
                    <span>{art.votes}</span>
                  </div>
                  <div className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-semibold flex items-center gap-1 text-[11px]">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{isVi ? 'Chuẩn SOP' : 'Verified'}</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-400 font-mono text-[11px]">
                    <Eye className="w-3 h-3" />
                    <span>{art.viewsLabel}</span>
                  </div>
                </div>

                {/* Right Question & Preview Body */}
                <div className="flex-1 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-300 border border-blue-500/25 font-semibold">
                      {KB_CATEGORIES[art.category][locale]}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white/[0.06] text-slate-300 uppercase font-mono">
                      {art.level}
                    </span>
                    <span className="text-slate-500 font-mono">{art.updatedAt}</span>
                  </div>

                  <h2 className="text-base sm:text-lg font-bold text-white leading-snug">
                    <Link
                      href={`/ua-marketing-course/kb/${art.slug}?lang=${locale}`}
                      className="hover:text-blue-400 transition-colors"
                    >
                      {loc.title}
                    </Link>
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{loc.summary}</p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {art.tags.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setQuery(t)}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-[11px] font-mono text-slate-300 transition cursor-pointer"
                        >
                          <Tag className="w-2.5 h-2.5 text-slate-400" />
                          <span>{t}</span>
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 text-xs font-semibold">
                      <a
                        href={tabHrefForArticle(art.relatedLessonId, art.relatedTab)}
                        className="text-indigo-300 hover:text-indigo-200 flex items-center gap-1"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{isVi ? 'Thực hành Lab' : 'Open Lab'}</span>
                      </a>
                      <Link
                        href={`/ua-marketing-course/kb/${art.slug}?lang=${locale}`}
                        className="text-blue-400 hover:text-blue-300 flex items-center gap-1"
                      >
                        <span>{isVi ? 'Xem lời giải chi tiết' : 'Read Accepted Answer'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>

      {/* Global Donate Banner */}
      <UaGlobalDonate locale={locale} compact />
    </div>
  );
}
