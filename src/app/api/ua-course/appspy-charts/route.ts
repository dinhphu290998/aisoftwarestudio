import { NextRequest, NextResponse } from 'next/server';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const gplayModule = require('google-play-scraper');
const gplay = gplayModule.default || gplayModule;

export const maxDuration = 60;

export interface AppSpyItem {
  rank: number;
  appId: string;
  title: string;
  developer: string;
  icon: string;
  headerImage: string | null;
  screenshots: string[];
  url: string;
  genre: string;
  genreId: string;
  installs: string;
  minInstalls: number;
  maxInstalls: number;
  score: number;
  scoreText: string;
  ratings: number;
  reviews: number;
  free: boolean;
  priceText: string;
  offersIAP: boolean;
  iapRange: string | null;
  adSupported: boolean;
  released: string | null;
  releasedTimestamp: number | null;
  updatedTimestamp: number | null;
  ageDays: number | null;
  estDailyInstalls: number;
  version: string | null;
  summary: string;
  description: string;
  recentChanges: string | null;
}

const COUNTRY_LANG_MAP: Record<string, string> = {
  us: 'en',
  gb: 'en',
  ca: 'en',
  au: 'en',
  in: 'en',
  ph: 'en',
  vn: 'vi',
  de: 'de',
  fr: 'fr',
  jp: 'ja',
  kr: 'ko',
  br: 'pt',
  id: 'id',
  th: 'th',
};

const NICHE_QUERY_MAP: Record<string, string> = {
  emoji_battery: 'emoji battery status bar icon',
  battery_charging: 'fast charging battery health monitor',
  sound_speaker: 'speaker cleaner water eject volume booster',
  video_media: 'video downloader status saver without watermark',
  pdf_scanner: 'pdf scanner document reader editor',
  screen_cast: 'screen mirroring cast to tv remote',
  short_drama: 'short drama mini series reels',
  screen_time: 'screen time app usage tracker blocker',
  wifi_network: 'wifi speed test analyzer bluetooth finder',
  security_vault: 'calculator vault app lock anti theft alarm',
  ai_photo: 'ai photo enhancer background remover',
  quran_prayer: 'quran prayer times qibla finder',
};

const VALID_COLLECTIONS: Record<string, string> = {
  TOP_FREE: gplay.collection?.TOP_FREE || 'TOP_FREE',
  GROSSING: gplay.collection?.GROSSING || 'GROSSING',
  TOP_PAID: gplay.collection?.TOP_PAID || 'TOP_PAID',
  TOP_RISING: gplay.collection?.TOP_FREE || 'TOP_FREE',
};

const VALID_CATEGORIES = new Set<string>([
  'APPLICATION',
  'TOOLS',
  'PRODUCTIVITY',
  'PERSONALIZATION',
  'PHOTOGRAPHY',
  'VIDEO_PLAYERS',
  'MUSIC_AND_AUDIO',
  'ENTERTAINMENT',
  'FINANCE',
  'HEALTH_AND_FITNESS',
  'EDUCATION',
  'LIFESTYLE',
  'COMMUNICATION',
  'ART_AND_DESIGN',
  'BUSINESS',
  'SOCIAL',
  'WEATHER',
  'GAME',
  'GAME_CASUAL',
  'GAME_PUZZLE',
  'GAME_ACTION',
  'GAME_SIMULATION',
  'GAME_ARCADE',
]);

// 10-minute in-memory TTL cache to keep repeated filter switches blazingly fast
const CACHE_TTL_MS = 10 * 60 * 1000;
const chartCache = new Map<string, { ts: number; data: AppSpyItem[] }>();

function parseReleasedTimestamp(released: unknown): number | null {
  if (!released || typeof released !== 'string') return null;
  const parsed = Date.parse(released);
  return Number.isNaN(parsed) ? null : parsed;
}

function normalizeApp(raw: Record<string, unknown>, rank: number, nowMs: number): AppSpyItem {
  const minInstalls = typeof raw.minInstalls === 'number' ? raw.minInstalls : 0;
  const maxInstalls =
    typeof raw.maxInstalls === 'number' && raw.maxInstalls > 0
      ? raw.maxInstalls
      : minInstalls;
  const releasedStr = typeof raw.released === 'string' ? raw.released : null;
  const releasedTs = parseReleasedTimestamp(releasedStr);
  const updatedTs = typeof raw.updated === 'number' && raw.updated > 0 ? raw.updated : null;

  const ageDays =
    releasedTs && releasedTs < nowMs
      ? Math.max(1, Math.floor((nowMs - releasedTs) / (1000 * 60 * 60 * 24)))
      : null;

  const estDailyInstalls =
    ageDays && maxInstalls > 0 ? Math.round(maxInstalls / ageDays) : 0;

  const scoreNum = typeof raw.score === 'number' ? raw.score : 0;
  const scoreText =
    typeof raw.scoreText === 'string' && raw.scoreText.trim()
      ? raw.scoreText
      : scoreNum > 0
      ? scoreNum.toFixed(1)
      : '—';

  const screenshots = Array.isArray(raw.screenshots)
    ? (raw.screenshots as unknown[]).filter((s): s is string => typeof s === 'string').slice(0, 6)
    : [];

  return {
    rank,
    appId: String(raw.appId || ''),
    title: String(raw.title || 'Unknown App'),
    developer: String(raw.developer || 'Unknown Developer'),
    icon: String(raw.icon || ''),
    headerImage: typeof raw.headerImage === 'string' ? raw.headerImage : null,
    screenshots,
    url: String(raw.url || `https://play.google.com/store/apps/details?id=${raw.appId || ''}`),
    genre: String(raw.genre || 'App'),
    genreId: String(raw.genreId || 'APPLICATION'),
    installs: String(raw.installs || (minInstalls > 0 ? `${minInstalls.toLocaleString()}+` : 'N/A')),
    minInstalls,
    maxInstalls,
    score: scoreNum,
    scoreText,
    ratings: typeof raw.ratings === 'number' ? raw.ratings : 0,
    reviews: typeof raw.reviews === 'number' ? raw.reviews : 0,
    free: raw.free !== false,
    priceText: String(raw.priceText || (raw.free === false ? 'Paid' : 'Free')),
    offersIAP: Boolean(raw.offersIAP),
    iapRange: typeof raw.IAPRange === 'string' ? raw.IAPRange : null,
    adSupported: Boolean(raw.adSupported),
    released: releasedStr,
    releasedTimestamp: releasedTs,
    updatedTimestamp: updatedTs,
    ageDays,
    estDailyInstalls,
    version: typeof raw.version === 'string' ? raw.version : null,
    summary: String(raw.summary || ''),
    description: typeof raw.description === 'string' ? raw.description.slice(0, 1200) : '',
    recentChanges: typeof raw.recentChanges === 'string' ? raw.recentChanges.slice(0, 500) : null,
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const rawCollection = typeof body.collection === 'string' ? body.collection.toUpperCase() : 'TOP_FREE';
    const collectionKey = VALID_COLLECTIONS[rawCollection] ? rawCollection : 'TOP_FREE';
    const rawCategory = typeof body.category === 'string' ? body.category.toUpperCase() : 'APPLICATION';
    const categoryKey = VALID_CATEGORIES.has(rawCategory) ? rawCategory : 'APPLICATION';
    const nicheKey = typeof body.niche === 'string' ? body.niche.trim().toLowerCase() : 'none';
    const customQuery = typeof body.query === 'string' ? body.query.trim() : '';
    const country =
      typeof body.country === 'string' && COUNTRY_LANG_MAP[body.country.toLowerCase()]
        ? body.country.toLowerCase()
        : 'us';
    const lang = COUNTRY_LANG_MAP[country] || 'en';
    const requestedNum = typeof body.num === 'number' ? body.num : 25;
    const num = Math.max(10, Math.min(40, requestedNum));

    const effectiveSearchTerm =
      customQuery || (nicheKey !== 'none' && NICHE_QUERY_MAP[nicheKey] ? NICHE_QUERY_MAP[nicheKey] : '');

    const cacheKey = `${collectionKey}|${categoryKey}|${nicheKey}|${effectiveSearchTerm.toLowerCase()}|${country}|${num}`;
    const nowMs = Date.now();
    const cached = chartCache.get(cacheKey);
    if (cached && nowMs - cached.ts < CACHE_TTL_MS) {
      return NextResponse.json({
        status: 'success',
        cached: true,
        fetchedAt: new Date(cached.ts).toISOString(),
        country,
        lang,
        collection: collectionKey,
        category: categoryKey,
        niche: nicheKey,
        query: effectiveSearchTerm || null,
        total: cached.data.length,
        data: cached.data,
      });
    }

    let rawList: Record<string, unknown>[] = [];

    if (effectiveSearchTerm) {
      // Niche or custom keyword Top Apps Spy
      rawList = await gplay.search({
        term: effectiveSearchTerm,
        num,
        country,
        lang,
        fullDetail: true,
      });
    } else {
      // Standard Google Play Top Charts (Top Free / Top Grossing / Top Paid / Top Rising)
      const listOpts: Record<string, unknown> = {
        collection: VALID_COLLECTIONS[collectionKey],
        country,
        lang,
        num,
        fullDetail: true,
      };
      if (categoryKey !== 'APPLICATION' && gplay.category && gplay.category[categoryKey]) {
        listOpts.category = gplay.category[categoryKey];
      }
      rawList = await gplay.list(listOpts);
    }

    // Deduplicate by appId while preserving chart order
    const seenIds = new Set<string>();
    const items: AppSpyItem[] = [];
    for (const raw of rawList || []) {
      const id = String(raw.appId || '');
      if (!id || seenIds.has(id)) continue;
      seenIds.add(id);
      items.push(normalizeApp(raw, items.length + 1, nowMs));
    }

    // If TOP_RISING mode, prioritize high-velocity & newer releases
    if (collectionKey === 'TOP_RISING' && !effectiveSearchTerm) {
      items.sort((a, b) => {
        const aRecent = a.ageDays !== null && a.ageDays <= 365 ? 1 : 0;
        const bRecent = b.ageDays !== null && b.ageDays <= 365 ? 1 : 0;
        if (bRecent !== aRecent) return bRecent - aRecent;
        return b.estDailyInstalls - a.estDailyInstalls;
      });
      items.forEach((it, idx) => {
        it.rank = idx + 1;
      });
    }

    chartCache.set(cacheKey, { ts: nowMs, data: items });
    if (chartCache.size > 80) {
      const oldestKey = chartCache.keys().next().value;
      if (oldestKey) chartCache.delete(oldestKey);
    }

    return NextResponse.json({
      status: 'success',
      cached: false,
      fetchedAt: new Date(nowMs).toISOString(),
      country,
      lang,
      collection: collectionKey,
      category: categoryKey,
      niche: nicheKey,
      query: effectiveSearchTerm || null,
      total: items.length,
      data: items,
    });
  } catch (error) {
    console.error('[API/appspy-charts] error:', error);
    return NextResponse.json(
      {
        status: 'error',
        message: 'Failed to fetch live Google Play Top Charts data. Please try again.',
        data: [],
      },
      { status: 500 }
    );
  }
}
