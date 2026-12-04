export type UaLocale = 'en' | 'vi';

/**
 * Simple, direct configuration for Course Donations & Sponsorships.
 * Fill in whichever payout links / bank details you use — empty channels are automatically hidden.
 */
export const DONATE_CONFIG = {
  contactEmail: 'aisoftwaresupport@gmail.com',
  // Global channels (paste your real URL to activate the button immediately)
  buyMeACoffeeUrl: '', // e.g. 'https://buymeacoffee.com/aisoftwarestudio'
  kofiUrl: '', // e.g. 'https://ko-fi.com/aisoftwarestudio'
  paypalMeUrl: '', // e.g. 'https://paypal.me/aisoftwarestudio'
  // Vietnam VietQR Bank Transfer (fill bankId, accountNo & accountName to auto-render VietQR)
  vietQr: {
    bankId: '', // e.g. 'MB', 'VCB', 'TCB', 'ACB', 'TPB', 'VPB', 'BIDV'
    bankName: '', // e.g. 'MB Bank'
    accountNo: '', // e.g. '0397460055'
    accountName: '', // e.g. 'NGUYEN DINH PHU'
    transferMemo: 'Ung ho UA Academy',
  },
  // Optional Crypto Wallet
  usdtTrc20Address: '',
};

export function hasAnyDonateChannel(): boolean {
  return Boolean(
    DONATE_CONFIG.buyMeACoffeeUrl ||
      DONATE_CONFIG.kofiUrl ||
      DONATE_CONFIG.paypalMeUrl ||
      (DONATE_CONFIG.vietQr.bankId && DONATE_CONFIG.vietQr.accountNo) ||
      DONATE_CONFIG.usdtTrc20Address
  );
}

export function getVietQrImageUrl(): string | null {
  const { bankId, accountNo, accountName, transferMemo } = DONATE_CONFIG.vietQr;
  if (!bankId || !accountNo) return null;
  const params = new URLSearchParams();
  if (transferMemo) params.set('addInfo', transferMemo);
  if (accountName) params.set('accountName', accountName);
  return `https://img.vietqr.io/image/${encodeURIComponent(bankId)}-${encodeURIComponent(accountNo)}-compact2.png?${params.toString()}`;
}

export const UA_SITE_URLS = {
  course: 'https://aisoftwarestudio.co/ua-marketing-course',
  courseVi: 'https://aisoftwarestudio.co/ua-marketing-course/vi',
  kb: 'https://aisoftwarestudio.co/ua-marketing-course/kb',
  kbVi: 'https://aisoftwarestudio.co/ua-marketing-course/vi/kb',
  guides: 'https://aisoftwarestudio.co/ua-marketing-course/guides',
  guidesVi: 'https://aisoftwarestudio.co/ua-marketing-course/vi/guides',
  donate: 'https://aisoftwarestudio.co/ua-marketing-course/donate',
  donateVi: 'https://aisoftwarestudio.co/ua-marketing-course/vi/donate',
  ogImage: 'https://aisoftwarestudio.co/og-ua-academy.png',
};
