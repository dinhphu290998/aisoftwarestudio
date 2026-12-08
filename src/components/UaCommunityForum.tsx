'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Code2,
  Eye,
  MessageSquare,
  Plus,
  RefreshCw,
  Search,
  Send,
  Share2,
  Tag,
  TrendingUp,
  User,
  X,
} from 'lucide-react';
import { KB_CATEGORIES, type KbCategory } from '@/data/uaKnowledgeBase';
import type { UaLocale } from '@/data/uaCourseConfig';

interface CommunityAuthor {
  name: string;
  role: string;
  reputation?: number;
}

interface CommunityComment {
  id: string;
  author: CommunityAuthor;
  body: string;
  createdAt: string;
}

interface CommunityAnswer {
  id: string;
  body: string;
  author: CommunityAuthor;
  votes: number;
  userVote: number;
  isAccepted: boolean;
  createdAt: string;
  comments: CommunityComment[];
}

interface CommunityQuestionSummary {
  id: string;
  locale: string;
  title: string;
  excerpt: string;
  category: KbCategory;
  tags: string[];
  context?: {
    platform?: string;
    channel?: string;
    dailyBudget?: string;
  };
  author: CommunityAuthor;
  votes: number;
  userVote: number;
  views: number;
  answerCount: number;
  hasAcceptedAnswer: boolean;
  acceptedAnswerId: string | null;
  createdAt: string;
  updatedAt: string;
}

interface CommunityQuestionDetail extends Omit<CommunityQuestionSummary, 'excerpt' | 'answerCount' | 'hasAcceptedAnswer'> {
  body: string;
  comments: CommunityComment[];
  answers: CommunityAnswer[];
}

interface CommunityStats {
  totalQuestions: number;
  totalAnswers: number;
  solvedCount: number;
  unansweredCount: number;
}

interface ContributorEntry {
  name: string;
  role: string;
  reputation: number;
  questions: number;
  answers: number;
  accepted: number;
}

interface UaCommunityForumProps {
  locale: UaLocale;
  initialQuestionId?: string | null;
  onSelectQuestionId?: (id: string | null) => void;
}

const ROLE_OPTIONS = [
  'Fresher UA',
  'Junior UA',
  'Senior UA',
  'UA Lead',
  'Founder / Indie',
  'Creative / ASO',
  'Developer',
];

const QUICK_TAGS = [
  'google-ads',
  'meta-aaa',
  'tiktok-ads',
  'skan-4',
  'troas',
  'admob',
  'applovin-max',
  'adjust',
  'appsflyer',
  'aso',
  'paywall',
  'web2app',
];

function getOrCreateVoterId(): string {
  if (typeof window === 'undefined') return '';
  try {
    let id = localStorage.getItem('ua_community_voter_id');
    if (!id) {
      id = `v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem('ua_community_voter_id', id);
    }
    return id;
  } catch {
    return '';
  }
}

function loadProfile(): { name: string; role: string } {
  if (typeof window === 'undefined') return { name: '', role: 'Junior UA' };
  try {
    const raw = localStorage.getItem('ua_community_profile');
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        name: String(parsed.name || ''),
        role: ROLE_OPTIONS.includes(parsed.role) ? parsed.role : 'Junior UA',
      };
    }
  } catch {
    // ignore
  }
  return { name: '', role: 'Junior UA' };
}

function saveProfile(name: string, role: string) {
  try {
    localStorage.setItem('ua_community_profile', JSON.stringify({ name: name.trim(), role }));
  } catch {
    // ignore
  }
}

function getAuthorTokens(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem('ua_community_author_tokens');
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveAuthorToken(questionId: string, token: string) {
  try {
    const map = getAuthorTokens();
    map[questionId] = token;
    localStorage.setItem('ua_community_author_tokens', JSON.stringify(map));
  } catch {
    // ignore
  }
}

function formatTimeAgo(iso: string, isVi: boolean): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 60) return isVi ? 'vừa xong' : 'just now';
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return isVi ? `${mins} phút trước` : `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return isVi ? `${hrs} giờ trước` : `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return isVi ? `${days} ngày trước` : `${days}d ago`;
  return new Date(iso).toLocaleDateString(isVi ? 'vi-VN' : 'en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function getInitials(name: string): string {
  const parts = String(name || 'UA').trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  return String(name || 'UA').slice(0, 2).toUpperCase();
}

/**
 * Clean formatted text renderer supporting fenced ``` code/formula blocks and line breaks
 */
function FormattedBody({ text }: { text: string }) {
  const blocks = text.split(/(```[\s\S]*?```)/g);
  return (
    <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
      {blocks.map((block, idx) => {
        if (block.startsWith('```') && block.endsWith('```')) {
          const inner = block.replace(/^```[a-zA-Z0-9_-]*\n?/, '').replace(/\n?```$/, '');
          return (
            <pre
              key={idx}
              className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed"
            >
              <code>{inner}</code>
            </pre>
          );
        }
        const paragraphs = block.split(/\n{2,}/).filter((p) => p.trim().length > 0);
        return (
          <React.Fragment key={idx}>
            {paragraphs.map((p, pIdx) => (
              <p key={pIdx} className="whitespace-pre-line">
                {p.trim()}
              </p>
            ))}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export function UaCommunityForum({
  locale,
  initialQuestionId = null,
  onSelectQuestionId,
}: UaCommunityForumProps) {
  const isVi = locale === 'vi';

  const [voterId, setVoterId] = useState('');
  const [profileName, setProfileName] = useState('');
  const [profileRole, setProfileRole] = useState('Junior UA');
  const [authorTokens, setAuthorTokens] = useState<Record<string, string>>({});

  // List state
  const [questions, setQuestions] = useState<CommunityQuestionSummary[]>([]);
  const [stats, setStats] = useState<CommunityStats>({
    totalQuestions: 0,
    totalAnswers: 0,
    solvedCount: 0,
    unansweredCount: 0,
  });
  const [popularTags, setPopularTags] = useState<Array<{ name: string; count: number }>>([]);
  const [topContributors, setTopContributors] = useState<ContributorEntry[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState<string | null>(null);

  // Filters
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<KbCategory | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unanswered' | 'solved'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'votes' | 'active'>('newest');
  const [activeTag, setActiveTag] = useState('');

  // Active thread state
  const [selectedId, setSelectedId] = useState<string | null>(initialQuestionId);
  const [thread, setThread] = useState<CommunityQuestionDetail | null>(null);
  const [loadingThread, setLoadingThread] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  // Ask Question modal state
  const [askOpen, setAskOpen] = useState(false);
  const [askTitle, setAskTitle] = useState('');
  const [askCategory, setAskCategory] = useState<KbCategory>('google-ads');
  const [askPlatform, setAskPlatform] = useState('Android');
  const [askChannel, setAskChannel] = useState('');
  const [askBudget, setAskBudget] = useState('');
  const [askBody, setAskBody] = useState('');
  const [askTags, setAskTags] = useState('');
  const [askSubmitting, setAskSubmitting] = useState(false);
  const [askError, setAskError] = useState<string | null>(null);

  // Answer & Comment composer state
  const [answerBody, setAnswerBody] = useState('');
  const [answerSubmitting, setAnswerSubmitting] = useState(false);
  const [answerError, setAnswerError] = useState<string | null>(null);

  const [commentTarget, setCommentTarget] = useState<string | null>(null); // 'question' or answerId
  const [commentBody, setCommentBody] = useState('');
  const [commentSubmitting, setCommentSubmitting] = useState(false);

  useEffect(() => {
    setVoterId(getOrCreateVoterId());
    const prof = loadProfile();
    setProfileName(prof.name);
    setProfileRole(prof.role);
    setAuthorTokens(getAuthorTokens());
  }, []);

  const fetchQuestions = useCallback(async () => {
    setLoadingList(true);
    setListError(null);
    try {
      const params = new URLSearchParams();
      if (category !== 'all') params.set('category', category);
      if (statusFilter !== 'all') params.set('status', statusFilter);
      params.set('sort', sortBy);
      if (search.trim()) params.set('search', search.trim());
      if (activeTag) params.set('tag', activeTag);
      if (voterId) params.set('voterId', voterId);

      const res = await fetch(`/api/ua-community/questions?${params.toString()}`, {
        cache: 'no-store',
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to load community feed');
      }
      setQuestions(data.questions || []);
      if (data.stats) setStats(data.stats);
      if (data.popularTags) setPopularTags(data.popularTags);
      if (data.topContributors) setTopContributors(data.topContributors);
    } catch (err: unknown) {
      setListError(err instanceof Error ? err.message : 'Unable to connect to community server');
    } finally {
      setLoadingList(false);
    }
  }, [activeTag, category, search, sortBy, statusFilter, voterId]);

  useEffect(() => {
    const t = setTimeout(() => {
      fetchQuestions();
    }, 180);
    return () => clearTimeout(t);
  }, [fetchQuestions]);

  const openThread = useCallback(
    async (id: string, incView = true) => {
      setSelectedId(id);
      onSelectQuestionId?.(id);
      setLoadingThread(true);
      setAnswerError(null);
      setCommentTarget(null);
      try {
        const params = new URLSearchParams();
        if (voterId) params.set('voterId', voterId);
        if (!incView) params.set('incView', '0');
        const res = await fetch(`/api/ua-community/questions/${encodeURIComponent(id)}?${params.toString()}`, {
          cache: 'no-store',
        });
        const data = await res.json();
        if (res.ok && data.success && data.question) {
          setThread(data.question);
        }
      } catch {
        // ignore
      } finally {
        setLoadingThread(false);
      }
    },
    [onSelectQuestionId, voterId]
  );

  useEffect(() => {
    if (initialQuestionId) {
      openThread(initialQuestionId, true);
    }
  }, [initialQuestionId, openThread]);

  const closeThread = () => {
    setSelectedId(null);
    setThread(null);
    onSelectQuestionId?.(null);
    fetchQuestions();
  };

  const handleVoteQuestion = async (id: string, direction: 1 | -1) => {
    const vid = voterId || getOrCreateVoterId();
    try {
      const res = await fetch(`/api/ua-community/questions/${encodeURIComponent(id)}/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ direction, voterId: vid }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setQuestions((prev) =>
          prev.map((q) => (q.id === id ? { ...q, votes: data.votes, userVote: data.userVote } : q))
        );
        if (thread && thread.id === id) {
          setThread({ ...thread, votes: data.votes, userVote: data.userVote });
        }
      }
    } catch {
      // ignore
    }
  };

  const handleVoteAnswer = async (questionId: string, answerId: string, direction: 1 | -1) => {
    const vid = voterId || getOrCreateVoterId();
    try {
      const res = await fetch(
        `/api/ua-community/questions/${encodeURIComponent(questionId)}/answers/${encodeURIComponent(answerId)}/vote`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ direction, voterId: vid }),
        }
      );
      const data = await res.json();
      if (res.ok && data.success && thread && thread.id === questionId) {
        setThread({
          ...thread,
          answers: thread.answers.map((a) =>
            a.id === answerId ? { ...a, votes: data.votes, userVote: data.userVote } : a
          ),
        });
      }
    } catch {
      // ignore
    }
  };

  const handleAcceptAnswer = async (questionId: string, answerId: string) => {
    const token = authorTokens[questionId];
    if (!token) return;
    try {
      const res = await fetch(`/api/ua-community/questions/${encodeURIComponent(questionId)}/accept`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answerId, authorToken: token, voterId }),
      });
      const data = await res.json();
      if (res.ok && data.success && data.question) {
        setThread(data.question);
      }
    } catch {
      // ignore
    }
  };

  const handleCreateQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setAskError(null);
    const cleanName = profileName.trim();
    if (!cleanName) {
      setAskError(isVi ? 'Vui lòng nhập tên hiển thị của bạn.' : 'Please enter your display name.');
      return;
    }
    if (askTitle.trim().length < 12) {
      setAskError(isVi ? 'Tiêu đề câu hỏi cần ít nhất 12 ký tự.' : 'Question title must be at least 12 characters.');
      return;
    }
    if (askBody.trim().length < 20) {
      setAskError(isVi ? 'Vui lòng mô tả chi tiết tình huống ít nhất 20 ký tự.' : 'Please describe your issue in at least 20 characters.');
      return;
    }

    setAskSubmitting(true);
    saveProfile(cleanName, profileRole);
    try {
      const res = await fetch('/api/ua-community/questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: askTitle.trim(),
          body: askBody.trim(),
          category: askCategory,
          locale,
          tags: askTags,
          platform: askPlatform,
          channel: askChannel.trim(),
          dailyBudget: askBudget.trim(),
          authorName: cleanName,
          authorRole: profileRole,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Could not post question');
      }
      if (data.authorToken && data.question?.id) {
        saveAuthorToken(data.question.id, data.authorToken);
        setAuthorTokens(getAuthorTokens());
      }
      setAskOpen(false);
      setAskTitle('');
      setAskBody('');
      setAskTags('');
      setAskChannel('');
      setAskBudget('');
      if (data.question) {
        setSelectedId(data.question.id);
        setThread(data.question);
        onSelectQuestionId?.(data.question.id);
      }
      fetchQuestions();
    } catch (err: unknown) {
      setAskError(err instanceof Error ? err.message : 'Failed to post question');
    } finally {
      setAskSubmitting(false);
    }
  };

  const handleSubmitAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!thread) return;
    setAnswerError(null);
    const cleanName = profileName.trim();
    if (!cleanName) {
      setAnswerError(isVi ? 'Vui lòng nhập tên hiển thị của bạn trước khi trả lời.' : 'Please enter your display name.');
      return;
    }
    if (answerBody.trim().length < 15) {
      setAnswerError(isVi ? 'Câu trả lời cần ít nhất 15 ký tự.' : 'Answer must be at least 15 characters.');
      return;
    }

    setAnswerSubmitting(true);
    saveProfile(cleanName, profileRole);
    try {
      const res = await fetch(`/api/ua-community/questions/${encodeURIComponent(thread.id)}/answers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          body: answerBody.trim(),
          authorName: cleanName,
          authorRole: profileRole,
          voterId,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Could not post answer');
      }
      setAnswerBody('');
      if (data.question) setThread(data.question);
    } catch (err: unknown) {
      setAnswerError(err instanceof Error ? err.message : 'Failed to post answer');
    } finally {
      setAnswerSubmitting(false);
    }
  };

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!thread || !commentTarget || commentBody.trim().length < 3) return;
    const cleanName = profileName.trim() || 'UA Member';
    saveProfile(cleanName, profileRole);
    setCommentSubmitting(true);
    try {
      const endpoint =
        commentTarget === 'question'
          ? `/api/ua-community/questions/${encodeURIComponent(thread.id)}/comments`
          : `/api/ua-community/questions/${encodeURIComponent(thread.id)}/answers/${encodeURIComponent(commentTarget)}/comments`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          body: commentBody.trim(),
          authorName: cleanName,
          authorRole: profileRole,
          voterId,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success && data.question) {
        setThread(data.question);
        setCommentBody('');
        setCommentTarget(null);
      }
    } catch {
      // ignore
    } finally {
      setCommentSubmitting(false);
    }
  };

  const handleShareThread = async () => {
    if (!thread || typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('tab', 'community');
    url.searchParams.set('q', thread.id);
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    } catch {
      // ignore
    }
  };

  const insertCodeTemplate = (setter: React.Dispatch<React.SetStateAction<string>>) => {
    setter((prev) => `${prev}${prev.endsWith('\n') || !prev ? '' : '\n'}\n\`\`\`text\nCPI = $1.20 | CTR = 1.8% | CVR = 24% | D1 ROAS = 32%\n\`\`\`\n`);
  };

  const toggleQuickTag = (tag: string) => {
    const current = askTags
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);
    if (current.includes(tag)) {
      setAskTags(current.filter((t) => t !== tag).join(', '));
    } else if (current.length < 5) {
      setAskTags([...current, tag].join(', '));
    }
  };

  // ==================== THREAD DETAIL VIEW ====================
  if (selectedId) {
    const canAccept = Boolean(thread && authorTokens[thread.id]);

    return (
      <div className="space-y-6">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={closeThread}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-50 text-xs font-semibold transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isVi ? 'Quay lại danh sách Cộng đồng' : 'Back to Community Questions'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShareThread}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 text-xs font-semibold transition cursor-pointer"
            >
              {copiedShare ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedShare ? (isVi ? 'Đã chép link' : 'Link Copied') : (isVi ? 'Chia sẻ câu hỏi' : 'Share Link')}</span>
            </button>
            <button
              type="button"
              onClick={() => setAskOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isVi ? 'Đặt câu hỏi mới' : 'Ask Question'}</span>
            </button>
          </div>
        </div>

        {loadingThread || !thread ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            {isVi ? 'Đang tải cuộc thảo luận...' : 'Loading discussion...'}
          </div>
        ) : (
          <div className="space-y-6">
            {/* Main Question Card */}
            <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm space-y-5">
              {/* Meta header */}
              <div className="space-y-2.5 border-b border-slate-100 pb-4">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-slate-700 font-semibold">
                    {KB_CATEGORIES[thread.category]?.[locale] || thread.category}
                  </span>
                  {thread.acceptedAnswerId && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{isVi ? 'Đã có giải pháp' : 'Solved'}</span>
                    </span>
                  )}
                  <span className="text-slate-400 font-mono ml-auto flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {formatTimeAgo(thread.createdAt, isVi)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" />
                      {thread.views} {isVi ? 'lượt xem' : 'views'}
                    </span>
                  </span>
                </div>

                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                  {thread.title}
                </h1>

                {(thread.context?.platform || thread.context?.channel || thread.context?.dailyBudget) && (
                  <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-mono">
                    {thread.context.platform && (
                      <span className="px-2 py-0.5 rounded bg-slate-50 border border-slate-200 text-slate-600">
                        OS: {thread.context.platform}
                      </span>
                    )}
                    {thread.context.channel && (
                      <span className="px-2 py-0.5 rounded bg-slate-50 border border-slate-200 text-slate-600">
                        Channel: {thread.context.channel}
                      </span>
                    )}
                    {thread.context.dailyBudget && (
                      <span className="px-2 py-0.5 rounded bg-slate-50 border border-slate-200 text-slate-600">
                        Budget: {thread.context.dailyBudget}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* StackOverflow Vote Column + Body */}
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="flex flex-col items-center gap-1 shrink-0 pt-0.5">
                  <button
                    type="button"
                    onClick={() => handleVoteQuestion(thread.id, 1)}
                    aria-label="Upvote question"
                    className={`p-1.5 rounded-lg border transition cursor-pointer ${
                      thread.userVote === 1
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-500 border-slate-200 hover:border-slate-400 hover:text-slate-900'
                    }`}
                  >
                    <ChevronUp className="w-5 h-5" />
                  </button>
                  <span className="text-base font-bold font-mono text-slate-900 py-0.5">
                    {thread.votes}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleVoteQuestion(thread.id, -1)}
                    aria-label="Downvote question"
                    className={`p-1.5 rounded-lg border transition cursor-pointer ${
                      thread.userVote === -1
                        ? 'bg-rose-600 text-white border-rose-600'
                        : 'bg-white text-slate-500 border-slate-200 hover:border-slate-400 hover:text-slate-900'
                    }`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex-1 min-w-0 space-y-5">
                  <FormattedBody text={thread.body} />

                  {/* Tags & Author signature */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-100">
                    <div className="flex flex-wrap gap-1.5">
                      {thread.tags.map((t) => (
                        <span
                          key={t}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-50 border border-slate-200 text-[11px] font-mono text-slate-600"
                        >
                          <Tag className="w-2.5 h-2.5 text-slate-400" />
                          <span>{t}</span>
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                      <div className="w-7 h-7 rounded-lg bg-slate-900 text-white font-bold text-[11px] flex items-center justify-center shrink-0">
                        {getInitials(thread.author.name)}
                      </div>
                      <div className="leading-tight">
                        <div className="font-bold text-slate-900">{thread.author.name}</div>
                        <div className="text-[11px] text-slate-500">
                          {thread.author.role} · <span className="font-mono font-semibold text-slate-700">{thread.author.reputation || 1} rep</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Question Comments */}
                  <div className="pt-2 space-y-2">
                    {thread.comments.length > 0 && (
                      <div className="border-t border-slate-100 divide-y divide-slate-100">
                        {thread.comments.map((c) => (
                          <div key={c.id} className="py-2 text-xs text-slate-600 flex flex-wrap gap-1.5 leading-relaxed">
                            <span>{c.body}</span>
                            <span className="text-slate-400">—</span>
                            <span className="font-semibold text-slate-800">{c.author.name}</span>
                            <span className="text-slate-400 font-mono text-[11px]">{formatTimeAgo(c.createdAt, isVi)}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {commentTarget === 'question' ? (
                      <form onSubmit={handleSubmitComment} className="flex flex-col sm:flex-row gap-2 pt-1">
                        <input
                          type="text"
                          value={commentBody}
                          onChange={(e) => setCommentBody(e.target.value)}
                          placeholder={isVi ? 'Nhập bình luận bổ sung hoặc hỏi thêm thông tin...' : 'Add a clarifying comment...'}
                          className="flex-1 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-slate-900"
                        />
                        <div className="flex items-center gap-1.5">
                          <button
                            type="submit"
                            disabled={commentSubmitting || commentBody.trim().length < 3}
                            className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
                          >
                            {isVi ? 'Gửi' : 'Post'}
                          </button>
                          <button
                            type="button"
                            onClick={() => { setCommentTarget(null); setCommentBody(''); }}
                            className="px-2.5 py-1.5 rounded-lg text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                          >
                            {isVi ? 'Hủy' : 'Cancel'}
                          </button>
                        </div>
                      </form>
                    ) : (
                      <button
                        type="button"
                        onClick={() => { setCommentTarget('question'); setCommentBody(''); }}
                        className="text-xs text-slate-500 hover:text-slate-900 font-medium cursor-pointer"
                      >
                        + {isVi ? 'Thêm bình luận' : 'Add a comment'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>

            {/* Answers Header */}
            <div className="flex items-center justify-between">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                {thread.answers.length} {isVi ? 'Câu trả lời từ cộng đồng' : thread.answers.length === 1 ? 'Community Answer' : 'Community Answers'}
              </h2>
              <span className="text-xs text-slate-500">
                {isVi ? 'Xếp theo: Giải pháp được chọn → Bình chọn cao nhất' : 'Sorted by: Accepted → Highest Votes'}
              </span>
            </div>

            {/* Answers List */}
            {thread.answers.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-7 text-center text-sm text-slate-500">
                {isVi
                  ? 'Chưa có câu trả lời nào. Hãy là người đầu tiên chia sẻ kinh nghiệm thực chiến bên dưới!'
                  : 'No answers yet. Be the first UA practitioner to help solve this below!'}
              </div>
            ) : (
              <div className="space-y-4">
                {thread.answers.map((ans) => (
                  <div
                    key={ans.id}
                    className={`rounded-2xl border p-5 sm:p-6 shadow-sm ${
                      ans.isAccepted
                        ? 'border-emerald-300 bg-emerald-50/25'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-4 sm:gap-5">
                      {/* Answer Vote & Accept Column */}
                      <div className="flex flex-col items-center gap-1 shrink-0 pt-0.5">
                        <button
                          type="button"
                          onClick={() => handleVoteAnswer(thread.id, ans.id, 1)}
                          aria-label="Upvote answer"
                          className={`p-1.5 rounded-lg border transition cursor-pointer ${
                            ans.userVote === 1
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-white text-slate-500 border-slate-200 hover:border-slate-400 hover:text-slate-900'
                          }`}
                        >
                          <ChevronUp className="w-5 h-5" />
                        </button>
                        <span className="text-base font-bold font-mono text-slate-900 py-0.5">
                          {ans.votes}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleVoteAnswer(thread.id, ans.id, -1)}
                          aria-label="Downvote answer"
                          className={`p-1.5 rounded-lg border transition cursor-pointer ${
                            ans.userVote === -1
                              ? 'bg-rose-600 text-white border-rose-600'
                              : 'bg-white text-slate-500 border-slate-200 hover:border-slate-400 hover:text-slate-900'
                          }`}
                        >
                          <ChevronDown className="w-5 h-5" />
                        </button>

                        {ans.isAccepted && (
                          <div
                            title={isVi ? 'Giải pháp được tác giả chấp nhận' : 'Accepted Solution'}
                            className="mt-2 w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center"
                          >
                            <Check className="w-4 h-4" />
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0 space-y-4">
                        {ans.isAccepted && (
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{isVi ? 'Giải pháp được tác giả chấp nhận (+15 rep)' : 'Accepted Solution (+15 rep)'}</span>
                          </div>
                        )}

                        <FormattedBody text={ans.body} />

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200/70">
                          <div>
                            {canAccept && (
                              <button
                                type="button"
                                onClick={() => handleAcceptAnswer(thread.id, ans.id)}
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                                  ans.isAccepted
                                    ? 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                    : 'bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700'
                                }`}
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>
                                  {ans.isAccepted
                                    ? isVi ? 'Bỏ chọn giải pháp' : 'Unaccept Answer'
                                    : isVi ? 'Chấp nhận câu trả lời này' : 'Accept This Answer'}
                                </span>
                              </button>
                            )}
                          </div>

                          <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs">
                            <div className="w-6 h-6 rounded-md bg-slate-800 text-white font-bold text-[10px] flex items-center justify-center shrink-0">
                              {getInitials(ans.author.name)}
                            </div>
                            <div className="leading-tight">
                              <div className="font-bold text-slate-900">
                                {ans.author.name}{' '}
                                <span className="text-slate-400 font-normal font-mono text-[11px]">
                                  · {formatTimeAgo(ans.createdAt, isVi)}
                                </span>
                              </div>
                              <div className="text-[11px] text-slate-500">
                                {ans.author.role} · <span className="font-mono font-semibold text-slate-700">{ans.author.reputation || 1} rep</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Answer Comments */}
                        <div className="space-y-2">
                          {ans.comments.length > 0 && (
                            <div className="border-t border-slate-200/70 divide-y divide-slate-100">
                              {ans.comments.map((c) => (
                                <div key={c.id} className="py-2 text-xs text-slate-600 flex flex-wrap gap-1.5 leading-relaxed">
                                  <span>{c.body}</span>
                                  <span className="text-slate-400">—</span>
                                  <span className="font-semibold text-slate-800">{c.author.name}</span>
                                  <span className="text-slate-400 font-mono text-[11px]">{formatTimeAgo(c.createdAt, isVi)}</span>
                                </div>
                              ))}
                            </div>
                          )}

                          {commentTarget === ans.id ? (
                            <form onSubmit={handleSubmitComment} className="flex flex-col sm:flex-row gap-2 pt-1">
                              <input
                                type="text"
                                value={commentBody}
                                onChange={(e) => setCommentBody(e.target.value)}
                                placeholder={isVi ? 'Phản hồi câu trả lời này...' : 'Reply to this answer...'}
                                className="flex-1 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-slate-900"
                              />
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="submit"
                                  disabled={commentSubmitting || commentBody.trim().length < 3}
                                  className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
                                >
                                  {isVi ? 'Gửi' : 'Post'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => { setCommentTarget(null); setCommentBody(''); }}
                                  className="px-2.5 py-1.5 rounded-lg text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                                >
                                  {isVi ? 'Hủy' : 'Cancel'}
                                </button>
                              </div>
                            </form>
                          ) : (
                            <button
                              type="button"
                              onClick={() => { setCommentTarget(ans.id); setCommentBody(''); }}
                              className="text-xs text-slate-500 hover:text-slate-900 font-medium cursor-pointer"
                            >
                              + {isVi ? 'Bình luận' : 'Add comment'}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Post Your Answer Form */}
            <form
              onSubmit={handleSubmitAnswer}
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900">
                  {isVi ? 'Câu trả lời của bạn' : 'Your Answer'}
                </h3>
                <button
                  type="button"
                  onClick={() => insertCodeTemplate(setAnswerBody)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition cursor-pointer"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>{isVi ? 'Chèn khung công thức / log' : 'Insert Formula / Code Block'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {isVi ? 'Tên hiển thị *' : 'Display Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    placeholder={isVi ? 'VD: Minh Tuấn' : 'e.g., Alex Nguyen'}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {isVi ? 'Vai trò / Cấp bậc' : 'Role / Level'}
                  </label>
                  <select
                    value={profileRole}
                    onChange={(e) => setProfileRole(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-900"
                  >
                    {ROLE_OPTIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <textarea
                  rows={5}
                  required
                  value={answerBody}
                  onChange={(e) => setAnswerBody(e.target.value)}
                  placeholder={
                    isVi
                      ? 'Chia sẻ cách xử lý chi tiết, thông số thực tế hoặc từng bước kiểm tra để giúp tác giả giải quyết triệt để vấn đề...'
                      : 'Share step-by-step diagnosis, benchmarks, or formulas to help solve this UA issue...'
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-slate-900"
                />
              </div>

              {answerError && (
                <div className="px-3.5 py-2 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                  {answerError}
                </div>
              )}

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  {isVi ? 'Nhận +10 rep mỗi upvote và +15 rep khi được chọn giải pháp.' : 'Earn +10 rep per upvote and +15 rep when accepted.'}
                </span>
                <button
                  type="submit"
                  disabled={answerSubmitting}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition disabled:opacity-50 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{answerSubmitting ? (isVi ? 'Đang gửi...' : 'Posting...') : (isVi ? 'Đăng câu trả lời' : 'Post Your Answer')}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {askOpen && renderAskModal()}
      </div>
    );
  }

  function renderAskModal() {
    return (
      <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
        <div className="w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl my-auto max-h-[92dvh] flex flex-col overflow-hidden">
          <div className="px-5 sm:px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                {isVi ? 'Đặt câu hỏi cho Cộng đồng UA' : 'Ask the UA Community'}
              </h2>
              <p className="text-xs text-slate-500">
                {isVi ? 'Nêu rõ kênh chạy, nền tảng và chỉ số để nhận giải pháp chuẩn xác nhất.' : 'Include OS, channel, and metrics for fast, actionable answers.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAskOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleCreateQuestion} className="p-5 sm:p-6 space-y-4 overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {isVi ? 'Tên của bạn *' : 'Your Name *'}
                </label>
                <input
                  type="text"
                  required
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  placeholder={isVi ? 'VD: Hoàng Nam' : 'e.g., Sarah Lin'}
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {isVi ? 'Vai trò' : 'Role'}
                </label>
                <select
                  value={profileRole}
                  onChange={(e) => setProfileRole(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-900"
                >
                  {ROLE_OPTIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {isVi ? 'Tiêu đề câu hỏi *' : 'Question Title *'}
              </label>
              <input
                type="text"
                required
                value={askTitle}
                onChange={(e) => setAskTitle(e.target.value)}
                placeholder={
                  isVi
                    ? 'VD: Camp Google AC tROAS Android cắn tiền chậm ở Mỹ dù đặt target 30% — kiểm tra gì trước?'
                    : 'e.g., Android Google AC tROAS spending slowly in US despite 30% target — what to check?'
                }
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-900"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {isVi ? 'Chuyên mục *' : 'Category *'}
                </label>
                <select
                  value={askCategory}
                  onChange={(e) => setAskCategory(e.target.value as KbCategory)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-900"
                >
                  {(Object.keys(KB_CATEGORIES) as KbCategory[]).map((k) => (
                    <option key={k} value={k}>
                      {KB_CATEGORIES[k][locale]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {isVi ? 'Nền tảng' : 'Platform'}
                </label>
                <select
                  value={askPlatform}
                  onChange={(e) => setAskPlatform(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-900"
                >
                  <option value="Android">Android</option>
                  <option value="iOS">iOS</option>
                  <option value="iOS & Android">iOS &amp; Android</option>
                  <option value="Web2App">Web2App</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {isVi ? 'Ngân sách/ngày' : 'Daily Budget'}
                </label>
                <input
                  type="text"
                  value={askBudget}
                  onChange={(e) => setAskBudget(e.target.value)}
                  placeholder="$200/day"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-900"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-slate-700">
                  {isVi ? 'Chi tiết tình huống & số liệu hiện tại *' : 'Problem Details & Current Metrics *'}
                </label>
                <button
                  type="button"
                  onClick={() => insertCodeTemplate(setAskBody)}
                  className="inline-flex items-center gap-1 text-[11px] text-slate-600 hover:text-slate-900 font-medium cursor-pointer"
                >
                  <Code2 className="w-3 h-3" />
                  <span>{isVi ? 'Chèn khung số liệu' : 'Insert Metrics Block'}</span>
                </button>
              </div>
              <textarea
                rows={5}
                required
                value={askBody}
                onChange={(e) => setAskBody(e.target.value)}
                placeholder={
                  isVi
                    ? 'Mô tả dòng app (IAA / Subscription / Game), quốc gia đang chạy, CPI/CTR/CVR/ROAS hiện tại và những gì bạn đã thử...'
                    : 'Describe your app model (IAA / Subscription / Game), target GEOs, current CPI/CTR/CVR/ROAS, and what you already tried...'
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-900"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700">
                {isVi ? 'Thẻ tag (tối đa 5, cách nhau dấu phẩy)' : 'Tags (up to 5, comma-separated)'}
              </label>
              <input
                type="text"
                value={askTags}
                onChange={(e) => setAskTags(e.target.value)}
                placeholder="google-ads, troas, skan-4"
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-900 focus:outline-none focus:bg-white focus:border-slate-900"
              />
              <div className="flex flex-wrap gap-1.5">
                {QUICK_TAGS.map((t) => {
                  const selected = askTags
                    .split(',')
                    .map((s) => s.trim().toLowerCase())
                    .includes(t);
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => toggleQuickTag(t)}
                      className={`px-2 py-0.5 rounded text-[11px] font-mono border transition cursor-pointer ${
                        selected
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      +{t}
                    </button>
                  );
                })}
              </div>
            </div>

            {askError && (
              <div className="px-3.5 py-2 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                {askError}
              </div>
            )}

            <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setAskOpen(false)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                {isVi ? 'Hủy' : 'Cancel'}
              </button>
              <button
                type="submit"
                disabled={askSubmitting}
                className="px-5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition disabled:opacity-50 cursor-pointer"
              >
                {askSubmitting ? (isVi ? 'Đang đăng...' : 'Publishing...') : (isVi ? 'Đăng câu hỏi lên cộng đồng' : 'Publish Question')}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // ==================== MAIN COMMUNITY FEED VIEW ====================
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left/Main StackOverflow Question Feed */}
      <div className="lg:col-span-8 space-y-4">
        {/* Search + Ask CTA */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3.5 shadow-sm">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  isVi
                    ? 'Tìm câu hỏi trong cộng đồng UA (tROAS, AEM, AdMob, SKAN...)...'
                    : 'Search community questions (tROAS, AEM, AdMob, SKAN...)...'
                }
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-slate-900 transition"
              />
            </div>

            <button
              type="button"
              onClick={() => setAskOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{isVi ? 'Đặt câu hỏi mới' : 'Ask Question'}</span>
            </button>
          </div>

          {/* Sort + Status + Category Filters */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {(
                [
                  ['newest', isVi ? 'Mới nhất' : 'Newest'],
                  ['active', isVi ? 'Hoạt động gần đây' : 'Active'],
                  ['votes', isVi ? 'Bình chọn cao' : 'Top Voted'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSortBy(key)}
                  className={`px-2.5 py-1 rounded-md font-medium border transition cursor-pointer ${
                    sortBy === key
                      ? 'bg-slate-900 text-white border-slate-900 font-semibold'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {label}
                </button>
              ))}

              <span className="text-slate-300 mx-0.5">|</span>

              {(
                [
                  ['all', isVi ? 'Tất cả' : 'All'],
                  ['unanswered', isVi ? `Chưa trả lời (${stats.unansweredCount})` : `Unanswered (${stats.unansweredCount})`],
                  ['solved', isVi ? `Đã giải quyết (${stats.solvedCount})` : `Solved (${stats.solvedCount})`],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setStatusFilter(key)}
                  className={`px-2.5 py-1 rounded-md font-medium border transition cursor-pointer ${
                    statusFilter === key
                      ? 'bg-emerald-600 text-white border-emerald-600 font-semibold'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={fetchQuestions}
              title={isVi ? 'Làm mới' : 'Refresh'}
              className="p-1.5 rounded-md text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingList ? 'animate-spin' : ''}`} />
            </button>
          </div>

          {/* Category Strip */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs pt-1 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={`px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${
                category === 'all'
                  ? 'bg-slate-100 text-slate-900 font-semibold'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {isVi ? 'Mọi chuyên mục' : 'All Categories'}
            </button>
            {(Object.keys(KB_CATEGORIES) as KbCategory[]).map((catKey) => (
              <button
                key={catKey}
                type="button"
                onClick={() => setCategory(catKey)}
                className={`px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${
                  category === catKey
                    ? 'bg-slate-100 text-slate-900 font-semibold'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {KB_CATEGORIES[catKey][locale]}
              </button>
            ))}

            {activeTag && (
              <button
                type="button"
                onClick={() => setActiveTag('')}
                className="ml-auto inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-900 text-white text-[11px] font-mono cursor-pointer"
              >
                <span>#{activeTag}</span>
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Feed Content */}
        {listError ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-6 text-center space-y-2">
            <div className="text-sm font-semibold text-rose-800">{listError}</div>
            <button
              type="button"
              onClick={fetchQuestions}
              className="px-3.5 py-1.5 rounded-lg bg-white border border-rose-200 text-xs font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer"
            >
              {isVi ? 'Thử tải lại' : 'Retry'}
            </button>
          </div>
        ) : loadingList && questions.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            {isVi ? 'Đang tải danh sách câu hỏi cộng đồng...' : 'Loading community discussions...'}
          </div>
        ) : questions.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-3">
            <p className="text-sm text-slate-500">
              {isVi
                ? 'Chưa có câu hỏi nào khớp bộ lọc hiện tại.'
                : 'No community questions matched your current filter.'}
            </p>
            <button
              type="button"
              onClick={() => setAskOpen(true)}
              className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
            >
              + {isVi ? 'Đặt câu hỏi đầu tiên' : 'Ask the First Question'}
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {questions.map((q) => (
              <article
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm transition p-4 sm:p-5 flex flex-col sm:flex-row gap-4"
              >
                {/* StackOverflow Left Stats Column */}
                <div className="flex sm:flex-col items-center sm:items-end justify-start sm:justify-center gap-2.5 sm:gap-1.5 sm:w-28 shrink-0 text-xs">
                  <button
                    type="button"
                    onClick={() => handleVoteQuestion(q.id, 1)}
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono font-bold transition cursor-pointer ${
                      q.userVote === 1
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <ChevronUp className="w-3.5 h-3.5" />
                    <span>{q.votes}</span>
                    <span className="font-sans font-normal text-[11px] opacity-80">votes</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => openThread(q.id)}
                    className={`px-2 py-0.5 rounded-md font-semibold text-[11px] inline-flex items-center gap-1 cursor-pointer ${
                      q.hasAcceptedAnswer
                        ? 'bg-emerald-600 text-white'
                        : q.answerCount > 0
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-100 text-slate-500 border border-slate-200'
                    }`}
                  >
                    {q.hasAcceptedAnswer && <Check className="w-3 h-3" />}
                    <span>
                      {q.answerCount} {isVi ? 'trả lời' : q.answerCount === 1 ? 'answer' : 'answers'}
                    </span>
                  </button>

                  <div className="text-[11px] font-mono text-slate-400">
                    {q.views} {isVi ? 'xem' : 'views'}
                  </div>
                </div>

                {/* Right Question Content */}
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700 font-semibold">
                      {KB_CATEGORIES[q.category]?.[locale] || q.category}
                    </span>
                    {q.context?.platform && (
                      <span className="px-2 py-0.5 rounded bg-slate-50 border border-slate-200 text-slate-500 font-mono">
                        {q.context.platform}
                      </span>
                    )}
                    {q.context?.dailyBudget && (
                      <span className="px-2 py-0.5 rounded bg-slate-50 border border-slate-200 text-slate-500 font-mono">
                        {q.context.dailyBudget}
                      </span>
                    )}
                  </div>

                  <h2 className="text-[15px] sm:text-base font-bold text-slate-900 leading-snug">
                    <button
                      type="button"
                      onClick={() => openThread(q.id)}
                      className="text-left hover:text-blue-600 transition-colors cursor-pointer"
                    >
                      {q.title}
                    </button>
                  </h2>

                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed line-clamp-2">
                    {q.excerpt}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {q.tags.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setActiveTag(t)}
                          className="px-2 py-0.5 rounded bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[11px] font-mono text-slate-500 hover:text-slate-900 transition cursor-pointer"
                        >
                          #{t}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 text-[11px] text-slate-500">
                      <span className="font-semibold text-slate-800">{q.author.name}</span>
                      <span className="px-1.5 py-0.2 rounded bg-slate-100 text-slate-600">{q.author.role}</span>
                      <span className="font-mono text-slate-400">{formatTimeAgo(q.createdAt, isVi)}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Right Community Sidebar */}
      <aside className="lg:col-span-4 space-y-4">
        {/* Live Community Stats */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-slate-700" />
              <span>{isVi ? 'Thống kê Cộng đồng Live' : 'Live Community Stats'}</span>
            </h3>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Online</span>
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-center">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xl font-extrabold font-mono text-slate-900">{stats.totalQuestions}</div>
              <div className="text-[11px] text-slate-500">{isVi ? 'Câu hỏi' : 'Questions'}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xl font-extrabold font-mono text-slate-900">{stats.totalAnswers}</div>
              <div className="text-[11px] text-slate-500">{isVi ? 'Câu trả lời' : 'Answers'}</div>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200">
              <div className="text-xl font-extrabold font-mono text-emerald-700">{stats.solvedCount}</div>
              <div className="text-[11px] text-emerald-800">{isVi ? 'Đã giải quyết' : 'Solved'}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xl font-extrabold font-mono text-slate-900">{stats.unansweredCount}</div>
              <div className="text-[11px] text-slate-500">{isVi ? 'Chờ giải đáp' : 'Unanswered'}</div>
            </div>
          </div>
        </div>

        {/* Top Contributors Leaderboard */}
        {topContributors.length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-slate-700" />
              <span>{isVi ? 'Thành viên đóng góp nổi bật' : 'Top Contributors'}</span>
            </h3>
            <div className="space-y-2.5">
              {topContributors.map((c, i) => (
                <div key={c.name + i} className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-5 text-center font-mono font-bold text-slate-400">#{i + 1}</span>
                    <div className="w-7 h-7 rounded-lg bg-slate-900 text-white font-bold text-[10px] flex items-center justify-center shrink-0">
                      {getInitials(c.name)}
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-slate-900 truncate">{c.name}</div>
                      <div className="text-[11px] text-slate-500 truncate">{c.role}</div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono font-bold text-slate-900">{c.reputation} rep</div>
                    {c.accepted > 0 && (
                      <div className="text-[10px] text-emerald-700 font-semibold">
                        ✔ {c.accepted} {isVi ? 'giải pháp' : 'accepted'}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Popular Tags */}
        {popularTags.length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-slate-700" />
              <span>{isVi ? 'Chủ đề thảo luận nhiều' : 'Popular Tags'}</span>
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {popularTags.map((t) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setActiveTag(activeTag === t.name ? '' : t.name)}
                  className={`px-2 py-1 rounded-md text-[11px] font-mono border transition cursor-pointer ${
                    activeTag === t.name
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  #{t.name} <span className="opacity-60">×{t.count}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Asking Tips */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5 shadow-sm">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-slate-700" />
            <span>{isVi ? 'Mẹo đặt câu hỏi nhanh có lời giải' : 'How to Ask a Great UA Question'}</span>
          </h3>
          <ul className="list-disc pl-4 space-y-1.5 text-xs text-slate-600 leading-relaxed">
            <li>{isVi ? 'Nêu rõ nền tảng (Android / iOS), kênh chạy và nhóm quốc gia (Tier 1/2/3).' : 'Specify OS (Android / iOS), ad channel, and GEO tier.'}</li>
            <li>{isVi ? 'Đính kèm bộ chỉ số hiện tại (CPI, CTR, CVR, D1/D7 ROAS, ngân sách ngày).' : 'Share current metrics (CPI, CTR, CVR, D1/D7 ROAS, daily spend).'}</li>
            <li>{isVi ? 'Bấm "Chấp nhận câu trả lời" khi xử lý thành công để cộng điểm uy tín cho người giúp.' : 'Click "Accept Answer" once resolved to reward helpful contributors.'}</li>
          </ul>
          {profileName && (
            <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
              <User className="w-3.5 h-3.5" />
              <span>
                {isVi ? 'Đang tham gia với tên:' : 'Signed as:'}{' '}
                <strong className="text-slate-900">{profileName}</strong> ({profileRole})
              </span>
            </div>
          )}
        </div>
      </aside>

      {askOpen && renderAskModal()}
    </div>
  );
}
