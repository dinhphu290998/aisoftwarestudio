export type KbCategory =
  | 'google-ads'
  | 'meta-tiktok'
  | 'mmp-skan'
  | 'creative-aso'
  | 'monetization-pnl';

export type KbLevel = 'fresher' | 'junior' | 'advanced';

export interface LocalizedKbContent {
  title: string;
  summary: string;
  questionDetail: string;
  rootCauseTitle: string;
  rootCausePoints: string[];
  acceptedAnswerIntro: string;
  steps: Array<{
    title: string;
    detail: string;
    formulaOrCode?: string;
  }>;
  avoidMistakes: string[];
}

export interface UaKbArticle {
  slug: string;
  category: KbCategory;
  level: KbLevel;
  votes: number;
  viewsLabel: string;
  updatedAt: string;
  tags: string[];
  relatedLessonId?: string;
  relatedTab?: 'ua-academy' | 'meta-sim' | 'gads-sim' | 'tiktok-sim' | 'mmp-sim' | 'aso';
  en: LocalizedKbContent;
  vi: LocalizedKbContent;
}
