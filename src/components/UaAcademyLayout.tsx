'use client';

import React from 'react';
import Link from 'next/link';
import type { UaLocale } from '@/data/uaCourseConfig';

interface UaAcademyLayoutProps {
  locale: UaLocale;
  activeSection: 'guides' | 'kb' | 'donate';
  enHref: string;
  viHref: string;
  children: React.ReactNode;
}

export function UaAcademyLayout({
  locale,
  activeSection,
  enHref,
  viHref,
  children,
}: UaAcademyLayoutProps) {
  const isVi = locale === 'vi';
  const courseHref = isVi ? '/ua-marketing-course/vi' : '/ua-marketing-course';
  const guidesHref = isVi ? '/ua-marketing-course/vi/guides' : '/ua-marketing-course/guides';
  const kbHref = isVi ? '/ua-marketing-course/vi/kb' : '/ua-marketing-course/kb';

  const setLocaleCookie = (nextLocale: UaLocale) => {
    try {
      document.cookie = `ua_locale=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    } catch {
      // ignore
    }
  };

  const navLinkClass = (active: boolean) =>
    active
      ? 'px-2.5 py-1 rounded-md bg-slate-900 text-white font-semibold transition whitespace-nowrap'
      : 'px-2.5 py-1 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 font-medium transition whitespace-nowrap';

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans antialiased">
      {/* Clean Minimal White Header matching /ua-marketing-course */}
      <header className="sticky top-0 z-50 bg-white">
        <div className="bg-white border-b border-slate-200">
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-3">
            {/* Left: Brand + Plain Links */}
            <div className="flex items-center gap-2.5 min-w-0">
              <a href={courseHref} className="flex items-center gap-2 min-w-0 shrink-0">
                <div className="w-7 h-7 rounded-md bg-slate-900 flex items-center justify-center text-white font-bold text-[11px] tracking-tight shrink-0">
                  UA
                </div>
                <span className="text-[14px] sm:text-[15px] font-bold tracking-tight text-slate-900 truncate">
                  UA Growth Academy
                </span>
              </a>

              <nav className="hidden md:flex items-center gap-1 border-l border-slate-200 pl-3 text-xs">
                <Link
                  href="/"
                  className="px-2.5 py-1 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 font-medium transition whitespace-nowrap"
                >
                  AI Software Studio
                </Link>
                <a
                  href={courseHref}
                  className="px-2.5 py-1 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 font-medium transition whitespace-nowrap"
                >
                  {isVi ? 'Khóa học UA' : 'Curriculum'}
                </a>
                <Link href={guidesHref} className={navLinkClass(activeSection === 'guides')}>
                  {isVi ? 'Tài liệu UA' : 'UA Playbooks'}
                </Link>
                <Link href={kbHref} className={navLinkClass(activeSection === 'kb')}>
                  {isVi ? 'Hỏi đáp & Xử lý lỗi' : 'Help & Q&A'}
                </Link>
              </nav>
            </div>

            {/* Right: EN | VI Switcher + Open Academy CTA */}
            <div className="flex items-center gap-2 shrink-0">
              <div
                className="flex items-center gap-0.5 p-0.5 rounded-md bg-slate-100 border border-slate-200"
                role="group"
                aria-label="Language"
              >
                <Link
                  href={enHref}
                  onClick={() => setLocaleCookie('en')}
                  className={`px-2 py-0.5 rounded text-[11px] transition ${
                    locale === 'en'
                      ? 'bg-white text-slate-900 font-semibold shadow-sm'
                      : 'text-slate-500 hover:text-slate-900 font-medium'
                  }`}
                >
                  EN
                </Link>
                <Link
                  href={viHref}
                  onClick={() => setLocaleCookie('vi')}
                  className={`px-2 py-0.5 rounded text-[11px] transition ${
                    locale === 'vi'
                      ? 'bg-white text-slate-900 font-semibold shadow-sm'
                      : 'text-slate-500 hover:text-slate-900 font-medium'
                  }`}
                >
                  VI
                </Link>
              </div>

              <a
                href={courseHref}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition whitespace-nowrap"
              >
                <span>{isVi ? 'Mở Khóa học & Giả lập' : 'Open Academy & Labs'}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Secondary Row */}
        <div className="md:hidden bg-slate-50 border-b border-slate-200">
          <div className="w-full px-4 py-1.5 flex items-center gap-1.5 overflow-x-auto text-xs">
            <a
              href={courseHref}
              className="px-2.5 py-1 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 font-medium transition whitespace-nowrap shrink-0"
            >
              {isVi ? 'Khóa học UA' : 'Curriculum'}
            </a>
            <Link href={guidesHref} className={`${navLinkClass(activeSection === 'guides')} shrink-0`}>
              {isVi ? 'Tài liệu UA' : 'UA Playbooks'}
            </Link>
            <Link href={kbHref} className={`${navLinkClass(activeSection === 'kb')} shrink-0`}>
              {isVi ? 'Hỏi đáp & Xử lý lỗi' : 'Help & Q&A'}
            </Link>
            <Link
              href="/"
              className="px-2.5 py-1 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 font-medium transition whitespace-nowrap shrink-0"
            >
              AI Software Studio
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 w-full">{children}</div>

      {/* Minimal Light Footer */}
      <footer className="w-full bg-white border-t border-slate-200 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded bg-slate-900 text-white font-bold text-[9px] flex items-center justify-center">
              UA
            </span>
            <span className="font-semibold text-slate-700">AI Software Studio</span>
            <span>·</span>
            <span>© {new Date().getFullYear()} All rights reserved.</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 font-medium">
            <Link href="/" className="hover:text-slate-900 transition">
              Studio Home
            </Link>
            <a href={courseHref} className="hover:text-slate-900 transition">
              {isVi ? 'Khóa học UA' : 'UA Academy'}
            </a>
            <Link href={guidesHref} className="hover:text-slate-900 transition">
              {isVi ? 'Tài liệu UA' : 'UA Playbooks'}
            </Link>
            <Link href={kbHref} className="hover:text-slate-900 transition">
              {isVi ? 'Hỏi đáp & Xử lý lỗi' : 'Help & Q&A'}
            </Link>
            <Link href="/privacy-policy" className="hover:text-slate-900 transition">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
