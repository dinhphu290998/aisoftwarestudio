export type UaLocale = 'en' | 'vi';

export interface DonateTier {
  id: string;
  amountUsd: number;
  amountVnd: number;
  label: { en: string; vi: string };
  badge: { en: string; vi: string };
  impact: { en: string; vi: string };
}

/**
 * Central configuration for Global Course Sponsorship & Donations.
 * Leave payout URLs / wallet strings empty until real verified endpoints are provided.
 */
export const DONATE_CONFIG = {
  isConfigured: false,
  contactEmail: 'aisoftwaresupport@gmail.com',
  channels: {
    stripePaymentLink: '',
    paypalMeUrl: '',
    buyMeACoffeeUrl: '',
    kofiUrl: '',
    vietQrBankInfo: '',
    usdtTrc20Address: '',
  },
  tiers: [
    {
      id: 'coffee',
      amountUsd: 5,
      amountVnd: 125000,
      label: { en: 'Buy Us a Coffee', vi: 'Mời đội ngũ 1 ly cà phê' },
      badge: { en: 'Supporter', vi: 'Ủng hộ viên' },
      impact: {
        en: 'Helps cover server uptime for the free ASO Sniper API & ad simulators.',
        vi: 'Góp phần duy trì server API cho công cụ ASO Sniper & hệ thống giả lập miễn phí.',
      },
    },
    {
      id: 'scholar',
      amountUsd: 15,
      amountVnd: 380000,
      label: { en: 'Sponsor a Module Update', vi: 'Tài trợ 1 chuyên đề mới' },
      badge: { en: 'Popular', vi: 'Phổ biến' },
      impact: {
        en: 'Funds new real-world UA troubleshooting guides, SKAN 4.0 labs & bilingual SEO articles.',
        vi: 'Tài trợ biên soạn thêm bài xử lý sự cố UA, lab SKAN 4.0 và tài liệu song ngữ.',
      },
    },
    {
      id: 'patron',
      amountUsd: 50,
      amountVnd: 1250000,
      label: { en: 'Studio Growth Patron', vi: 'Nhà bảo trợ Học viện' },
      badge: { en: 'Studio Sponsor', vi: 'Nhà bảo trợ' },
      impact: {
        en: 'Directly supports keeping all 22+ lessons, 1:1 ad consoles, and Q&A guides 100% free worldwide.',
        vi: 'Giúp toàn bộ 22+ bài học, trình giả lập 1:1 và kho tri thức QA luôn miễn phí 100% cho cộng đồng.',
      },
    },
  ] satisfies DonateTier[],
};

export const UA_SITE_URLS = {
  course: 'https://aisoftwarestudio.co/ua-marketing-course',
  kb: 'https://aisoftwarestudio.co/ua-marketing-course/kb',
  donate: 'https://aisoftwarestudio.co/ua-marketing-course/donate',
};
