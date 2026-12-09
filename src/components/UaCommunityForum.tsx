'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Code2,
  Edit3,
  Eye,
  FileText,
  HelpCircle,
  Lock,
  LogOut,
  MessageSquare,
  Plus,
  RefreshCw,
  Search,
  Send,
  Share2,
  Star,
  Tag,
  Trash2,
  TrendingUp,
  X,
} from 'lucide-react';
import { KB_CATEGORIES, type KbCategory } from '@/data/uaKnowledgeBase';
import type { UaLocale } from '@/data/uaCourseConfig';

interface CommunityUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: string;
  provider: 'google' | 'email';
  verified: boolean;
  bookmarks: string[];
  reputation: number;
}

interface CommunityAuthor {
  userId?: string;
  name: string;
  role: string;
  avatar?: string;
  verified?: boolean;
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
  canDelete?: boolean;
  createdAt: string;
  comments: CommunityComment[];
}

interface CommunityQuestionSummary {
  id: string;
  postType: 'question' | 'discussion';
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
  ratingAvg: number;
  ratingCount: number;
  userRating: number;
  bookmarked: boolean;
  views: number;
  answerCount: number;
  commentCount: number;
  hasAcceptedAnswer: boolean;
  acceptedAnswerId: string | null;
  createdAt: string;
  updatedAt: string;
}

interface CommunityQuestionDetail
  extends Omit<CommunityQuestionSummary, 'excerpt' | 'answerCount' | 'commentCount' | 'hasAcceptedAnswer'> {
  body: string;
  canEdit?: boolean;
  canAccept?: boolean;
  comments: CommunityComment[];
  answers: CommunityAnswer[];
}

interface CommunityStats {
  totalQuestions: number;
  totalAnswers: number;
  solvedCount: number;
  unansweredCount: number;
  memberCount?: number;
}

interface ContributorEntry {
  name: string;
  role: string;
  avatar?: string;
  verified?: boolean;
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

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: {
          initialize: (cfg: {
            client_id: string;
            callback: (res: { credential?: string }) => void;
          }) => void;
          renderButton: (el: HTMLElement, options: Record<string, unknown>) => void;
        };
      };
    };
  }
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

const SESSION_KEY = 'ua_community_session_token';

function getSavedToken(): string {
  if (typeof window === 'undefined') return '';
  try {
    return localStorage.getItem(SESSION_KEY) || '';
  } catch {
    return '';
  }
}

function saveToken(token: string) {
  try {
    if (token) localStorage.setItem(SESSION_KEY, token);
    else localStorage.removeItem(SESSION_KEY);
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

function AvatarBadge({ author, size = 'md' }: { author: { name: string; avatar?: string }; size?: 'sm' | 'md' }) {
  const dim = size === 'sm' ? 'w-6 h-6 text-[10px]' : 'w-7 h-7 text-[11px]';
  if (author.avatar) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={author.avatar}
        alt={author.name}
        referrerPolicy="no-referrer"
        className={`${dim} rounded-full object-cover border border-slate-200 shrink-0`}
      />
    );
  }
  return (
    <div className={`${dim} rounded-full bg-slate-900 text-white font-bold flex items-center justify-center shrink-0`}>
      {getInitials(author.name)}
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z" />
      <path fill="#FBBC05" d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z" />
      <path fill="#EA4335" d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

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

  // Auth state
  const [authToken, setAuthToken] = useState('');
  const [user, setUser] = useState<CommunityUser | null>(null);
  const [googleClientId, setGoogleClientId] = useState<string>(
    process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || ''
  );
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authRole, setAuthRole] = useState('Junior UA');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const googleBtnRef = useRef<HTMLDivElement | null>(null);

  // Feed state
  const [questions, setQuestions] = useState<CommunityQuestionSummary[]>([]);
  const [stats, setStats] = useState<CommunityStats>({
    totalQuestions: 0,
    totalAnswers: 0,
    solvedCount: 0,
    unansweredCount: 0,
    memberCount: 9,
  });
  const [popularTags, setPopularTags] = useState<Array<{ name: string; count: number }>>([]);
  const [topContributors, setTopContributors] = useState<ContributorEntry[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState<string | null>(null);

  // Filters
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<KbCategory | 'all'>('all');
  const [postTypeFilter, setPostTypeFilter] = useState<'all' | 'question' | 'discussion'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unanswered' | 'solved' | 'bookmarked'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'votes' | 'rating' | 'active'>('newest');
  const [activeTag, setActiveTag] = useState('');

  // Thread state
  const [selectedId, setSelectedId] = useState<string | null>(initialQuestionId);
  const [thread, setThread] = useState<CommunityQuestionDetail | null>(null);
  const [loadingThread, setLoadingThread] = useState(false);
  const [hoverStar, setHoverStar] = useState(0);
  const [shareMenuOpen, setShareMenuOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  // Ask / Edit Modal
  const [askOpen, setAskOpen] = useState(false);
  const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);
  const [askPostType, setAskPostType] = useState<'question' | 'discussion'>('question');
  const [askTitle, setAskTitle] = useState('');
  const [askCategory, setAskCategory] = useState<KbCategory>('google-ads');
  const [askPlatform, setAskPlatform] = useState('Android');
  const [askChannel, setAskChannel] = useState('');
  const [askBudget, setAskBudget] = useState('');
  const [askBody, setAskBody] = useState('');
  const [askTags, setAskTags] = useState('');
  const [askSubmitting, setAskSubmitting] = useState(false);
  const [askError, setAskError] = useState<string | null>(null);

  // Answer & Comment state
  const [answerBody, setAnswerBody] = useState('');
  const [answerSubmitting, setAnswerSubmitting] = useState(false);
  const [answerError, setAnswerError] = useState<string | null>(null);

  const [commentTarget, setCommentTarget] = useState<string | null>(null);
  const [commentBody, setCommentBody] = useState('');
  const [commentSubmitting, setCommentSubmitting] = useState(false);

  const authHeaders = useCallback(
    (extra?: Record<string, string>) => {
      const h: Record<string, string> = { ...(extra || {}) };
      const t = authToken || getSavedToken();
      if (t) h.Authorization = `Bearer ${t}`;
      return h;
    },
    [authToken]
  );

  // Load auth config + restore saved session
  useEffect(() => {
    const token = getSavedToken();
    setAuthToken(token);

    fetch('/api/ua-community/auth/config', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => {
        if (d?.googleClientId && !process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID) {
          setGoogleClientId(d.googleClientId);
        }
      })
      .catch(() => {});

    if (token) {
      fetch('/api/ua-community/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      })
        .then((r) => r.json())
        .then((d) => {
          if (d?.success && d.user) {
            setUser(d.user);
            setAuthRole(d.user.role || 'Junior UA');
          } else {
            saveToken('');
            setAuthToken('');
          }
        })
        .catch(() => {});
    }
  }, []);

  // Handle Google Identity Services credential callback
  const handleGoogleCredential = useCallback(
    async (credential: string) => {
      setAuthLoading(true);
      setAuthError(null);
      try {
        const res = await fetch('/api/ua-community/auth/google', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ credential, role: authRole }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.error || 'Google Sign-In failed');
        }
        saveToken(data.token);
        setAuthToken(data.token);
        setUser(data.user);
        setAuthModalOpen(false);
      } catch (err: unknown) {
        setAuthError(err instanceof Error ? err.message : 'Google Sign-In failed');
      } finally {
        setAuthLoading(false);
      }
    },
    [authRole]
  );

  // Load Google GIS script & render button when Auth Modal opens and googleClientId exists
  useEffect(() => {
    if (!authModalOpen || !googleClientId) return;

    const initGis = () => {
      if (!window.google?.accounts?.id || !googleBtnRef.current) return;
      googleBtnRef.current.innerHTML = '';
      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: (response) => {
          if (response.credential) {
            handleGoogleCredential(response.credential);
          }
        },
      });
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: 'outline',
        size: 'large',
        width: 340,
        text: isVi ? 'signin_with' : 'continue_with',
        shape: 'rectangular',
      });
    };

    if (window.google?.accounts?.id) {
      initGis();
      return;
    }

    const existing = document.getElementById('google-gis-sdk');
    if (existing) {
      existing.addEventListener('load', initGis);
      return () => existing.removeEventListener('load', initGis);
    }

    const script = document.createElement('script');
    script.id = 'google-gis-sdk';
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = initGis;
    document.head.appendChild(script);
  }, [authModalOpen, googleClientId, handleGoogleCredential, isVi]);

  const requireLogin = (): boolean => {
    if (user && (authToken || getSavedToken())) return true;
    setAuthError(null);
    setAuthModalOpen(true);
    return false;
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const endpoint =
        authMode === 'register' ? '/api/ua-community/auth/register' : '/api/ua-community/auth/login';
      const payload =
        authMode === 'register'
          ? { name: authName.trim(), email: authEmail.trim(), password: authPassword, role: authRole }
          : { email: authEmail.trim(), password: authPassword };
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Authentication failed');
      }
      saveToken(data.token);
      setAuthToken(data.token);
      setUser(data.user);
      setAuthModalOpen(false);
      setAuthPassword('');
    } catch (err: unknown) {
      setAuthError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = () => {
    saveToken('');
    setAuthToken('');
    setUser(null);
    if (statusFilter === 'bookmarked') setStatusFilter('all');
  };

  // Load feed
  const fetchQuestions = useCallback(async () => {
    setLoadingList(true);
    setListError(null);
    try {
      const params = new URLSearchParams();
      if (category !== 'all') params.set('category', category);
      if (postTypeFilter !== 'all') params.set('postType', postTypeFilter);
      if (statusFilter !== 'all') params.set('status', statusFilter);
      params.set('sort', sortBy);
      if (search.trim()) params.set('search', search.trim());
      if (activeTag) params.set('tag', activeTag);

      const res = await fetch(`/api/ua-community/questions?${params.toString()}`, {
        headers: authHeaders(),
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
  }, [activeTag, authHeaders, category, postTypeFilter, search, sortBy, statusFilter]);

  useEffect(() => {
    const t = setTimeout(() => {
      fetchQuestions();
    }, 180);
    return () => clearTimeout(t);
  }, [fetchQuestions, user]);

  const openThread = useCallback(
    async (id: string, incView = true) => {
      setSelectedId(id);
      onSelectQuestionId?.(id);
      setLoadingThread(true);
      setAnswerError(null);
      setCommentTarget(null);
      setShareMenuOpen(false);
      try {
        const qs = incView ? '' : '?incView=0';
        const res = await fetch(`/api/ua-community/questions/${encodeURIComponent(id)}${qs}`, {
          headers: authHeaders(),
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
    [authHeaders, onSelectQuestionId]
  );

  useEffect(() => {
    if (initialQuestionId) {
      openThread(initialQuestionId, true);
    }
  }, [initialQuestionId, openThread]);

  // Refresh open thread when auth state changes so canEdit/canAccept/userVote update cleanly
  useEffect(() => {
    if (selectedId) {
      openThread(selectedId, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const closeThread = () => {
    setSelectedId(null);
    setThread(null);
    setShareMenuOpen(false);
    onSelectQuestionId?.(null);
    fetchQuestions();
  };

  const openAskNewModal = (type: 'question' | 'discussion' = 'question') => {
    if (!requireLogin()) return;
    setEditingQuestionId(null);
    setAskPostType(type);
    setAskTitle('');
    setAskBody('');
    setAskTags('');
    setAskChannel('');
    setAskBudget('');
    setAskError(null);
    setAskOpen(true);
  };

  const openEditModal = () => {
    if (!thread || !requireLogin()) return;
    setEditingQuestionId(thread.id);
    setAskPostType(thread.postType || 'question');
    setAskTitle(thread.title);
    setAskCategory(thread.category);
    setAskPlatform(thread.context?.platform || 'Android');
    setAskChannel(thread.context?.channel || '');
    setAskBudget(thread.context?.dailyBudget || '');
    setAskBody(thread.body);
    setAskTags((thread.tags || []).join(', '));
    setAskError(null);
    setAskOpen(true);
  };

  const handleSubmitPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!requireLogin()) return;
    setAskError(null);

    if (askTitle.trim().length < 10) {
      setAskError(isVi ? 'Tiêu đề cần ít nhất 10 ký tự.' : 'Title must be at least 10 characters.');
      return;
    }
    if (askBody.trim().length < 20) {
      setAskError(isVi ? 'Nội dung cần ít nhất 20 ký tự.' : 'Post body must be at least 20 characters.');
      return;
    }

    setAskSubmitting(true);
    try {
      const isEdit = Boolean(editingQuestionId);
      const url = isEdit
        ? `/api/ua-community/questions/${encodeURIComponent(editingQuestionId!)}`
        : '/api/ua-community/questions';
      const res = await fetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({
          postType: askPostType,
          title: askTitle.trim(),
          body: askBody.trim(),
          category: askCategory,
          locale,
          tags: askTags,
          platform: askPlatform,
          channel: askChannel.trim(),
          dailyBudget: askBudget.trim(),
          authorRole: user?.role || authRole,
        }),
      });
      const data = await res.json();
      if (res.status === 401) {
        setAuthModalOpen(true);
        return;
      }
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Could not save post');
      }
      setAskOpen(false);
      setEditingQuestionId(null);
      if (data.question) {
        setSelectedId(data.question.id);
        setThread(data.question);
        onSelectQuestionId?.(data.question.id);
      }
      fetchQuestions();
    } catch (err: unknown) {
      setAskError(err instanceof Error ? err.message : 'Failed to save post');
    } finally {
      setAskSubmitting(false);
    }
  };

  const handleDeleteQuestion = async () => {
    if (!thread || !requireLogin()) return;
    const confirmed = window.confirm(
      isVi ? 'Bạn chắc chắn muốn xóa bài viết này?' : 'Are you sure you want to delete this post?'
    );
    if (!confirmed) return;
    try {
      const res = await fetch(`/api/ua-community/questions/${encodeURIComponent(thread.id)}`, {
        method: 'DELETE',
        headers: authHeaders(),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        closeThread();
      }
    } catch {
      // ignore
    }
  };

  const handleVoteQuestion = async (id: string, direction: 1 | -1) => {
    if (!requireLogin()) return;
    try {
      const res = await fetch(`/api/ua-community/questions/${encodeURIComponent(id)}/vote`, {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ direction }),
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

  const handleRateQuestion = async (id: string, stars: number) => {
    if (!requireLogin()) return;
    try {
      const res = await fetch(`/api/ua-community/questions/${encodeURIComponent(id)}/rate`, {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ stars }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setQuestions((prev) =>
          prev.map((q) =>
            q.id === id
              ? { ...q, ratingAvg: data.ratingAvg, ratingCount: data.ratingCount, userRating: data.userRating }
              : q
          )
        );
        if (thread && thread.id === id) {
          setThread({
            ...thread,
            ratingAvg: data.ratingAvg,
            ratingCount: data.ratingCount,
            userRating: data.userRating,
          });
        }
      }
    } catch {
      // ignore
    }
  };

  const handleToggleBookmark = async (id: string) => {
    if (!requireLogin()) return;
    try {
      const res = await fetch(`/api/ua-community/questions/${encodeURIComponent(id)}/bookmark`, {
        method: 'POST',
        headers: authHeaders(),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setQuestions((prev) =>
          prev.map((q) => (q.id === id ? { ...q, bookmarked: data.bookmarked } : q))
        );
        if (thread && thread.id === id) {
          setThread({ ...thread, bookmarked: data.bookmarked });
        }
        if (user && Array.isArray(data.bookmarks)) {
          setUser({ ...user, bookmarks: data.bookmarks });
        }
      }
    } catch {
      // ignore
    }
  };

  const handleVoteAnswer = async (questionId: string, answerId: string, direction: 1 | -1) => {
    if (!requireLogin()) return;
    try {
      const res = await fetch(
        `/api/ua-community/questions/${encodeURIComponent(questionId)}/answers/${encodeURIComponent(answerId)}/vote`,
        {
          method: 'POST',
          headers: authHeaders({ 'Content-Type': 'application/json' }),
          body: JSON.stringify({ direction }),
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
    if (!requireLogin()) return;
    try {
      const res = await fetch(`/api/ua-community/questions/${encodeURIComponent(questionId)}/accept`, {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ answerId }),
      });
      const data = await res.json();
      if (res.ok && data.success && data.question) {
        setThread(data.question);
      }
    } catch {
      // ignore
    }
  };

  const handleDeleteAnswer = async (questionId: string, answerId: string) => {
    if (!requireLogin()) return;
    if (!window.confirm(isVi ? 'Xóa câu trả lời này?' : 'Delete this answer?')) return;
    try {
      const res = await fetch(
        `/api/ua-community/questions/${encodeURIComponent(questionId)}/answers/${encodeURIComponent(answerId)}`,
        { method: 'DELETE', headers: authHeaders() }
      );
      const data = await res.json();
      if (res.ok && data.success && data.question) {
        setThread(data.question);
      }
    } catch {
      // ignore
    }
  };

  const handleSubmitAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!thread || !requireLogin()) return;
    setAnswerError(null);
    if (answerBody.trim().length < 15) {
      setAnswerError(isVi ? 'Câu trả lời cần ít nhất 15 ký tự.' : 'Answer must be at least 15 characters.');
      return;
    }
    setAnswerSubmitting(true);
    try {
      const res = await fetch(`/api/ua-community/questions/${encodeURIComponent(thread.id)}/answers`, {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ body: answerBody.trim() }),
      });
      const data = await res.json();
      if (res.status === 401) {
        setAuthModalOpen(true);
        return;
      }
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
    if (!thread || !commentTarget || commentBody.trim().length < 3 || !requireLogin()) return;
    setCommentSubmitting(true);
    try {
      const endpoint =
        commentTarget === 'question'
          ? `/api/ua-community/questions/${encodeURIComponent(thread.id)}/comments`
          : `/api/ua-community/questions/${encodeURIComponent(thread.id)}/answers/${encodeURIComponent(commentTarget)}/comments`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ body: commentBody.trim() }),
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

  const getShareUrl = (qId: string): string => {
    if (typeof window === 'undefined') return '';
    const url = new URL(window.location.href);
    url.searchParams.set('tab', 'community');
    url.searchParams.set('q', qId);
    return url.toString();
  };

  const copyShareUrl = async (qId: string) => {
    const url = getShareUrl(qId);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    } catch {
      // ignore
    }
  };

  const openSocialShare = (network: 'facebook' | 'linkedin' | 'x' | 'telegram', qId: string, title: string) => {
    const url = encodeURIComponent(getShareUrl(qId));
    const text = encodeURIComponent(title);
    const links = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      x: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      telegram: `https://t.me/share/url?url=${url}&text=${text}`,
    };
    window.open(links[network], '_blank', 'noopener,noreferrer,width=640,height=520');
    setShareMenuOpen(false);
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

  // ==================== AUTH BAR ====================
  function renderMemberBar() {
    return (
      <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
        {user ? (
          <div className="flex items-center gap-2.5 min-w-0">
            <AvatarBadge author={user} />
            <div className="min-w-0 leading-tight">
              <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <span className="truncate">{user.name}</span>
                {user.provider === 'google' && (
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-medium text-slate-600">
                    <GoogleIcon />
                    <span>Verified</span>
                  </span>
                )}
              </div>
              <div className="text-[11px] text-slate-500">
                {user.role} · <span className="font-mono font-semibold text-slate-700">{user.reputation} rep</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>
              {isVi
                ? 'Đăng nhập bằng Google để đăng bài, trả lời, bình luận, đánh giá sao và lưu bài viết.'
                : 'Sign in with Google to post questions, answer, comment, rate stars, and bookmark.'}
            </span>
          </div>
        )}

        <div className="flex items-center gap-2 shrink-0">
          {user ? (
            <>
              <button
                type="button"
                onClick={() => openAskNewModal('question')}
                className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isVi ? 'Đăng bài / Đặt câu hỏi' : 'New Post / Question'}</span>
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                title={isVi ? 'Đăng xuất' : 'Sign out'}
                className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                setAuthError(null);
                setAuthModalOpen(true);
              }}
              className="px-3.5 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-slate-900 text-xs font-semibold inline-flex items-center gap-2 shadow-2xs transition cursor-pointer"
            >
              <GoogleIcon />
              <span>{isVi ? 'Đăng nhập bằng Google' : 'Sign in with Google'}</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  // ==================== AUTH MODAL ====================
  function renderAuthModal() {
    return (
      <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
        <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden my-auto">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {isVi ? 'Đăng nhập Cộng đồng UA' : 'Sign in to UA Community'}
              </h2>
              <p className="text-xs text-slate-500">
                {isVi
                  ? 'Bắt buộc đăng nhập để đăng bài, bình luận, đánh giá sao & tích điểm uy tín.'
                  : 'Sign in required to post, answer, comment, rate 5★, and earn reputation.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAuthModalOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-5">
            {/* Role Selector before Google Sign-In */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {isVi ? 'Vai trò của bạn trong ngành UA' : 'Your UA Role'}
              </label>
              <select
                value={authRole}
                onChange={(e) => setAuthRole(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-900"
              >
                {ROLE_OPTIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            {/* Official Google Sign-In Section */}
            <div className="space-y-2">
              {googleClientId ? (
                <div className="flex flex-col items-center justify-center">
                  <div ref={googleBtnRef} className="min-h-[44px] flex items-center justify-center" />
                </div>
              ) : (
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                  <div className="flex items-center gap-2 font-semibold text-slate-800">
                    <GoogleIcon />
                    <span>{isVi ? 'Đăng nhập Google (OAuth 2.0)' : 'Google Sign-In (OAuth 2.0)'}</span>
                  </div>
                  <p className="text-slate-500 leading-relaxed">
                    {isVi
                      ? 'Chưa gắn biến NEXT_PUBLIC_GOOGLE_CLIENT_ID / GOOGLE_CLIENT_ID trên server. Bạn có thể đăng nhập/đăng ký nhanh bằng Email bên dưới ngay bây giờ.'
                      : 'Google Client ID is not configured yet. Use Email Sign-In / Sign-Up below right now.'}
                  </p>
                </div>
              )}
            </div>

            <div className="relative flex items-center justify-center">
              <div className="border-t border-slate-200 w-full" />
              <span className="bg-white px-3 text-[11px] text-slate-400 font-medium uppercase whitespace-nowrap">
                {isVi ? 'hoặc dùng Email' : 'or with Email'}
              </span>
              <div className="border-t border-slate-200 w-full" />
            </div>

            {/* Email + Password Form */}
            <form onSubmit={handleEmailAuth} className="space-y-3">
              <div className="flex rounded-lg bg-slate-100 p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('login');
                    setAuthError(null);
                  }}
                  className={`flex-1 py-1.5 rounded-md transition cursor-pointer ${
                    authMode === 'login' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {isVi ? 'Đăng nhập' : 'Sign In'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('register');
                    setAuthError(null);
                  }}
                  className={`flex-1 py-1.5 rounded-md transition cursor-pointer ${
                    authMode === 'register' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {isVi ? 'Tạo tài khoản mới' : 'Create Account'}
                </button>
              </div>

              {authMode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {isVi ? 'Tên hiển thị *' : 'Display Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder={isVi ? 'VD: Minh Tuấn' : 'e.g., Alex Nguyen'}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-900"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email *</label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="you@studio.com"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {isVi ? 'Mật khẩu *' : 'Password *'}
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-900"
                />
              </div>

              {authError && (
                <div className="px-3 py-2 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition disabled:opacity-50 cursor-pointer"
              >
                {authLoading
                  ? isVi ? 'Đang xử lý...' : 'Signing in...'
                  : authMode === 'register'
                  ? isVi ? 'Đăng ký & Tham gia ngay' : 'Create Account & Join'
                  : isVi ? 'Đăng nhập' : 'Sign In'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // ==================== ASK / EDIT MODAL ====================
  function renderAskModal() {
    return (
      <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
        <div className="w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl my-auto max-h-[92dvh] flex flex-col overflow-hidden">
          <div className="px-5 sm:px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                {editingQuestionId
                  ? isVi ? 'Chỉnh sửa bài viết' : 'Edit Post'
                  : isVi ? 'Đăng bài mới lên Cộng đồng UA' : 'Create a Community Post'}
              </h2>
              <p className="text-xs text-slate-500">
                {isVi ? 'Chọn loại bài viết (Câu hỏi xử lý lỗi hoặc Chia sẻ kinh nghiệm) và đính kèm số liệu.' : 'Choose Question or Case Study and share relevant UA metrics.'}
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

          <form onSubmit={handleSubmitPost} className="p-5 sm:p-6 space-y-4 overflow-y-auto">
            {/* Post Type Selector */}
            {!editingQuestionId && (
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setAskPostType('question')}
                  className={`p-3 rounded-xl border text-left transition cursor-pointer flex items-center gap-2.5 ${
                    askPostType === 'question'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <HelpCircle className="w-4 h-4 shrink-0" />
                  <div>
                    <div className="text-xs font-bold">{isVi ? 'Đặt câu hỏi lỗi UA' : 'Ask a UA Question'}</div>
                    <div className={`text-[11px] ${askPostType === 'question' ? 'text-slate-300' : 'text-slate-500'}`}>
                      {isVi ? 'Cần giải pháp & chấp nhận đáp án ✔' : 'Get answers & mark accepted ✔'}
                    </div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setAskPostType('discussion')}
                  className={`p-3 rounded-xl border text-left transition cursor-pointer flex items-center gap-2.5 ${
                    askPostType === 'discussion'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  <div>
                    <div className="text-xs font-bold">{isVi ? 'Chia sẻ Case Study / Bài viết' : 'Share Case Study / Post'}</div>
                    <div className={`text-[11px] ${askPostType === 'discussion' ? 'text-slate-300' : 'text-slate-500'}`}>
                      {isVi ? 'Kinh nghiệm scale, nhận đánh giá 5★' : 'Share insights & get 5★ ratings'}
                    </div>
                  </div>
                </button>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {isVi ? 'Tiêu đề bài viết / câu hỏi *' : 'Title *'}
              </label>
              <input
                type="text"
                required
                value={askTitle}
                onChange={(e) => setAskTitle(e.target.value)}
                placeholder={
                  askPostType === 'discussion'
                    ? isVi
                      ? 'VD: [Case Study] Cách mình hạ 30% CPI TikTok Ads bằng Hook 3 giây & Custom Store Listing'
                      : 'e.g., [Case Study] How we cut TikTok CPI by 30% using 3-second UGC hooks'
                    : isVi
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
                  {isVi ? 'Nội dung chi tiết & số liệu hiện tại *' : 'Details & Current Metrics *'}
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
                rows={6}
                required
                value={askBody}
                onChange={(e) => setAskBody(e.target.value)}
                placeholder={
                  isVi
                    ? 'Mô tả dòng app (IAA / Subscription / Game), quốc gia đang chạy, CPI/CTR/CVR/ROAS hiện tại và những bước bạn đã thực hiện...'
                    : 'Describe your app model, target GEOs, current CPI/CTR/CVR/ROAS, and what you tested...'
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
                {askSubmitting
                  ? isVi ? 'Đang lưu...' : 'Saving...'
                  : editingQuestionId
                  ? isVi ? 'Lưu chỉnh sửa' : 'Save Changes'
                  : isVi ? 'Đăng bài lên cộng đồng' : 'Publish to Community'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // ==================== THREAD DETAIL VIEW ====================
  if (selectedId) {
    return (
      <div className="space-y-5">
        {renderMemberBar()}

        {/* Back + Share + Bookmark + Edit/Delete Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={closeThread}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-50 text-xs font-semibold transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isVi ? 'Quay lại Cộng đồng' : 'Back to Community'}</span>
          </button>

          {thread && (
            <div className="flex flex-wrap items-center gap-2 relative">
              <button
                type="button"
                onClick={() => handleToggleBookmark(thread.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition cursor-pointer ${
                  thread.bookmarked
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${thread.bookmarked ? 'fill-current' : ''}`} />
                <span>{thread.bookmarked ? (isVi ? 'Đã lưu' : 'Saved') : (isVi ? 'Lưu bài' : 'Bookmark')}</span>
              </button>

              {/* Share Menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShareMenuOpen((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 text-xs font-semibold transition cursor-pointer"
                >
                  {copiedShare ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
                  <span>{copiedShare ? (isVi ? 'Đã chép link' : 'Copied!') : (isVi ? 'Chia sẻ' : 'Share')}</span>
                </button>

                {shareMenuOpen && (
                  <div className="absolute right-0 mt-1.5 w-48 rounded-xl bg-white border border-slate-200 shadow-xl p-1.5 z-30 text-xs font-medium space-y-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        copyShareUrl(thread.id);
                        setShareMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-800 cursor-pointer"
                    >
                      {isVi ? 'Sao chép đường dẫn' : 'Copy Direct Link'}
                    </button>
                    <button
                      type="button"
                      onClick={() => openSocialShare('facebook', thread.id, thread.title)}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-700 cursor-pointer"
                    >
                      Facebook
                    </button>
                    <button
                      type="button"
                      onClick={() => openSocialShare('linkedin', thread.id, thread.title)}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-700 cursor-pointer"
                    >
                      LinkedIn
                    </button>
                    <button
                      type="button"
                      onClick={() => openSocialShare('x', thread.id, thread.title)}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-700 cursor-pointer"
                    >
                      X (Twitter)
                    </button>
                    <button
                      type="button"
                      onClick={() => openSocialShare('telegram', thread.id, thread.title)}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-700 cursor-pointer"
                    >
                      Telegram
                    </button>
                  </div>
                )}
              </div>

              {thread.canEdit && (
                <>
                  <button
                    type="button"
                    onClick={openEditModal}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 text-xs font-semibold cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{isVi ? 'Sửa' : 'Edit'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDeleteQuestion}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{isVi ? 'Xóa' : 'Delete'}</span>
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {loadingThread || !thread ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            {isVi ? 'Đang tải cuộc thảo luận...' : 'Loading discussion...'}
          </div>
        ) : (
          <div className="space-y-6">
            {/* Main Question / Post Card */}
            <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm space-y-5">
              <div className="space-y-2.5 border-b border-slate-100 pb-4">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-900 text-white font-semibold text-[11px]">
                    {thread.postType === 'discussion'
                      ? isVi ? 'Case Study / Chia sẻ' : 'Case Study'
                      : isVi ? 'Câu hỏi UA' : 'Question'}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-slate-700 font-semibold">
                    {KB_CATEGORIES[thread.category]?.[locale] || thread.category}
                  </span>
                  {thread.acceptedAnswerId && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{isVi ? 'Đã giải quyết' : 'Solved'}</span>
                    </span>
                  )}
                  <span className="text-slate-400 font-mono ml-auto flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {formatTimeAgo(thread.createdAt, isVi)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" />
                      {thread.views} {isVi ? 'xem' : 'views'}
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

              {/* Vote Column + Body */}
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="flex flex-col items-center gap-1 shrink-0 pt-0.5">
                  <button
                    type="button"
                    onClick={() => handleVoteQuestion(thread.id, 1)}
                    aria-label="Upvote post"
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
                    aria-label="Downvote post"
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

                  {/* Interactive 5-Star Article Rating Bar */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-700">
                        {isVi ? 'Đánh giá bài viết:' : 'Rate this post:'}
                      </span>
                      <div
                        className="flex items-center gap-0.5"
                        onMouseLeave={() => setHoverStar(0)}
                      >
                        {[1, 2, 3, 4, 5].map((star) => {
                          const active = (hoverStar || thread.userRating) >= star;
                          return (
                            <button
                              key={star}
                              type="button"
                              onMouseEnter={() => setHoverStar(star)}
                              onClick={() => handleRateQuestion(thread.id, star)}
                              aria-label={`Rate ${star} stars`}
                              className="p-0.5 cursor-pointer transition-transform hover:scale-110"
                            >
                              <Star
                                className={`w-4 h-4 ${
                                  active
                                    ? 'text-amber-400 fill-amber-400'
                                    : 'text-slate-300 hover:text-amber-300'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>
                      {thread.userRating > 0 && (
                        <span className="text-[11px] text-emerald-700 font-semibold">
                          ({isVi ? `Bạn chấm ${thread.userRating}★` : `You rated ${thread.userRating}★`})
                        </span>
                      )}
                    </div>

                    <div className="text-xs font-mono text-slate-600 flex items-center gap-1.5">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <strong className="text-slate-900">
                        {thread.ratingCount > 0 ? thread.ratingAvg.toFixed(1) : '—'}
                      </strong>
                      <span className="text-slate-400">
                        ({thread.ratingCount} {isVi ? 'đánh giá' : thread.ratingCount === 1 ? 'rating' : 'ratings'})
                      </span>
                    </div>
                  </div>

                  {/* Tags & Author Card */}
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
                      <AvatarBadge author={thread.author} />
                      <div className="leading-tight">
                        <div className="font-bold text-slate-900">{thread.author.name}</div>
                        <div className="text-[11px] text-slate-500">
                          {thread.author.role} ·{' '}
                          <span className="font-mono font-semibold text-slate-700">
                            {thread.author.reputation || 1} rep
                          </span>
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
                          placeholder={isVi ? 'Nhập bình luận bổ sung...' : 'Add a clarifying comment...'}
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
                            onClick={() => {
                              setCommentTarget(null);
                              setCommentBody('');
                            }}
                            className="px-2.5 py-1.5 rounded-lg text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                          >
                            {isVi ? 'Hủy' : 'Cancel'}
                          </button>
                        </div>
                      </form>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          if (!requireLogin()) return;
                          setCommentTarget('question');
                          setCommentBody('');
                        }}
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
                {thread.answers.length}{' '}
                {isVi
                  ? 'Câu trả lời từ cộng đồng'
                  : thread.answers.length === 1
                  ? 'Community Answer'
                  : 'Community Answers'}
              </h2>
              <span className="text-xs text-slate-500">
                {isVi ? 'Ưu tiên: Giải pháp được chọn → Nhiều upvote' : 'Sorted: Accepted → Highest Votes'}
              </span>
            </div>

            {/* Answers List */}
            {thread.answers.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-7 text-center text-sm text-slate-500">
                {isVi
                  ? 'Chưa có câu trả lời nào. Hãy chia sẻ kinh nghiệm của bạn bên dưới!'
                  : 'No answers yet. Be the first to share a solution below!'}
              </div>
            ) : (
              <div className="space-y-4">
                {thread.answers.map((ans) => (
                  <div
                    key={ans.id}
                    className={`rounded-2xl border p-5 sm:p-6 shadow-sm ${
                      ans.isAccepted ? 'border-emerald-300 bg-emerald-50/25' : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-4 sm:gap-5">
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
                        <span className="text-base font-bold font-mono text-slate-900 py-0.5">{ans.votes}</span>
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
                          <div className="flex items-center gap-2">
                            {thread.canAccept && (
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
                                    ? isVi ? 'Bỏ chọn giải pháp' : 'Unaccept'
                                    : isVi ? 'Chấp nhận giải pháp này' : 'Accept Answer'}
                                </span>
                              </button>
                            )}
                            {ans.canDelete && (
                              <button
                                type="button"
                                onClick={() => handleDeleteAnswer(thread.id, ans.id)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>{isVi ? 'Xóa' : 'Delete'}</span>
                              </button>
                            )}
                          </div>

                          <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs">
                            <AvatarBadge author={ans.author} size="sm" />
                            <div className="leading-tight">
                              <div className="font-bold text-slate-900">
                                {ans.author.name}{' '}
                                <span className="text-slate-400 font-normal font-mono text-[11px]">
                                  · {formatTimeAgo(ans.createdAt, isVi)}
                                </span>
                              </div>
                              <div className="text-[11px] text-slate-500">
                                {ans.author.role} ·{' '}
                                <span className="font-mono font-semibold text-slate-700">
                                  {ans.author.reputation || 1} rep
                                </span>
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
                                  onClick={() => {
                                    setCommentTarget(null);
                                    setCommentBody('');
                                  }}
                                  className="px-2.5 py-1.5 rounded-lg text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                                >
                                  {isVi ? 'Hủy' : 'Cancel'}
                                </button>
                              </div>
                            </form>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                if (!requireLogin()) return;
                                setCommentTarget(ans.id);
                                setCommentBody('');
                              }}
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

            {/* Answer Composer (Protected by Google Sign-In) */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-slate-900">
                  {isVi ? 'Viết câu trả lời của bạn' : 'Your Answer'}
                </h3>
                {user && (
                  <button
                    type="button"
                    onClick={() => insertCodeTemplate(setAnswerBody)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition cursor-pointer"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>{isVi ? 'Chèn khung công thức / log' : 'Insert Formula / Code Block'}</span>
                  </button>
                )}
              </div>

              {!user ? (
                <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-3">
                  <p className="text-sm text-slate-600">
                    {isVi
                      ? 'Vui lòng đăng nhập bằng Google để trả lời câu hỏi và nhận điểm Reputation.'
                      : 'Sign in with Google to post your answer and earn community reputation.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setAuthModalOpen(true)}
                    className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shadow-2xs transition cursor-pointer"
                  >
                    <GoogleIcon />
                    <span>{isVi ? 'Đăng nhập bằng Google để trả lời' : 'Sign in with Google to Answer'}</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitAnswer} className="space-y-4">
                  <textarea
                    rows={5}
                    required
                    value={answerBody}
                    onChange={(e) => setAnswerBody(e.target.value)}
                    placeholder={
                      isVi
                        ? 'Chia sẻ cách xử lý chi tiết, thông số thực tế hoặc từng bước kiểm tra...'
                        : 'Share step-by-step diagnosis, benchmarks, or formulas...'
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-slate-900"
                  />

                  {answerError && (
                    <div className="px-3.5 py-2 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
                      {answerError}
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500">
                      {isVi
                        ? `Đang trả lời với tên ${user.name} (+10 rep/upvote, +15 rep khi được chấp nhận).`
                        : `Answering as ${user.name} (+10 rep/upvote, +15 rep if accepted).`}
                    </span>
                    <button
                      type="submit"
                      disabled={answerSubmitting}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition disabled:opacity-50 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>
                        {answerSubmitting
                          ? isVi ? 'Đang gửi...' : 'Posting...'
                          : isVi ? 'Đăng câu trả lời' : 'Post Your Answer'}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

        {askOpen && renderAskModal()}
        {authModalOpen && renderAuthModal()}
      </div>
    );
  }

  // ==================== MAIN COMMUNITY FEED VIEW ====================
  return (
    <div className="space-y-4">
      {renderMemberBar()}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main StackOverflow Feed */}
        <div className="lg:col-span-8 space-y-4">
          {/* Search + Filters */}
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
                      ? 'Tìm câu hỏi, case study (tROAS, AEM, AdMob, SKAN, Paywall...)...'
                      : 'Search questions & case studies (tROAS, AEM, AdMob, SKAN...)...'
                  }
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-slate-900 transition"
                />
              </div>

              <button
                type="button"
                onClick={() => openAskNewModal('question')}
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{isVi ? 'Đăng bài mới' : 'New Post'}</span>
              </button>
            </div>

            {/* Sort + Status Filters */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                {(
                  [
                    ['newest', isVi ? 'Mới nhất' : 'Newest'],
                    ['votes', isVi ? 'Nhiều Vote' : 'Top Voted'],
                    ['rating', isVi ? 'Đánh giá ★' : 'Top Rated'],
                    ['active', isVi ? 'Mới cập nhật' : 'Active'],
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
                    ['unanswered', isVi ? `Chờ trả lời (${stats.unansweredCount})` : `Unanswered (${stats.unansweredCount})`],
                    ['solved', isVi ? `Đã giải quyết (${stats.solvedCount})` : `Solved (${stats.solvedCount})`],
                    ...(user
                      ? ([['bookmarked', isVi ? `Đã lưu (${user.bookmarks.length})` : `Saved (${user.bookmarks.length})`]] as const)
                      : []),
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

            {/* PostType & Category Strip */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs pt-1.5 border-t border-slate-100">
              {(
                [
                  ['all', isVi ? 'Mọi loại bài' : 'All Posts'],
                  ['question', isVi ? 'Câu hỏi' : 'Questions'],
                  ['discussion', isVi ? 'Case Study' : 'Case Studies'],
                ] as const
              ).map(([pt, label]) => (
                <button
                  key={pt}
                  type="button"
                  onClick={() => setPostTypeFilter(pt)}
                  className={`px-2 py-0.5 rounded font-medium transition cursor-pointer ${
                    postTypeFilter === pt
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {label}
                </button>
              ))}

              <span className="text-slate-300 mx-0.5">·</span>

              <button
                type="button"
                onClick={() => setCategory('all')}
                className={`px-2 py-0.5 rounded font-medium transition cursor-pointer ${
                  category === 'all' ? 'bg-slate-100 text-slate-900 font-semibold' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {isVi ? 'Mọi chuyên mục' : 'All Categories'}
              </button>
              {(Object.keys(KB_CATEGORIES) as KbCategory[]).map((catKey) => (
                <button
                  key={catKey}
                  type="button"
                  onClick={() => setCategory(catKey)}
                  className={`px-2 py-0.5 rounded font-medium transition cursor-pointer ${
                    category === catKey ? 'bg-slate-100 text-slate-900 font-semibold' : 'text-slate-500 hover:text-slate-900'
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

          {/* Feed Cards */}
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
              {isVi ? 'Đang tải danh sách cộng đồng...' : 'Loading community posts...'}
            </div>
          ) : questions.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-3">
              <p className="text-sm text-slate-500">
                {isVi ? 'Chưa có bài viết nào khớp bộ lọc hiện tại.' : 'No posts matched your filter.'}
              </p>
              <button
                type="button"
                onClick={() => openAskNewModal('question')}
                className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
              >
                + {isVi ? 'Đăng bài đầu tiên' : 'Create First Post'}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {questions.map((q) => (
                <article
                  key={q.id}
                  className="rounded-2xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm transition p-4 sm:p-5 flex flex-col sm:flex-row gap-4"
                >
                  {/* StackOverflow Left Metrics */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-start sm:justify-center gap-2.5 sm:gap-1.5 sm:w-28 shrink-0 text-xs">
                    <button
                      type="button"
                      onClick={() => handleVoteQuestion(q.id, 1)}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono font-bold transition cursor-pointer ${
                        q.userVote === 1 ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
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

                    <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500">
                      {q.ratingCount > 0 && (
                        <span className="inline-flex items-center gap-0.5 text-amber-600 font-semibold">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <span>{q.ratingAvg.toFixed(1)}</span>
                        </span>
                      )}
                      <span className="text-slate-400">{q.views} {isVi ? 'xem' : 'views'}</span>
                    </div>
                  </div>

                  {/* Right Body */}
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      {q.postType === 'discussion' && (
                        <span className="px-2 py-0.5 rounded bg-slate-900 text-white font-semibold">
                          Case Study
                        </span>
                      )}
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
                      <button
                        type="button"
                        onClick={() => handleToggleBookmark(q.id)}
                        title={isVi ? 'Lưu bài viết' : 'Bookmark'}
                        className={`ml-auto p-1 rounded transition cursor-pointer ${
                          q.bookmarked ? 'text-slate-900' : 'text-slate-300 hover:text-slate-600'
                        }`}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${q.bookmarked ? 'fill-current' : ''}`} />
                      </button>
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
                        <AvatarBadge author={q.author} size="sm" />
                        <span className="font-semibold text-slate-800">{q.author.name}</span>
                        <span className="hidden sm:inline px-1.5 rounded bg-slate-100 text-slate-600">
                          {q.author.role}
                        </span>
                        <span className="font-mono text-slate-400">{formatTimeAgo(q.createdAt, isVi)}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <aside className="lg:col-span-4 space-y-4">
          {/* Live Stats */}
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
                <div className="text-[11px] text-slate-500">{isVi ? 'Bài viết & Hỏi đáp' : 'Posts & Q&A'}</div>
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
                <span>{isVi ? 'Bảng xếp hạng Thành viên' : 'Top Contributors'}</span>
              </h3>
              <div className="space-y-2.5">
                {topContributors.map((c, i) => (
                  <div key={c.name + i} className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-5 text-center font-mono font-bold text-slate-400">#{i + 1}</span>
                      <AvatarBadge author={c} />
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
                <span>{isVi ? 'Chủ đề nổi bật' : 'Popular Tags'}</span>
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

          {/* Quick Rules */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-slate-700" />
              <span>{isVi ? 'Hệ thống điểm Reputation' : 'Reputation System'}</span>
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-600">
              <li className="flex justify-between">
                <span>{isVi ? 'Được tác giả chấp nhận giải pháp ✔' : 'Answer accepted by author ✔'}</span>
                <strong className="font-mono text-emerald-700">+15 rep</strong>
              </li>
              <li className="flex justify-between">
                <span>{isVi ? 'Mỗi lượt Upvote câu trả lời' : 'Answer upvoted'}</span>
                <strong className="font-mono text-slate-900">+10 rep</strong>
              </li>
              <li className="flex justify-between">
                <span>{isVi ? 'Mỗi lượt Upvote bài viết / câu hỏi' : 'Post / Question upvoted'}</span>
                <strong className="font-mono text-slate-900">+5 rep</strong>
              </li>
              <li className="flex justify-between">
                <span>{isVi ? 'Bài viết nhận đánh giá 4–5 sao ★' : 'Post rated 4–5 stars ★'}</span>
                <strong className="font-mono text-amber-600">+2 rep</strong>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      {askOpen && renderAskModal()}
      {authModalOpen && renderAuthModal()}
    </div>
  );
}
