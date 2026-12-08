'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, Coffee, CreditCard, QrCode, Copy, Check, Mail, ExternalLink, Wallet } from 'lucide-react';
import { DONATE_CONFIG, getVietQrImageUrl, hasAnyDonateChannel, type UaLocale } from '@/data/uaCourseConfig';

interface UaGlobalDonateProps {
  locale: UaLocale;
  compact?: boolean;
  variant?: 'full' | 'compact' | 'sidebar';
}

export function UaGlobalDonate({ locale, compact = false, variant }: UaGlobalDonateProps) {
  const mode = variant || (compact ? 'compact' : 'full');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const isVi = locale === 'vi';
  const vietQrUrl = getVietQrImageUrl();
  const isConfigured = hasAnyDonateChannel();
  const donateHref = isVi ? '/ua-marketing-course/vi/donate' : '/ua-marketing-course/donate';

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  // Clean Light Right Sidebar Card (Ko-fi + VietQR)
  if (mode === 'sidebar') {
    return (
      <section
        aria-label={isVi ? 'Ủng hộ khóa học UA' : 'Support UA Growth Academy'}
        className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm"
      >
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-semibold uppercase tracking-wider">
            <Heart className="w-3 h-3 text-rose-500" />
            <span>{isVi ? 'Tài trợ khóa học miễn phí' : 'Support Free UA Academy'}</span>
          </div>
          <h3 className="text-base font-bold text-slate-900 leading-snug pt-0.5">
            {isVi ? 'Mời đội ngũ 1 ly cà phê' : 'Buy the Team a Coffee'}
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            {isVi
              ? 'Giúp AI Software Studio duy trì server, giả lập Ads 1:1 và tài liệu UA miễn phí 100%.'
              : 'Help keep all 29 UA lessons, 1:1 Ads simulators & playbooks 100% free worldwide.'}
          </p>
        </div>

        {/* Global 1-Click Ko-fi / PayPal */}
        <div className="space-y-2">
          {DONATE_CONFIG.kofiUrl && (
            <a
              href={DONATE_CONFIG.kofiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs flex items-center justify-center gap-2 transition"
            >
              <Coffee className="w-4 h-4" />
              <span>{isVi ? 'Tài trợ quốc tế qua Ko-fi' : 'Support on Ko-fi (Card / PayPal)'}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
          )}
          {DONATE_CONFIG.buyMeACoffeeUrl && (
            <a
              href={DONATE_CONFIG.buyMeACoffeeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold text-xs flex items-center justify-center gap-2 transition"
            >
              <Coffee className="w-4 h-4" />
              <span>Buy Me a Coffee</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          {DONATE_CONFIG.paypalMeUrl && (
            <a
              href={DONATE_CONFIG.paypalMeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-lg bg-[#0070ba] hover:bg-[#005ea6] text-white font-semibold text-xs flex items-center justify-center gap-2 transition"
            >
              <CreditCard className="w-4 h-4" />
              <span>Donate with PayPal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        {/* Vietnam VietQR Compact Card */}
        {vietQrUrl && (
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700 uppercase tracking-wider">
              <span className="inline-flex items-center gap-1.5">
                <QrCode className="w-3.5 h-3.5 text-slate-600" />
                <span>{isVi ? 'VietQR (Việt Nam)' : 'Vietnam Bank (VietQR)'}</span>
              </span>
              <span className="text-slate-500 font-mono">{DONATE_CONFIG.vietQr.bankName}</span>
            </div>

            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={vietQrUrl}
                alt={`VietQR ${DONATE_CONFIG.vietQr.bankName}`}
                className="w-24 h-24 rounded-lg bg-white p-1 border border-slate-200 object-contain shrink-0"
              />
              <div className="space-y-1.5 min-w-0 flex-1 text-xs">
                <div className="font-bold text-slate-900 truncate">{DONATE_CONFIG.vietQr.accountName}</div>
                <code className="block font-mono text-xs font-bold text-slate-800 tracking-tight">
                  {DONATE_CONFIG.vietQr.accountNo}
                </code>
                <button
                  type="button"
                  onClick={() => handleCopy('sidebar-bank', DONATE_CONFIG.vietQr.accountNo)}
                  className="px-2.5 py-1 rounded-md bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold text-[11px] inline-flex items-center gap-1 cursor-pointer transition"
                >
                  {copiedField === 'sidebar-bank' ? (
                    <Check className="w-3 h-3 text-emerald-600" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  <span>{copiedField === 'sidebar-bank' ? (isVi ? 'Đã chép STK' : 'Copied!') : (isVi ? 'Copy STK' : 'Copy Account')}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        <Link
          href={donateHref}
          className="block text-center text-[11px] text-slate-600 hover:text-slate-900 font-semibold underline underline-offset-2"
        >
          {isVi ? 'Xem trang Tài trợ đầy đủ →' : 'View Full Support & Sponsorship Page →'}
        </Link>
      </section>
    );
  }

  // Clean 1-row bar for bottom of articles
  if (mode === 'compact') {
    return (
      <section
        aria-label={isVi ? 'Ủng hộ khóa học UA' : 'Support UA Academy'}
        className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm"
      >
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-slate-700 text-xs font-bold uppercase tracking-wider">
            <Heart className="w-3.5 h-3.5 text-rose-500" />
            <span>{isVi ? 'Đồng hành cùng dự án (Tự nguyện)' : 'Support Free UA Resources'}</span>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            {isVi
              ? 'Thấy tài liệu & giả lập Ads hữu ích? Mời đội ngũ 1 ly cà phê để duy trì server miễn phí 100%.'
              : 'Find these playbooks & 1:1 Ads simulators helpful? Buy the team a coffee to keep everything 100% free.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {DONATE_CONFIG.buyMeACoffeeUrl && (
            <a
              href={DONATE_CONFIG.buyMeACoffeeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs inline-flex items-center gap-1.5 transition"
            >
              <Coffee className="w-3.5 h-3.5" />
              <span>Buy Me a Coffee</span>
            </a>
          )}
          {DONATE_CONFIG.kofiUrl && (
            <a
              href={DONATE_CONFIG.kofiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs inline-flex items-center gap-1.5 transition"
            >
              <Coffee className="w-3.5 h-3.5" />
              <span>Support on Ko-fi</span>
            </a>
          )}
          {DONATE_CONFIG.paypalMeUrl && (
            <a
              href={DONATE_CONFIG.paypalMeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-[#0070ba] hover:bg-[#005ea6] text-white font-semibold text-xs inline-flex items-center gap-1.5 transition"
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>PayPal</span>
            </a>
          )}
          <Link
            href={donateHref}
            className="px-4 py-2 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold text-xs inline-flex items-center gap-1.5 transition"
          >
            <QrCode className="w-3.5 h-3.5 text-slate-600" />
            <span>{isVi ? 'Tài trợ / VietQR' : 'Sponsor / VietQR'}</span>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label={isVi ? 'Ủng hộ khóa học UA' : 'Support UA Growth Academy'}
      className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-9 shadow-sm space-y-7"
    >
      {/* Clean Header */}
      <div className="space-y-2.5 max-w-2xl">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold uppercase tracking-wider">
          <Heart className="w-3.5 h-3.5 text-rose-500" />
          <span>{isVi ? 'ĐÓNG GÓP TỰ NGUYỆN' : 'VOLUNTARY SUPPORT'}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          {isVi ? 'Mời đội ngũ 1 ly cà phê' : 'Buy the Team a Coffee'}
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          {isVi
            ? 'Toàn bộ khóa học UA, trình giả lập 1:1 Google/Meta/TikTok/MMP và kho tài liệu đều miễn phí 100%. Mọi đóng góp của bạn đều dùng để duy trì server và cập nhật bài học mới.'
            : 'All UA Growth Academy lessons, 1:1 Ads Manager sandboxes, AppStore Spy tools, and playbooks are 100% free with zero paywalls. Any voluntary tip helps cover server costs and new bilingual updates.'}
        </p>
      </div>

      {/* Simple 2-Column Direct Channels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Global Panel */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
              {isVi ? 'Quốc tế (Visa / Mastercard / PayPal)' : 'International (Card / Apple Pay / PayPal)'}
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isVi
                ? 'Hỗ trợ thanh toán nhanh toàn cầu chỉ với 1 chạm, không cần tạo tài khoản.'
                : 'Fast 1-click worldwide support via card, Apple Pay, Google Pay, or PayPal.'}
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            {DONATE_CONFIG.buyMeACoffeeUrl && (
              <a
                href={DONATE_CONFIG.buyMeACoffeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
              >
                <Coffee className="w-4 h-4" />
                <span>Buy Me a Coffee</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-75" />
              </a>
            )}

            {DONATE_CONFIG.kofiUrl && (
              <a
                href={DONATE_CONFIG.kofiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
              >
                <Coffee className="w-4 h-4" />
                <span>Support on Ko-fi</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
            )}

            {DONATE_CONFIG.paypalMeUrl && (
              <a
                href={DONATE_CONFIG.paypalMeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-4 py-3 rounded-xl bg-[#0070ba] hover:bg-[#005ea6] text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
              >
                <CreditCard className="w-4 h-4" />
                <span>Donate with PayPal</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
            )}

            {!DONATE_CONFIG.buyMeACoffeeUrl && !DONATE_CONFIG.kofiUrl && !DONATE_CONFIG.paypalMeUrl && (
              <div className="p-4 rounded-xl bg-white border border-dashed border-slate-300 text-xs text-slate-600 space-y-2.5">
                <p>
                  {isVi
                    ? 'Link Buy Me a Coffee / PayPal đang được cập nhật. Bạn có thể liên hệ trực tiếp để tài trợ doanh nghiệp hoặc nhận link ủng hộ:'
                    : 'Buy Me a Coffee / PayPal links are being connected. For studio sponsorships or direct support, reach us anytime:'}
                </p>
                <a
                  href={`mailto:${DONATE_CONFIG.contactEmail}?subject=${encodeURIComponent('Support UA Growth Academy')}`}
                  className="inline-flex items-center gap-1.5 text-slate-900 hover:text-blue-600 font-semibold"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{DONATE_CONFIG.contactEmail}</span>
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Vietnam VietQR Panel */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <QrCode className="w-3.5 h-3.5 text-slate-600" />
              <span>{isVi ? 'Chuyển khoản Việt Nam (VietQR 24/7)' : 'Vietnam Bank Transfer (VietQR)'}</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isVi
                ? 'Quét mã bằng ứng dụng ngân hàng bất kỳ hoặc sao chép số tài khoản bên dưới.'
                : 'Scan with any Vietnamese banking app or copy the account number below.'}
            </p>
          </div>

          {vietQrUrl ? (
            <div className="flex flex-col sm:flex-row items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={vietQrUrl}
                alt={`VietQR ${DONATE_CONFIG.vietQr.bankName}`}
                className="w-36 h-36 rounded-xl bg-white p-1.5 border border-slate-200 object-contain shrink-0"
              />
              <div className="space-y-2 text-xs w-full">
                <div>
                  <div className="text-slate-500">{isVi ? 'Ngân hàng' : 'Bank'}</div>
                  <div className="font-bold text-slate-900">{DONATE_CONFIG.vietQr.bankName || DONATE_CONFIG.vietQr.bankId}</div>
                </div>
                <div>
                  <div className="text-slate-500">{isVi ? 'Chủ tài khoản' : 'Account Holder'}</div>
                  <div className="font-bold text-slate-900">{DONATE_CONFIG.vietQr.accountName}</div>
                </div>
                <div>
                  <div className="text-slate-500">{isVi ? 'Số tài khoản' : 'Account Number'}</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <code className="font-mono text-sm font-bold text-slate-900">
                      {DONATE_CONFIG.vietQr.accountNo}
                    </code>
                    <button
                      type="button"
                      onClick={() => handleCopy('bank', DONATE_CONFIG.vietQr.accountNo)}
                      className="px-2 py-1 rounded-md bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 inline-flex items-center gap-1 cursor-pointer transition"
                    >
                      {copiedField === 'bank' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedField === 'bank' ? (isVi ? 'Đã chép' : 'Copied') : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-white border border-dashed border-slate-300 text-xs text-slate-600 space-y-2">
              <p>
                {isVi
                  ? 'Mã VietQR sẽ hiển thị tự động ngay khi chủ sở hữu điền Tên ngân hàng + Số tài khoản trong cấu hình.'
                  : 'VietQR code will appear here automatically once local bank details are added.'}
              </p>
              <a
                href={`mailto:${DONATE_CONFIG.contactEmail}?subject=${encodeURIComponent('Ủng hộ UA Growth Academy')}`}
                className="inline-flex items-center gap-1.5 text-slate-900 hover:text-blue-600 font-semibold"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{DONATE_CONFIG.contactEmail}</span>
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Optional Crypto Row */}
      {DONATE_CONFIG.usdtTrc20Address && (
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-600">
            <Wallet className="w-4 h-4 text-slate-700 shrink-0" />
            <span className="font-semibold text-slate-900">USDT (TRC20):</span>
            <code className="font-mono text-slate-800 break-all">{DONATE_CONFIG.usdtTrc20Address}</code>
          </div>
          <button
            type="button"
            onClick={() => handleCopy('usdt', DONATE_CONFIG.usdtTrc20Address)}
            className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-900 font-semibold inline-flex items-center gap-1.5 cursor-pointer transition"
          >
            {copiedField === 'usdt' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedField === 'usdt' ? (isVi ? 'Đã sao chép' : 'Copied') : (isVi ? 'Sao chép ví' : 'Copy Wallet')}</span>
          </button>
        </div>
      )}

      {/* Subtle Footer Note */}
      {!isConfigured && (
        <div className="text-xs text-slate-500 flex items-center justify-between flex-wrap gap-2 border-t border-slate-200 pt-4">
          <span>
            {isVi
              ? 'Đang mở hoàn toàn miễn phí — không bắt buộc đóng góp để học.'
              : '100% open access — no donation required to use any lesson or simulator.'}
          </span>
          <a href={`mailto:${DONATE_CONFIG.contactEmail}`} className="text-slate-700 hover:text-slate-900 underline">
            {DONATE_CONFIG.contactEmail}
          </a>
        </div>
      )}
    </section>
  );
}
