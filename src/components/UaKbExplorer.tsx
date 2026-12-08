'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Search,
  CheckCircle2,
  ThumbsUp,
  Eye,
  BookOpen,
  Play,
  Terminal,
  ArrowRight,
  Tag,
  Users,
} from 'lucide-react';
import {
  KB_CATEGORIES,
  UA_KB_ARTICLES,
  type KbCategory,
  type KbLevel,
} from '@/data/uaKnowledgeBase';
import { UA_SEO_GUIDES } from '@/data/uaSeoGuides';
import type { UaLocale } from '@/data/uaCourseConfig';
import { UaGlobalDonate } from './UaGlobalDonate';
import { UaCommunityForum } from './UaCommunityForum';

interface UaKbExplorerProps {
  initialLocale: UaLocale;
  detectedRegion?: 'VN' | 'GLOBAL';
}

export function UaKbExplorer({ initialLocale }: UaKbExplorerProps) {
  const locale = initialLocale;
  const [activeMode, setActiveMode] = useState<'community' | 'sop'>('community');
  const [initialQuestionId, setInitialQuestionId] = useState<string | null>(null);

  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<KbCategory | 'all'>('all');
  const [activeLevel, setActiveLevel] = useState<KbLevel | 'all'>('all');

  const isVi = locale === 'vi';
  const kbBasePath = isVi ? '/ua-marketing-course/vi/kb' : '/ua-marketing-course/kb';
  const guidesBasePath = isVi ? '/ua-marketing-course/vi/guides' : '/ua-marketing-course/guides';
  const courseBasePath = isVi ? '/ua-marketing-course/vi' : '/ua-marketing-course';

  // Read URL params (?tab=community|sop & ?q=<questionId>) cleanly on client
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab');
    const qId = params.get('q');
    if (qId) {
      setActiveMode('community');
      setInitialQuestionId(qId);
    } else if (tab === 'sop') {
      setActiveMode('sop');
    } else if (tab === 'community') {
      setActiveMode('community');
    }
  }, []);

  const syncUrlParams = (mode: 'community' | 'sop', qId?: string | null) => {
    if (typeof window === 'undefined') return;
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('tab', mode);
      if (qId) {
        url.searchParams.set('q', qId);
      } else {
        url.searchParams.delete('q');
      }
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore
    }
  };

  const handleModeSwitch = (mode: 'community' | 'sop') => {
    setActiveMode(mode);
    if (mode === 'sop') {
      setInitialQuestionId(null);
      syncUrlParams('sop', null);
    } else {
      syncUrlParams('community', initialQuestionId);
    }
  };

  const handleSelectQuestionId = (id: string | null) => {
    setInitialQuestionId(id);
    syncUrlParams('community', id);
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
    return qs ? `${courseBasePath}?${qs}` : courseBasePath;
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      {/* Top Hero Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-semibold uppercase tracking-wider">
              <Terminal className="w-3.5 h-3.5 text-slate-600" />
              <span>{isVi ? 'Cộng đồng & Xử lý lỗi UA' : 'UA Community & Troubleshooting'}</span>
            </span>
            <Link
              href={guidesBasePath}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 text-xs font-medium transition"
            >
              <BookOpen className="w-3 h-3" />
              <span>{isVi ? `Xem ${UA_SEO_GUIDES.length} Tài liệu UA chuyên sâu →` : `Read ${UA_SEO_GUIDES.length} UA Playbooks →`}</span>
            </Link>
          </div>

          <a
            href={courseBasePath}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{isVi ? 'Mở Khóa học & Giả lập 1:1' : 'Open Academy & Labs'}</span>
          </a>
        </div>

        <div className="space-y-2 max-w-3xl">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {isVi
              ? 'Cộng Đồng Hỏi Đáp UA Marketing & Kho Xử Lý Lỗi Thực Chiến'
              : 'Mobile UA Community Q&A & Verified Troubleshooting Knowledge Base'}
          </h1>
          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
            {isVi
              ? 'Đặt câu hỏi thực tế, trao đổi cùng cộng đồng Chuyên viên UA theo mô hình Stack Overflow (Upvote, Chấp nhận giải pháp, Tích điểm uy tín) hoặc tra cứu ngay thư viện quy trình SOP chuẩn Studio.'
              : 'Ask real UA questions, share answers, vote and accept verified solutions in our StackOverflow-style UA community—or browse curated studio troubleshooting SOPs.'}
          </p>
        </div>

        {/* 2-Tab Mode Switcher: Live Community Q&A vs Verified Studio SOP Library */}
        <div className="pt-1 flex flex-wrap items-center gap-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => handleModeSwitch('community')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 border transition cursor-pointer ${
              activeMode === 'community'
                ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>{isVi ? 'Cộng đồng Hỏi Đáp (Người thật)' : 'Community Q&A (Live)'}</span>
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                activeMode === 'community' ? 'bg-emerald-400' : 'bg-emerald-500'
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => handleModeSwitch('sop')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 border transition cursor-pointer ${
              activeMode === 'sop'
                ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {isVi
                ? `Thư viện SOP chuẩn Studio (${UA_KB_ARTICLES.length})`
                : `Verified Studio SOPs (${UA_KB_ARTICLES.length})`}
            </span>
          </button>
        </div>
      </div>

      {/* TAB 1: LIVE REAL-USER STACKOVERFLOW COMMUNITY */}
      {activeMode === 'community' ? (
        <UaCommunityForum
          locale={locale}
          initialQuestionId={initialQuestionId}
          onSelectQuestionId={handleSelectQuestionId}
        />
      ) : (
        /* TAB 2: CURATED STUDIO SOP KNOWLEDGE BASE (67 ARTICLES) */
        <div className="space-y-5">
          {/* Search + Filters */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4 shadow-sm">
            <div className="relative">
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
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-slate-900 transition"
              />
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    activeCategory === 'all'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {isVi ? `Tất cả (${UA_KB_ARTICLES.length})` : `All Topics (${UA_KB_ARTICLES.length})`}
                </button>
                {(Object.keys(KB_CATEGORIES) as KbCategory[]).map((catKey) => (
                  <button
                    key={catKey}
                    type="button"
                    onClick={() => setActiveCategory(catKey)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                      activeCategory === catKey
                        ? 'bg-slate-900 text-white border-slate-900 font-semibold'
                        : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {KB_CATEGORIES[catKey][locale]}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5 text-xs shrink-0">
                {(['all', 'fresher', 'junior', 'advanced'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setActiveLevel(lvl)}
                    className={`px-2.5 py-1.5 rounded-lg font-medium border transition cursor-pointer capitalize ${
                      activeLevel === lvl
                        ? 'bg-slate-900 text-white border-slate-900 font-semibold'
                        : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {lvl === 'all' ? (isVi ? 'Mọi cấp độ' : 'All Levels') : lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Curated SOP List */}
          <div className="space-y-3.5">
            {filteredArticles.length === 0 ? (
              <div className="p-8 rounded-2xl border border-slate-200 bg-white text-center text-slate-500 text-sm">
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
                    className="rounded-2xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm transition p-5 sm:p-6 flex flex-col sm:flex-row gap-5"
                  >
                    {/* Left Stats Column */}
                    <div className="flex sm:flex-col items-center sm:items-end justify-start sm:justify-center gap-3 sm:gap-2 sm:w-28 shrink-0 text-xs">
                      <div className="flex items-center gap-1.5 text-slate-800 font-mono font-bold">
                        <ThumbsUp className="w-3.5 h-3.5 text-slate-500" />
                        <span>{art.votes}</span>
                      </div>
                      <div className="px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold flex items-center gap-1 text-[11px]">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{isVi ? 'Chuẩn SOP' : 'Verified'}</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-400 font-mono text-[11px]">
                        <Eye className="w-3 h-3" />
                        <span>{art.viewsLabel}</span>
                      </div>
                    </div>

                    {/* Right Question & Preview Body */}
                    <div className="flex-1 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 font-semibold">
                          {KB_CATEGORIES[art.category][locale]}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-50 text-slate-500 border border-slate-200 uppercase font-mono">
                          {art.level}
                        </span>
                        <span className="text-slate-400 font-mono">{art.updatedAt}</span>
                      </div>

                      <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                        <Link
                          href={`${kbBasePath}/${art.slug}`}
                          className="hover:text-blue-600 transition-colors"
                        >
                          {loc.title}
                        </Link>
                      </h2>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{loc.summary}</p>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="flex flex-wrap gap-1.5">
                          {art.tags.map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() => setQuery(t)}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[11px] font-mono text-slate-500 hover:text-slate-800 transition cursor-pointer"
                            >
                              <Tag className="w-2.5 h-2.5 text-slate-400" />
                              <span>{t}</span>
                            </button>
                          ))}
                        </div>

                        <div className="flex items-center gap-3 text-xs font-semibold">
                          <a
                            href={tabHrefForArticle(art.relatedLessonId, art.relatedTab)}
                            className="text-slate-600 hover:text-slate-900 flex items-center gap-1 transition"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>{isVi ? 'Thực hành Lab' : 'Open Lab'}</span>
                          </a>
                          <Link
                            href={`${kbBasePath}/${art.slug}`}
                            className="text-slate-900 hover:text-blue-600 flex items-center gap-1 transition"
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
        </div>
      )}

      <UaGlobalDonate locale={locale} compact />
    </div>
  );
}
