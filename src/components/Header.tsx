"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { Menu, X, ArrowRight, Sparkles, BookOpen, GraduationCap, Terminal, ChevronDown } from "lucide-react";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [uaMenuOpen, setUaMenuOpen] = useState(false);
  const pathname = usePathname();
  const isUaActive = Boolean(pathname?.startsWith("/ua-marketing-course"));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus when pathname changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setUaMenuOpen(false);
  }, [pathname]);

  // Prevent background scroll when mobile menu drawer is open
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || mobileMenuOpen
          ? "bg-[#050505]/92 backdrop-blur-xl border-b border-white/10 py-3 sm:py-3.5 shadow-2xl shadow-black/80" 
          : "bg-transparent py-4 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center gap-3">
        {/* Brand Logo */}
        <Link href="/" className="hover:opacity-90 transition-opacity">
          <Logo />
        </Link>
        
        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md">
          <Link 
            href="/#portfolio" 
            className="px-5 py-2 rounded-full text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            Portfolio
          </Link>

          <Link 
            href="/services" 
            className={`px-5 py-2 rounded-full text-xs font-semibold transition-colors ${
              pathname === "/services" ? "bg-white/15 text-white" : "text-slate-300 hover:text-white hover:bg-white/10"
            }`}
          >
            Services
          </Link>

          <Link 
            href="/reviews" 
            className={`px-5 py-2 rounded-full text-xs font-semibold transition-colors flex items-center gap-1.5 ${
              pathname === "/reviews" || pathname === "/affiliate" ? "bg-amber-500/20 text-amber-300" : "text-slate-300 hover:text-white hover:bg-white/10"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Tech Reviews</span>
          </Link>

          <div
            className="relative group"
            onMouseEnter={() => setUaMenuOpen(true)}
            onMouseLeave={() => setUaMenuOpen(false)}
          >
            <a
              href="/ua-marketing-course"
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                isUaActive
                  ? "bg-emerald-500/20 text-emerald-300 font-bold"
                  : "text-emerald-300 hover:text-white hover:bg-emerald-500/20"
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
              <span>UA Academy</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-emerald-400/80 transition-transform duration-200 ${
                  uaMenuOpen ? "rotate-180" : ""
                }`}
              />
            </a>

            {/* Hover Dropdown Submenu */}
            <div
              className={`absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-64 transition-all duration-200 ${
                uaMenuOpen
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-1 pointer-events-none"
              }`}
            >
              <div className="p-2 rounded-2xl bg-[#0b0b0f]/95 border border-white/10 backdrop-blur-2xl shadow-2xl shadow-black/80 space-y-1">
                <a
                  href="/ua-marketing-course"
                  className="flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-emerald-500/15 transition-colors group/item"
                >
                  <GraduationCap className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white group-hover/item:text-emerald-300 transition-colors">
                      UA Growth Academy
                    </div>
                    <div className="text-[11px] text-slate-400 leading-snug">
                      Courses, AppStore Spy &amp; 1:1 Ads Simulators
                    </div>
                  </div>
                </a>

                <Link
                  href="/ua-marketing-course/guides"
                  className={`flex items-start gap-3 px-3 py-2.5 rounded-xl transition-colors group/item ${
                    pathname?.includes("/ua-marketing-course") && pathname?.includes("/guides")
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "hover:bg-white/10"
                  }`}
                >
                  <BookOpen className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-100 group-hover/item:text-emerald-300 transition-colors">
                      UA Guides
                    </div>
                    <div className="text-[11px] text-slate-400 leading-snug">
                      Deep-dive UA Playbooks (EN / VI)
                    </div>
                  </div>
                </Link>

                <Link
                  href="/ua-marketing-course/kb"
                  className={`flex items-start gap-3 px-3 py-2.5 rounded-xl transition-colors group/item ${
                    pathname?.includes("/ua-marketing-course") && pathname?.includes("/kb")
                      ? "bg-indigo-500/20 text-indigo-300"
                      : "hover:bg-white/10"
                  }`}
                >
                  <Terminal className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-100 group-hover/item:text-indigo-300 transition-colors">
                      UA Q&amp;A
                    </div>
                    <div className="text-[11px] text-slate-400 leading-snug">
                      Knowledge Base &amp; Troubleshooting
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          <Link 
            href="/about" 
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
              pathname === "/about" ? "bg-white/15 text-white" : "text-slate-300 hover:text-white hover:bg-white/10"
            }`}
          >
            About
          </Link>
        </nav>

        {/* Desktop Right CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/#contact"
            className="px-6 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-xs font-bold transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-1.5"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white transition-colors"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden w-full max-h-[calc(100dvh-4.25rem)] overflow-y-auto bg-[#0a0a0c]/98 border-b border-white/10 backdrop-blur-2xl px-4 sm:px-6 py-5 space-y-4 animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-2">
            <Link 
              href="/#portfolio" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl bg-white/[0.02] text-slate-200 text-sm font-semibold hover:bg-white/[0.06] transition-colors"
            >
              Apps Portfolio
            </Link>
            <Link 
              href="/reviews" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl bg-amber-500/10 text-amber-300 text-sm font-semibold flex items-center gap-2 hover:bg-amber-500/20 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Tech Hardware Reviews</span>
            </Link>
            <div className="rounded-xl bg-emerald-500/[0.07] border border-emerald-500/15 p-2 space-y-1.5">
              <a 
                href="/ua-marketing-course" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg bg-emerald-500/15 text-emerald-300 text-sm font-semibold flex items-center gap-2 hover:bg-emerald-500/25 transition-colors"
              >
                <GraduationCap className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>UA Academy (Course &amp; Simulators)</span>
              </a>
              <div className="pl-3 space-y-1 border-l border-emerald-500/20 ml-3">
                <Link 
                  href="/ua-marketing-course/guides" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-emerald-200/90 text-xs font-semibold flex items-center gap-2 hover:bg-emerald-500/15 transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>UA Guides (EN / VI)</span>
                </Link>
                <Link 
                  href="/ua-marketing-course/kb" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-indigo-300 text-xs font-semibold flex items-center gap-2 hover:bg-indigo-500/15 transition-colors"
                >
                  <Terminal className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>UA Q&amp;A &amp; Troubleshooting</span>
                </Link>
              </div>
            </div>
            <Link 
              href="/services" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl bg-white/[0.02] text-slate-200 text-sm font-semibold hover:bg-white/[0.06] transition-colors"
            >
              Development Services
            </Link>
            <Link 
              href="/about" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl bg-white/[0.02] text-slate-200 text-sm font-semibold hover:bg-white/[0.06] transition-colors"
            >
              About AI Software Studio
            </Link>
          </div>

          <div className="pt-2 border-t border-white/10">
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
            >
              <span>Contact Us / Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
