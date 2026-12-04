export type UaGuideCategory =
  | 'ua-strategy'
  | 'ad-networks'
  | 'attribution-skan'
  | 'creative-aso'
  | 'monetization-pnl';

export interface GuideSubSection {
  h3: string;
  body: string;
  bullets?: string[];
  formula?: string;
}

export interface GuideSection {
  h2: string;
  intro: string;
  subsections?: GuideSubSection[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface LocalizedUaGuide {
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  keyTakeaways: string[];
  sections: GuideSection[];
  mistakesTitle: string;
  commonMistakes: string[];
  faqs: Array<{ q: string; a: string }>;
  conclusion: string;
}

export interface UaSeoGuide {
  slug: string;
  category: UaGuideCategory;
  readingMinutes: number;
  publishedAt: string;
  updatedAt: string;
  primaryKeyword: { en: string; vi: string };
  keywords: { en: string[]; vi: string[] };
  relatedLessonId: string;
  relatedTab?: 'ua-academy' | 'meta-sim' | 'gads-sim' | 'tiktok-sim' | 'mmp-sim' | 'aso';
  relatedKbSlugs: string[];
  en: LocalizedUaGuide;
  vi: LocalizedUaGuide;
}

export const UA_GUIDE_CATEGORIES: Record<UaGuideCategory, { en: string; vi: string }> = {
  'ua-strategy': { en: 'UA Strategy & Economics', vi: 'Chiến lược UA & Unit Economics' },
  'ad-networks': { en: 'Google, Meta & TikTok Ads', vi: 'Google, Meta & TikTok Ads' },
  'attribution-skan': { en: 'MMP & iOS SKAN 4.0', vi: 'MMP & iOS SKAN 4.0' },
  'creative-aso': { en: 'Creative & Store ASO', vi: 'Creative & Tối ưu ASO' },
  'monetization-pnl': { en: 'Mediation & Studio P&L', vi: 'Mediation & P&L Studio' },
};
