'use client';

import React, { useState } from 'react';
import { Heart, Globe, Sparkles, Mail, CheckCircle2, Info, ArrowUpRight } from 'lucide-react';
import { DONATE_CONFIG, type UaLocale } from '@/data/uaCourseConfig';

interface UaGlobalDonateProps {
  locale: UaLocale;
  compact?: boolean;
}

export function UaGlobalDonate({ locale, compact = false }: UaGlobalDonateProps) {
  const [selectedTierId, setSelectedTierId] = useState<string>('scholar');
  const [customUsd, setCustomUsd] = useState<string>('25');
  const [currencyMode, setCurrencyMode] = useState<'USD' | 'VND'>(locale === 'vi' ? 'VND' : 'USD');
  const [pledgeSubmitted, setPledgeSubmitted] = useState(false);

  const isVi = locale === 'vi';
  const activeTier = DONATE_CONFIG.tiers.find((t) => t.id === selectedTierId) || DONATE_CONFIG.tiers[1];

  const handleTierAction = () => {
    setPledgeSubmitted(true);
  };

  return (
    <section
      aria-label={isVi ? 'Ủng hộ khóa học UA toàn cầu' : 'Support UA Growth Academy Globally'}
      className={`rounded-3xl border border-amber-500/25 bg-gradient-to-br from-[#0e0f14] via-[#10121a] to-[#0a0b10] ${
        compact ? 'p-6' : 'p-7 sm:p-10'
      } shadow-2xl space-y-6 relative overflow-hidden`}
    >
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-amber-500/10 blur-[90px] pointer-events-none" />

      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-4 relative z-10">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-bold tracking-wide">
            <Heart className="w-3.5 h-3.5 text-amber-400" />
            <span>{isVi ? 'TÀI TRỢ & ỦNG HỘ TOÀN CẦU' : 'GLOBAL COURSE SPONSORSHIP'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            {isVi
              ? 'Giữ khóa học UA & trình giả lập Ads 1:1 miễn phí mãi mãi'
              : 'Keep UA Growth Academy & 1:1 Ads Simulators 100% Free Worldwide'}
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            {isVi
              ? 'Toàn bộ giáo trình 7 chuyên đề, bộ giả lập Google/Meta/TikTok/MMP và công cụ nghiên cứu từ khóa ASO được AI Software Studio cung cấp miễn phí cho cộng đồng mobile marketer Việt Nam và quốc tế.'
              : 'All 7 modules, 1:1 Google/Meta/TikTok/MMP interactive sandboxes, and our ASO Keyword Sniper are maintained by AI Software Studio as an open community resource.'}
          </p>
        </div>

        {/* Regional Currency Switcher */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setCurrencyMode('USD')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5 ${
              currencyMode === 'USD'
                ? 'bg-amber-500 text-slate-950 font-bold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Global (USD)</span>
          </button>
          <button
            type="button"
            onClick={() => setCurrencyMode('VND')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              currencyMode === 'VND'
                ? 'bg-amber-500 text-slate-950 font-bold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>Việt Nam (VNĐ)</span>
          </button>
        </div>
      </div>

      {/* Tiers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3.5 relative z-10">
        {DONATE_CONFIG.tiers.map((tier) => {
          const isSelected = selectedTierId === tier.id;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => {
                setSelectedTierId(tier.id);
                setPledgeSubmitted(false);
              }}
              className={`text-left p-4 rounded-2xl border transition cursor-pointer flex flex-col justify-between gap-3 ${
                isSelected
                  ? 'bg-amber-500/15 border-amber-400 shadow-lg shadow-amber-500/10'
                  : 'bg-white/[0.03] border-white/10 hover:border-white/25 hover:bg-white/[0.05]'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/10 text-amber-300">
                    {tier.badge[locale]}
                  </span>
                  {isSelected && <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />}
                </div>
                <div className="text-2xl font-extrabold text-white font-mono">
                  {currencyMode === 'USD'
                    ? `$${tier.amountUsd}`
                    : `${tier.amountVnd.toLocaleString('vi-VN')}₫`}
                </div>
                <div className="text-sm font-bold text-slate-100">{tier.label[locale]}</div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{tier.impact[locale]}</p>
            </button>
          );
        })}

        {/* Custom Amount Card */}
        <div
          onClick={() => {
            setSelectedTierId('custom');
            setPledgeSubmitted(false);
          }}
          className={`p-4 rounded-2xl border transition cursor-pointer flex flex-col justify-between gap-3 ${
            selectedTierId === 'custom'
              ? 'bg-amber-500/15 border-amber-400 shadow-lg shadow-amber-500/10'
              : 'bg-white/[0.03] border-white/10 hover:border-white/25 hover:bg-white/[0.05]'
          }`}
        >
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/10 text-blue-300">
              {isVi ? 'Tùy chọn' : 'Custom'}
            </span>
            <div className="flex items-center gap-1.5 pt-1">
              <span className="text-lg font-bold text-slate-300 font-mono">
                {currencyMode === 'USD' ? '$' : '₫'}
              </span>
              <input
                type="number"
                min={1}
                value={customUsd}
                onChange={(e) => {
                  setSelectedTierId('custom');
                  setCustomUsd(e.target.value);
                  setPledgeSubmitted(false);
                }}
                aria-label={isVi ? 'Số tiền ủng hộ tùy chọn' : 'Custom contribution amount'}
                className="w-full px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/15 text-white font-mono text-base font-bold focus:outline-none focus:border-amber-400"
              />
            </div>
            <div className="text-sm font-bold text-slate-100">
              {isVi ? 'Mức đóng góp tự chọn' : 'Custom Support Amount'}
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isVi
              ? 'Dành cho cá nhân hoặc studio muốn đồng hành dài hạn cùng đội ngũ.'
              : 'For learners or mobile studios sponsoring ongoing simulator & KB development.'}
          </p>
        </div>
      </div>

      {/* Checkout / Honest Pending Status Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
        {DONATE_CONFIG.isConfigured ? (
          <div className="text-xs text-slate-300">
            {isVi ? 'Hỗ trợ Visa/Mastercard, PayPal & VietQR.' : 'Supports Cards, PayPal & regional bank transfer.'}
          </div>
        ) : (
          <div className="flex items-start gap-3 text-xs text-slate-300 max-w-2xl">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1 leading-relaxed">
              <div className="font-bold text-white">
                {isVi
                  ? 'Cổng thanh toán Donate toàn cầu đang được chủ sở hữu hoàn thiện cấu hình'
                  : 'Global payment gateways are currently being configured by the Studio owner'}
              </div>
              <p className="text-slate-400">
                {isVi
                  ? `Các nút thanh toán quốc tế (Stripe / PayPal / VietQR) sẽ sớm kích hoạt trực tiếp tại đây. Để tài trợ doanh nghiệp hoặc liên hệ đóng góp ngay, vui lòng nhắn qua email ${DONATE_CONFIG.contactEmail}.`
                  : `Direct international checkout links (Cards / PayPal / Buy Me a Coffee / regional transfers) will go live here once verified by AI Software Studio. For studio sponsorships or direct inquiries, contact ${DONATE_CONFIG.contactEmail}.`}
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleTierAction}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-bold text-xs flex items-center gap-2 transition shadow-lg shadow-amber-500/20 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {isVi
                ? `Chọn gói ${
                    selectedTierId === 'custom'
                      ? `${customUsd || 0} ${currencyMode}`
                      : currencyMode === 'USD'
                      ? `$${activeTier.amountUsd}`
                      : `${activeTier.amountVnd.toLocaleString('vi-VN')}₫`
                  }`
                : `Select ${
                    selectedTierId === 'custom'
                      ? `${currencyMode === 'USD' ? '$' : ''}${customUsd || 0}`
                      : currencyMode === 'USD'
                      ? `$${activeTier.amountUsd}`
                      : `${activeTier.amountVnd.toLocaleString('en-US')} VND`
                  } Tier`}
            </span>
          </button>
          <a
            href={`mailto:${DONATE_CONFIG.contactEmail}?subject=${encodeURIComponent(
              `[UA Academy Sponsorship] ${selectedTierId.toUpperCase()} (${currencyMode})`
            )}`}
            className="px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition"
          >
            <Mail className="w-3.5 h-3.5 text-blue-400" />
            <span>{isVi ? 'Liên hệ Studio' : 'Contact Studio'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {pledgeSubmitted && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-200 flex items-center gap-2.5 relative z-10">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            {isVi
              ? `Cảm ơn bạn đã chọn gói ${activeTier.label.vi}! Cổng thanh toán trực tuyến sẽ mở ngay khi chủ sở hữu cập nhật thông tin tài khoản, hoặc bạn có thể gửi email đến ${DONATE_CONFIG.contactEmail} để nhận hướng dẫn tài trợ trực tiếp.`
              : `Thank you for selecting the ${activeTier.label.en} tier! Online checkout links will appear automatically once the Studio owner connects verified payout credentials, or reach us at ${DONATE_CONFIG.contactEmail}.`}
          </span>
        </div>
      )}
    </section>
  );
}
