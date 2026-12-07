import { NextRequest, NextResponse } from 'next/server';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const gplayModule = require('google-play-scraper');
const gplay = gplayModule.default || gplayModule;

export const maxDuration = 60;
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export interface AppSpyItem {
  store: 'android' | 'ios';
  rank: number;
  appId: string;
  title: string;
  developer: string;
  developerId: string;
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
  histogram: Record<string, number> | null;
  free: boolean;
  price: number;
  priceText: string;
  offersIAP: boolean;
  iapRange: string | null;
  adSupported: boolean;
  playPass: boolean;
  released: string | null;
  releasedTimestamp: number | null;
  updatedTimestamp: number | null;
  ageDays: number | null;
  estDailyInstalls: number;
  estMonthlyDownloads: number;
  estMonthlyRevenue: number;
  version: string | null;
  androidVersion: string | null;
  summary: string;
  description: string;
  recentChanges: string | null;
}

const COUNTRY_CONFIG: Record<string, { lang: string; arpuMult: number }> = {
  us: { lang: 'en', arpuMult: 1.0 },
  gb: { lang: 'en', arpuMult: 0.88 },
  ca: { lang: 'en', arpuMult: 0.85 },
  au: { lang: 'en', arpuMult: 0.9 },
  de: { lang: 'de', arpuMult: 0.82 },
  fr: { lang: 'fr', arpuMult: 0.78 },
  jp: { lang: 'ja', arpuMult: 1.15 },
  kr: { lang: 'ko', arpuMult: 1.05 },
  es: { lang: 'es', arpuMult: 0.62 },
  it: { lang: 'it', arpuMult: 0.62 },
  nl: { lang: 'nl', arpuMult: 0.8 },
  pl: { lang: 'pl', arpuMult: 0.45 },
  sg: { lang: 'en', arpuMult: 0.85 },
  tw: { lang: 'zh', arpuMult: 0.72 },
  sa: { lang: 'ar', arpuMult: 0.68 },
  ae: { lang: 'ar', arpuMult: 0.75 },
  br: { lang: 'pt', arpuMult: 0.28 },
  mx: { lang: 'es', arpuMult: 0.3 },
  tr: { lang: 'tr', arpuMult: 0.25 },
  vn: { lang: 'vi', arpuMult: 0.22 },
  th: { lang: 'th', arpuMult: 0.28 },
  my: { lang: 'en', arpuMult: 0.35 },
  id: { lang: 'id', arpuMult: 0.18 },
  ph: { lang: 'en', arpuMult: 0.16 },
  in: { lang: 'en', arpuMult: 0.12 },
};

const VALID_COLLECTIONS: Record<string, string> = {
  TOP_FREE: gplay.collection?.TOP_FREE || 'TOP_FREE',
  GROSSING: gplay.collection?.GROSSING || 'GROSSING',
  TOP_PAID: gplay.collection?.TOP_PAID || 'TOP_PAID',
  TOP_RISING: gplay.collection?.TOP_FREE || 'TOP_FREE',
};

const VALID_ANDROID_CATEGORIES = new Set<string>([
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
  'BOOKS_AND_REFERENCE',
  'NEWS_AND_MAGAZINES',
  'SHOPPING',
  'TRAVEL_AND_LOCAL',
  'AUTO_AND_VEHICLES',
  'MEDICAL',
  'MAPS_AND_NAVIGATION',
  'GAME',
  'GAME_CASUAL',
  'GAME_PUZZLE',
  'GAME_ACTION',
  'GAME_SIMULATION',
  'GAME_ARCADE',
  'GAME_STRATEGY',
  'GAME_ROLE_PLAYING',
  'GAME_ADVENTURE',
]);

// Map shared category keys to Apple App Store numeric Genre IDs
const IOS_GENRE_MAP: Record<string, string> = {
  APPLICATION: '',
  TOOLS: '6002', // Utilities
  PRODUCTIVITY: '6007',
  PERSONALIZATION: '6002',
  PHOTOGRAPHY: '6008', // Photo & Video
  VIDEO_PLAYERS: '6008',
  MUSIC_AND_AUDIO: '6011',
  ENTERTAINMENT: '6016',
  FINANCE: '6015',
  HEALTH_AND_FITNESS: '6013',
  EDUCATION: '6017',
  LIFESTYLE: '6012',
  COMMUNICATION: '6005', // Social Networking
  ART_AND_DESIGN: '6027',
  BUSINESS: '6000',
  SOCIAL: '6005',
  WEATHER: '6001',
  BOOKS_AND_REFERENCE: '6018',
  NEWS_AND_MAGAZINES: '6009',
  SHOPPING: '6024',
  TRAVEL_AND_LOCAL: '6003',
  MEDICAL: '6020',
  MAPS_AND_NAVIGATION: '6010',
  GAME: '6014',
  GAME_CASUAL: '7003',
  GAME_PUZZLE: '7012',
  GAME_ACTION: '7001',
  GAME_SIMULATION: '7015',
  GAME_ARCADE: '7003',
  GAME_STRATEGY: '7017',
  GAME_ROLE_PLAYING: '7014',
  GAME_ADVENTURE: '7002',
};

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
  Pragma: 'no-cache',
  Expires: '0',
};

function parseReleasedTimestamp(released: unknown): number | null {
  if (!released || typeof released !== 'string') return null;
  const parsed = Date.parse(released);
  return Number.isNaN(parsed) ? null : parsed;
}

function estimateMonthlyRevenue(params: {
  monthlyDownloads: number;
  free: boolean;
  price: number;
  offersIAP: boolean;
  adSupported: boolean;
  arpuMult: number;
  isGrossing: boolean;
  genreId: string;
}): number {
  const { monthlyDownloads, free, price, offersIAP, adSupported, arpuMult, isGrossing, genreId } = params;
  if (monthlyDownloads <= 0) return 0;
  const isGame = genreId.startsWith('GAME');
  let rpd = 0;
  if (!free && price > 0) {
    rpd += price * 0.7;
  }
  if (offersIAP) {
    rpd += (isGame ? 0.55 : 0.35) * arpuMult * (isGrossing ? 2.8 : 1.0);
  }
  if (adSupported) {
    rpd += (isGame ? 0.14 : 0.09) * arpuMult;
  }
  if (rpd === 0 && free) {
    rpd = 0.03 * arpuMult;
  }
  return Math.round(monthlyDownloads * rpd);
}

function normalizeAndroidApp(
  raw: Record<string, unknown>,
  rank: number,
  nowMs: number,
  arpuMult: number,
  isGrossing: boolean
): AppSpyItem {
  const minInstalls = typeof raw.minInstalls === 'number' ? raw.minInstalls : 0;
  const maxInstalls =
    typeof raw.maxInstalls === 'number' && raw.maxInstalls > 0 ? raw.maxInstalls : minInstalls;
  const releasedStr = typeof raw.released === 'string' ? raw.released : null;
  const rawReleasedTs = parseReleasedTimestamp(releasedStr);
  const updatedTs = typeof raw.updated === 'number' && raw.updated > 0 ? raw.updated : null;

  // Guard against anomalous Google Play re-listed dates (e.g., 100M+ app showing 5 days old)
  let ageDays: number | null =
    rawReleasedTs && rawReleasedTs < nowMs
      ? Math.max(1, Math.floor((nowMs - rawReleasedTs) / 86400000))
      : null;

  const isAnomalousAge = ageDays !== null && ageDays < 14 && maxInstalls >= 5_000_000;
  if (isAnomalousAge) {
    ageDays = null;
  }

  let estDailyInstalls = 0;
  if (ageDays && maxInstalls > 0) {
    // Realistic lifetime velocity capped cleanly for mega-apps (> 3 years old use conservative recent decay)
    const effectiveDays = ageDays > 1095 ? ageDays * 1.4 : ageDays;
    estDailyInstalls = Math.round(maxInstalls / effectiveDays);
  } else if (maxInstalls > 0) {
    // Fallback conservative estimate when release date is unavailable
    estDailyInstalls = Math.round(maxInstalls / 730);
  }

  const estMonthlyDownloads = estDailyInstalls * 30;
  const free = raw.free !== false;
  const price = typeof raw.price === 'number' ? raw.price : 0;
  const offersIAP = Boolean(raw.offersIAP);
  const adSupported = Boolean(raw.adSupported);
  const genreId = String(raw.genreId || 'APPLICATION');

  const estMonthlyRevenue = estimateMonthlyRevenue({
    monthlyDownloads: estMonthlyDownloads,
    free,
    price,
    offersIAP,
    adSupported,
    arpuMult,
    isGrossing,
    genreId,
  });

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

  const histogram =
    raw.histogram && typeof raw.histogram === 'object'
      ? (raw.histogram as Record<string, number>)
      : null;

  return {
    store: 'android',
    rank,
    appId: String(raw.appId || ''),
    title: String(raw.title || 'Unknown App'),
    developer: String(raw.developer || 'Unknown Developer'),
    developerId: String(raw.developerId || raw.developer || ''),
    icon: String(raw.icon || ''),
    headerImage: typeof raw.headerImage === 'string' ? raw.headerImage : null,
    screenshots,
    url: String(raw.url || `https://play.google.com/store/apps/details?id=${raw.appId || ''}`),
    genre: String(raw.genre || 'App'),
    genreId,
    installs: String(raw.installs || (minInstalls > 0 ? `${minInstalls.toLocaleString()}+` : 'N/A')),
    minInstalls,
    maxInstalls,
    score: scoreNum,
    scoreText,
    ratings: typeof raw.ratings === 'number' ? raw.ratings : 0,
    reviews: typeof raw.reviews === 'number' ? raw.reviews : 0,
    histogram,
    free,
    price,
    priceText: String(raw.priceText || (free ? 'Free' : `$${price}`)),
    offersIAP,
    iapRange: typeof raw.IAPRange === 'string' ? raw.IAPRange : null,
    adSupported,
    playPass: Boolean(raw.isAvailableInPlayPass),
    released: releasedStr,
    releasedTimestamp: isAnomalousAge ? null : rawReleasedTs,
    updatedTimestamp: updatedTs,
    ageDays,
    estDailyInstalls,
    estMonthlyDownloads,
    estMonthlyRevenue,
    version: typeof raw.version === 'string' ? raw.version : null,
    androidVersion: typeof raw.androidVersionText === 'string' ? raw.androidVersionText : null,
    summary: String(raw.summary || ''),
    description: typeof raw.description === 'string' ? raw.description.slice(0, 1400) : '',
    recentChanges: typeof raw.recentChanges === 'string' ? raw.recentChanges.slice(0, 500) : null,
  };
}

function normalizeIosApp(
  raw: Record<string, unknown>,
  rank: number,
  nowMs: number,
  arpuMult: number,
  isGrossing: boolean
): AppSpyItem {
  const ratings = typeof raw.userRatingCount === 'number' ? raw.userRatingCount : 0;
  const releasedTs = parseReleasedTimestamp(raw.releaseDate);
  const updatedTs = parseReleasedTimestamp(raw.currentVersionReleaseDate);
  const ageDays =
    releasedTs && releasedTs < nowMs ? Math.max(1, Math.floor((nowMs - releasedTs) / 86400000)) : null;

  // Apple App Store does not expose raw install counts publicly; estimate transparently from rating volume (~35-55x ratio on iOS)
  const estTotalInstalls = ratings > 0 ? Math.round(ratings * 42) : Math.max(5000, (65 - Math.min(60, rank)) * 4500);
  const effectiveDays = ageDays ? (ageDays > 1095 ? ageDays * 1.4 : ageDays) : 365;
  const estDailyInstalls = Math.round(estTotalInstalls / Math.max(1, effectiveDays));
  const estMonthlyDownloads = estDailyInstalls * 30;

  const price = typeof raw.price === 'number' ? raw.price : 0;
  const free = price === 0;
  const desc = String(raw.description || '');
  const offersIAP = /subscription|in-app purchase|premium|pro plan|auto-renew/i.test(desc) || isGrossing;
  const adSupported = /ads|advertis/i.test(desc);
  const genre = String(raw.primaryGenreName || 'App');
  const genreId = genre.toUpperCase().replace(/[^A-Z]+/g, '_');

  const estMonthlyRevenue = estimateMonthlyRevenue({
    monthlyDownloads: estMonthlyDownloads,
    free,
    price,
    offersIAP,
    adSupported,
    arpuMult: arpuMult * 1.45, // iOS ARPU premium
    isGrossing,
    genreId,
  });

  const scoreNum = typeof raw.averageUserRating === 'number' ? raw.averageUserRating : 0;
  const screenshots = Array.isArray(raw.screenshotUrls)
    ? (raw.screenshotUrls as unknown[]).filter((s): s is string => typeof s === 'string').slice(0, 6)
    : [];

  return {
    store: 'ios',
    rank,
    appId: String(raw.trackId || raw.bundleId || ''),
    title: String(raw.trackName || 'Unknown App'),
    developer: String(raw.sellerName || raw.artistName || 'Unknown Developer'),
    developerId: String(raw.artistId || raw.sellerName || ''),
    icon: String(raw.artworkUrl512 || raw.artworkUrl100 || raw.artworkUrl60 || ''),
    headerImage: screenshots[0] || null,
    screenshots,
    url: String(raw.trackViewUrl || ''),
    genre,
    genreId,
    installs: `~${estTotalInstalls >= 1_000_000 ? `${(estTotalInstalls / 1_000_000).toFixed(1)}M` : `${Math.round(estTotalInstalls / 1000)}K`} est.`,
    minInstalls: estTotalInstalls,
    maxInstalls: estTotalInstalls,
    score: scoreNum,
    scoreText: scoreNum > 0 ? scoreNum.toFixed(1) : '—',
    ratings,
    reviews: ratings,
    histogram: null,
    free,
    price,
    priceText: String(raw.formattedPrice || (free ? 'Free' : `$${price}`)),
    offersIAP,
    iapRange: null,
    adSupported,
    playPass: false,
    released: releasedTs
      ? new Date(releasedTs).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      : null,
    releasedTimestamp: releasedTs,
    updatedTimestamp: updatedTs,
    ageDays,
    estDailyInstalls,
    estMonthlyDownloads,
    estMonthlyRevenue,
    version: typeof raw.version === 'string' ? raw.version : null,
    androidVersion: typeof raw.minimumOsVersion === 'string' ? `iOS ${raw.minimumOsVersion}+` : null,
    summary: desc.split('\n')[0]?.slice(0, 180) || '',
    description: desc.slice(0, 1400),
    recentChanges: typeof raw.releaseNotes === 'string' ? raw.releaseNotes.slice(0, 500) : null,
  };
}

function extractDirectAppId(query: string): { store: 'android' | 'ios'; id: string } | null {
  const q = query.trim();
  const playUrl = q.match(/play\.google\.com\/store\/apps\/details\?[^#]*id=([a-zA-Z0-9._]+)/i);
  if (playUrl) return { store: 'android', id: playUrl[1] };

  const appleUrl = q.match(/apps\.apple\.com\/[^#]*\/id(\d+)/i);
  if (appleUrl) return { store: 'ios', id: appleUrl[1] };

  if (/^[a-z][a-z0-9_]*(\.[a-z0-9_]+){2,}$/i.test(q)) {
    return { store: 'android', id: q };
  }
  return null;
}

async function fetchAndroidPool(params: {
  collectionKey: string;
  categoryKey: string;
  query: string;
  pricing: 'all' | 'free' | 'paid';
  country: string;
  num: number;
  arpuMult: number;
  nowMs: number;
}): Promise<AppSpyItem[]> {
  const { collectionKey, categoryKey, query, pricing, country, num, arpuMult, nowMs } = params;
  // Always request English metadata from Google Play for the selected country so release dates & installs parse reliably across all 25 countries
  const metaLang = 'en';
  const isGrossing = collectionKey === 'GROSSING';
  const direct = query ? extractDirectAppId(query) : null;

  let basicList: Record<string, unknown>[] = [];
  if (direct && direct.store === 'android') {
    const [exactApp, simList] = await Promise.all([
      gplay.app({ appId: direct.id, country, lang: metaLang }).catch(() => null),
      gplay.similar({ appId: direct.id, country, lang: metaLang }).catch(() => []),
    ]);
    const merged: AppSpyItem[] = [];
    if (exactApp) merged.push(normalizeAndroidApp(exactApp, 1, nowMs, arpuMult, isGrossing));
    const simIds = (Array.isArray(simList) ? simList : []).slice(0, 24).map((s: Record<string, unknown>) => String(s.appId || '')).filter(Boolean);
    for (let i = 0; i < simIds.length; i += 12) {
      const batch = simIds.slice(i, i + 12);
      const res = await Promise.all(batch.map((id) => gplay.app({ appId: id, country, lang: metaLang }).catch(() => null)));
      for (const item of res) {
        if (item && !merged.some((m) => m.appId === item.appId)) {
          merged.push(normalizeAndroidApp(item, merged.length + 1, nowMs, arpuMult, isGrossing));
        }
      }
    }
    return merged;
  }

  if (query) {
    const searchOpts: Record<string, unknown> = {
      term: query,
      num,
      country,
      lang: metaLang,
      fullDetail: false,
    };
    if (pricing === 'free' || pricing === 'paid') {
      searchOpts.price = pricing;
    }
    basicList = await gplay.search(searchOpts).catch(() => []);
  } else if (collectionKey === 'TOP_RISING') {
    // Pull BOTH Top Free and Top Grossing in parallel for a deeper real-time Rising & Breakout pool
    const freeOpts: Record<string, unknown> = {
      collection: VALID_COLLECTIONS.TOP_FREE,
      country,
      lang: metaLang,
      num: Math.min(60, num),
      fullDetail: false,
    };
    const grossOpts: Record<string, unknown> = {
      collection: VALID_COLLECTIONS.GROSSING,
      country,
      lang: metaLang,
      num: Math.min(30, Math.ceil(num / 2)),
      fullDetail: false,
    };
    if (categoryKey !== 'APPLICATION' && gplay.category && gplay.category[categoryKey]) {
      freeOpts.category = gplay.category[categoryKey];
      grossOpts.category = gplay.category[categoryKey];
    }
    const [freeList, grossList] = await Promise.all([
      gplay.list(freeOpts).catch(() => []),
      gplay.list(grossOpts).catch(() => []),
    ]);
    basicList = [...(Array.isArray(freeList) ? freeList : []), ...(Array.isArray(grossList) ? grossList : [])];
  } else {
    const listOpts: Record<string, unknown> = {
      collection: VALID_COLLECTIONS[collectionKey],
      country,
      lang: metaLang,
      num,
      fullDetail: false,
    };
    if (categoryKey !== 'APPLICATION' && gplay.category && gplay.category[categoryKey]) {
      listOpts.category = gplay.category[categoryKey];
    }
    basicList = await gplay.list(listOpts).catch(() => []);
  }

  // Deduplicate basic IDs and batch-fetch full live details at high concurrency (15 parallel)
  const uniqueIds: string[] = [];
  const seen = new Set<string>();
  for (const item of basicList || []) {
    const id = String(item.appId || '');
    if (id && !seen.has(id)) {
      seen.add(id);
      uniqueIds.push(id);
    }
  }

  const targetIds = uniqueIds.slice(0, num);
  const fullItems: AppSpyItem[] = [];
  const batchSize = 15;
  for (let i = 0; i < targetIds.length; i += batchSize) {
    const chunk = targetIds.slice(i, i + batchSize);
    const details = await Promise.all(
      chunk.map((appId) => gplay.app({ appId, country, lang: metaLang }).catch(() => null))
    );
    for (const d of details) {
      if (d) {
        fullItems.push(normalizeAndroidApp(d, fullItems.length + 1, nowMs, arpuMult, isGrossing));
      }
    }
  }

  return fullItems;
}

async function fetchIosPool(params: {
  collectionKey: string;
  categoryKey: string;
  query: string;
  country: string;
  num: number;
  arpuMult: number;
  nowMs: number;
}): Promise<AppSpyItem[]> {
  const { collectionKey, categoryKey, query, country, num, arpuMult, nowMs } = params;
  const isGrossing = collectionKey === 'GROSSING';
  const direct = query ? extractDirectAppId(query) : null;

  if (direct && direct.store === 'ios') {
    const r = await fetch(`https://itunes.apple.com/lookup?id=${encodeURIComponent(direct.id)}&country=${country}`, { cache: 'no-store' });
    const j = await r.json().catch(() => ({ results: [] }));
    const results = Array.isArray(j.results) ? j.results : [];
    return results.map((raw: Record<string, unknown>, idx: number) =>
      normalizeIosApp(raw, idx + 1, nowMs, arpuMult, isGrossing)
    );
  }

  if (query) {
    const r = await fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=software&country=${country}&limit=${Math.min(60, num)}`,
      { cache: 'no-store' }
    );
    const j = await r.json().catch(() => ({ results: [] }));
    const results = Array.isArray(j.results) ? j.results : [];
    return results.map((raw: Record<string, unknown>, idx: number) =>
      normalizeIosApp(raw, idx + 1, nowMs, arpuMult, isGrossing)
    );
  }

  const rssFeedType =
    collectionKey === 'GROSSING'
      ? 'topgrossingapplications'
      : collectionKey === 'TOP_PAID'
      ? 'toppaidapplications'
      : 'topfreeapplications';

  const genreId = IOS_GENRE_MAP[categoryKey] || '';
  const genreSegment = genreId ? `/genre=${genreId}` : '';
  const rssUrl = `https://itunes.apple.com/${country}/rss/${rssFeedType}/limit=${Math.min(60, num)}${genreSegment}/json`;

  const rssRes = await fetch(rssUrl, { cache: 'no-store' });
  const rssJson = await rssRes.json().catch(() => ({}));
  const rawEntries = rssJson?.feed?.entry || [];
  const entries = Array.isArray(rawEntries) ? rawEntries : [rawEntries];
  const ids: string[] = entries
    .map((e: Record<string, unknown>) => {
      const idObj = e?.id as Record<string, Record<string, string>> | undefined;
      return idObj?.attributes?.['im:id'] || '';
    })
    .filter(Boolean);

  if (ids.length === 0) return [];

  const lookupMap = new Map<string, Record<string, unknown>>();
  for (let i = 0; i < ids.length; i += 30) {
    const chunk = ids.slice(i, i + 30);
    const lkRes = await fetch(`https://itunes.apple.com/lookup?id=${chunk.join(',')}&country=${country}`, { cache: 'no-store' });
    const lkJson = await lkRes.json().catch(() => ({ results: [] }));
    for (const item of lkJson?.results || []) {
      if (item && item.trackId) lookupMap.set(String(item.trackId), item);
    }
  }

  const items: AppSpyItem[] = [];
  for (const id of ids) {
    const raw = lookupMap.get(id);
    if (raw) {
      items.push(normalizeIosApp(raw, items.length + 1, nowMs, arpuMult, isGrossing));
    }
  }
  return items;
}

export async function POST(req: NextRequest) {
  const startedAt = Date.now();
  try {
    const body = await req.json().catch(() => ({}));
    const store: 'android' | 'ios' = body.store === 'ios' ? 'ios' : 'android';
    const rawCollection = typeof body.collection === 'string' ? body.collection.toUpperCase() : 'TOP_FREE';
    const collectionKey = VALID_COLLECTIONS[rawCollection] ? rawCollection : 'TOP_FREE';
    const rawCategory = typeof body.category === 'string' ? body.category.toUpperCase() : 'APPLICATION';
    const categoryKey = VALID_ANDROID_CATEGORIES.has(rawCategory) ? rawCategory : 'APPLICATION';
    const query = typeof body.query === 'string' ? body.query.trim() : '';
    const pricing: 'all' | 'free' | 'paid' =
      body.pricing === 'free' || body.pricing === 'paid' ? body.pricing : 'all';
    const country =
      typeof body.country === 'string' && COUNTRY_CONFIG[body.country.toLowerCase()]
        ? body.country.toLowerCase()
        : 'us';
    const countryCfg = COUNTRY_CONFIG[country] || COUNTRY_CONFIG.us;
    const requestedNum = typeof body.num === 'number' ? body.num : 55;
    const num = Math.max(20, Math.min(80, requestedNum));

    // ZERO SERVER CACHE — ALWAYS FETCH FRESHEST LIVE DATA DIRECTLY FROM GOOGLE PLAY / APP STORE
    const nowMs = Date.now();
    let items: AppSpyItem[] =
      store === 'ios'
        ? await fetchIosPool({
            collectionKey,
            categoryKey,
            query,
            country,
            num,
            arpuMult: countryCfg.arpuMult,
            nowMs,
          })
        : await fetchAndroidPool({
            collectionKey,
            categoryKey,
            query,
            pricing,
            country,
            num,
            arpuMult: countryCfg.arpuMult,
            nowMs,
          });

    if (collectionKey === 'TOP_RISING' && !query) {
      items = items.slice().sort((a, b) => {
        const aNew = a.ageDays !== null && a.ageDays <= 365 ? 1 : 0;
        const bNew = b.ageDays !== null && b.ageDays <= 365 ? 1 : 0;
        if (bNew !== aNew) return bNew - aNew;
        return b.estMonthlyDownloads - a.estMonthlyDownloads;
      });
      items.forEach((it, idx) => {
        it.rank = idx + 1;
      });
    }

    return NextResponse.json(
      {
        status: 'success',
        store,
        cached: false,
        durationMs: Date.now() - startedAt,
        fetchedAt: new Date().toISOString(),
        country,
        collection: collectionKey,
        category: categoryKey,
        query: query || null,
        total: items.length,
        data: items,
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (error) {
    console.error('[API/appspy-charts] error:', error);
    return NextResponse.json(
      {
        status: 'error',
        message: 'Failed to fetch live store data. Please try another filter or retry.',
        data: [],
      },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
