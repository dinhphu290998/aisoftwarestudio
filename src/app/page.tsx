import React from "react";
import Link from "next/link";
import { 
  ArrowDown, 
  ArrowRight, 
  Star, 
  Download, 
  Layers
} from "lucide-react";
import { getAllStudioApps, type AppData } from "@/lib/playstore";
import { Portfolio } from "@/components/Portfolio";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Contact } from "@/components/Contact";
import { InteractiveBackground } from "@/components/InteractiveBackground";

// Cache for 60 seconds to ensure fresh data
export const revalidate = 60;

export const metadata = {
  title: "AI Software Studio | Premium Mobile App Development",
  description: "Pioneering high-performance mobile applications, AI-powered utilities, and scalable digital experiences serving 10M+ global users.",
  alternates: {
    canonical: "https://aisoftwarestudio.co",
  },
};

export default async function Home() {
  const allApps: AppData[] = await getAllStudioApps();

  return (
    <main className="min-h-screen bg-transparent text-slate-50 selection:bg-blue-500/30 flex flex-col items-center overflow-x-hidden font-sans">
      
      {/* High-Performance Lightweight Ambient Background */}
      <InteractiveBackground />

      {/* Floating Modern Glassmorphism Header */}
      <Header />

      {/* Hero Section */}
      <section className="w-full max-w-7xl px-6 pt-36 pb-20 min-h-[85vh] flex flex-col items-center justify-center text-center z-10 relative">
        
        {/* Modern Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-slate-300 text-xs md:text-sm font-semibold mb-8 backdrop-blur-xl shadow-lg shadow-black/50 hover:border-blue-500/30 transition-all">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-bold">
            AI Software Studio
          </span>
          <span className="text-slate-500">•</span>
          <span>10M+ Global Downloads</span>
        </div>
        
        {/* Hero Title */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight mb-8 leading-[1.08] max-w-5xl">
          Engineering the <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-300 to-emerald-400">
            Digital Frontier
          </span>
        </h1>

        {/* Hero Subtitle */}
        <p className="text-lg sm:text-xl md:text-2xl text-slate-400 max-w-3xl mb-12 leading-relaxed font-normal">
          We build high-performance mobile applications, intelligent AI utilities, and seamless multimedia experiences for millions of users worldwide.
        </p>
        
        {/* Hero Action CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <a 
            href="#portfolio"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            <span>Explore App Portfolio</span>
            <ArrowDown className="w-4 h-4" />
          </a>

          <Link
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            <Layers className="w-4 h-4 text-blue-400" />
            <span>Engineering Services</span>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </Link>
        </div>

        {/* Studio Metrics Stats Bar */}
        <div className="w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 p-4 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-xl">
          <div className="p-4 rounded-2xl bg-white/[0.02] text-center space-y-1">
            <div className="text-2xl md:text-3xl font-black text-white">10M+</div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Total Installs</div>
          </div>
          <div className="p-4 rounded-2xl bg-white/[0.02] text-center space-y-1">
            <div className="text-2xl md:text-3xl font-black text-amber-300 flex items-center justify-center gap-1">
              <span>4.8</span>
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
            </div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Average Rating</div>
          </div>
          <div className="p-4 rounded-2xl bg-white/[0.02] text-center space-y-1">
            <div className="text-2xl md:text-3xl font-black text-emerald-400">12+</div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Active Apps</div>
          </div>
          <div className="p-4 rounded-2xl bg-white/[0.02] text-center space-y-1">
            <div className="text-2xl md:text-3xl font-black text-blue-400">99.9%</div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Uptime SLA</div>
          </div>
        </div>

      </section>

      {/* Live Apps Portfolio Showcase */}
      <section id="portfolio" className="w-full max-w-7xl px-6 py-24 z-10 relative border-t border-white/5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold">
              <Download className="w-3.5 h-3.5" />
              <span>Production Google Play Releases</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
              Our Application <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">Portfolio</span>
            </h2>
            <p className="text-slate-400 text-sm md:text-base max-w-2xl leading-relaxed">
              Explore our fleet of mobile apps across streaming, video tools, short drama entertainment, and daily utilities.
            </p>
          </div>
        </div>

        <Portfolio apps={allApps} />
      </section>

      {/* Contact Section */}
      <Contact />

      {/* Global Footer */}
      <Footer />

    </main>
  );
}
