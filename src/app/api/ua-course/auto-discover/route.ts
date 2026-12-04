import { NextRequest, NextResponse } from 'next/server';
import {
  SUPPORTED_MARKETS,
  getCandidatesForNiche,
  analyzeKeyword,
  markKeywordsAsSeen,
  getSeenCount,
  type AsoAnalysisResult,
} from '@/lib/uaAsoEngine';

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const marketKey = typeof body.market === 'string' ? body.market : 'global';
    const nicheKey = typeof body.niche === 'string' ? body.niche : 'all';
    const customSeed = typeof body.seed === 'string' && body.seed.trim() ? body.seed.trim() : null;
    const requestedMax = typeof body.max_kws === 'number' ? body.max_kws : 8;
    const maxKws = Math.max(3, Math.min(10, requestedMax));

    const market = SUPPORTED_MARKETS[marketKey] || SUPPORTED_MARKETS.us;

    const candidates = await getCandidatesForNiche({
      nicheKey,
      marketKey,
      customSeed,
      maxCandidates: maxKws,
      excludeSeen: !customSeed,
    });

    if (candidates.length === 0) {
      const msg = customSeed
        ? `Không tìm thấy gợi ý tìm kiếm hợp lệ cho từ khóa '${customSeed}' trên Google Play.`
        : 'Đã quét hết các từ khóa gợi ý phổ biến cho ngách này. Hãy nhấn "Xóa lịch sử đã quét" để quét lại hoặc đổi ngách khác.';
      return NextResponse.json({
        status: 'error',
        message: msg,
        data: [],
        jackpot_pick: null,
      });
    }

    // Evaluate SERPs in parallel batches of 4 to stay fast inside serverless timeout
    const evaluated: AsoAnalysisResult[] = [];
    for (let i = 0; i < candidates.length; i += 4) {
      const batch = candidates.slice(i, i + 4);
      const batchResults = await Promise.all(
        batch.map((c) => analyzeKeyword(c.keyword, c.suggest_rank, market.lang, market.country))
      );
      for (const item of batchResults) {
        if (item) evaluated.push(item);
      }
    }

    if (evaluated.length > 0) {
      markKeywordsAsSeen(evaluated.map((item) => item.keyword));
    }

    evaluated.sort((a, b) => {
      const jDiff = (b.is_jackpot ? 1 : 0) - (a.is_jackpot ? 1 : 0);
      if (jDiff !== 0) return jDiff;
      return b.opportunity_score - a.opportunity_score;
    });

    const jackpotPick =
      evaluated.find((item) => item.is_jackpot) ||
      (evaluated[0] && evaluated[0].opportunity_score >= 92 ? evaluated[0] : null);

    return NextResponse.json({
      status: 'success',
      market: marketKey,
      niche: nicheKey,
      total_analyzed: evaluated.length,
      total_seen_history: getSeenCount(),
      jackpot_pick: jackpotPick,
      data: evaluated,
    });
  } catch (error) {
    console.error('[API/auto-discover] error:', error);
    return NextResponse.json(
      {
        status: 'error',
        message: 'Lỗi hệ thống khi quét dữ liệu Google Play. Vui lòng thử lại.',
        data: [],
        jackpot_pick: null,
      },
      { status: 500 }
    );
  }
}
