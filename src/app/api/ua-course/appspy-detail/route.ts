import { NextRequest, NextResponse } from 'next/server';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const gplayModule = require('google-play-scraper');
const gplay = gplayModule.default || gplayModule;

export const maxDuration = 60;
export const dynamic = 'force-dynamic';
export const revalidate = 0;

const COUNTRY_LANG: Record<string, string> = {
  us: 'en', gb: 'en', ca: 'en', au: 'en', sg: 'en', my: 'en', ph: 'en', in: 'en',
  vn: 'vi', de: 'de', fr: 'fr', jp: 'ja', kr: 'ko', br: 'pt', es: 'es', mx: 'es',
  it: 'it', nl: 'nl', pl: 'pl', tr: 'tr', th: 'th', id: 'id', tw: 'zh', sa: 'ar', ae: 'ar',
};

function summarizePlayApp(raw: Record<string, unknown>, idx: number) {
  const minInstalls = typeof raw.minInstalls === 'number' ? raw.minInstalls : 0;
  const maxInstalls = typeof raw.maxInstalls === 'number' && raw.maxInstalls > 0 ? raw.maxInstalls : minInstalls;
  return {
    rank: idx + 1,
    store: 'android' as const,
    appId: String(raw.appId || ''),
    title: String(raw.title || 'Unknown App'),
    developer: String(raw.developer || ''),
    developerId: String(raw.developerId || raw.developer || ''),
    icon: String(raw.icon || ''),
    url: String(raw.url || `https://play.google.com/store/apps/details?id=${raw.appId || ''}`),
    genre: String(raw.genre || 'App'),
    installs: String(raw.installs || (minInstalls > 0 ? `${minInstalls.toLocaleString()}+` : '—')),
    minInstalls,
    maxInstalls,
    score: typeof raw.score === 'number' ? raw.score : 0,
    scoreText: typeof raw.scoreText === 'string' && raw.scoreText ? raw.scoreText : (typeof raw.score === 'number' && raw.score > 0 ? raw.score.toFixed(1) : '—'),
    ratings: typeof raw.ratings === 'number' ? raw.ratings : 0,
    free: raw.free !== false,
    priceText: String(raw.priceText || (raw.free === false ? 'Paid' : 'Free')),
    offersIAP: Boolean(raw.offersIAP),
    adSupported: Boolean(raw.adSupported),
    released: typeof raw.released === 'string' ? raw.released : null,
    updatedTimestamp: typeof raw.updated === 'number' ? raw.updated : null,
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const action = body.action === 'publisher' ? 'publisher' : 'app';
    const store: 'android' | 'ios' = body.store === 'ios' ? 'ios' : 'android';
    const country = typeof body.country === 'string' && COUNTRY_LANG[body.country.toLowerCase()] ? body.country.toLowerCase() : 'us';
    const lang = 'en';

    // === PUBLISHER SPY (ALL LIVE APPS BY DEVELOPER) ===
    if (action === 'publisher') {
      const devId = typeof body.developerId === 'string' ? body.developerId.trim() : '';
      const devName = typeof body.developer === 'string' ? body.developer.trim() : devId;
      if (!devId && !devName) {
        return NextResponse.json({ status: 'error', message: 'Missing developer identifier', apps: [] }, { status: 400 });
      }

      if (store === 'ios') {
        let results: Record<string, unknown>[] = [];
        if (/^\d+$/.test(devId)) {
          const r = await fetch(`https://itunes.apple.com/lookup?id=${devId}&entity=software&country=${country}`);
          const j = await r.json().catch(() => ({ results: [] }));
          results = (j.results || []).filter((x: Record<string, unknown>) => x.wrapperType === 'software');
        } else {
          const r = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(devName)}&entity=software&attribute=softwareDeveloper&country=${country}&limit=40`);
          const j = await r.json().catch(() => ({ results: [] }));
          results = Array.isArray(j.results) ? j.results : [];
        }
        const apps = results.map((raw, idx) => {
          const ratings = typeof raw.userRatingCount === 'number' ? raw.userRatingCount : 0;
          const estInstalls = ratings > 0 ? Math.round(ratings * 42) : 5000;
          return {
            rank: idx + 1,
            store: 'ios' as const,
            appId: String(raw.trackId || ''),
            title: String(raw.trackName || ''),
            developer: String(raw.sellerName || raw.artistName || devName),
            developerId: String(raw.artistId || devId),
            icon: String(raw.artworkUrl100 || raw.artworkUrl60 || ''),
            url: String(raw.trackViewUrl || ''),
            genre: String(raw.primaryGenreName || 'App'),
            installs: `~${estInstalls >= 1e6 ? (estInstalls / 1e6).toFixed(1) + 'M' : Math.round(estInstalls / 1000) + 'K'} est.`,
            minInstalls: estInstalls,
            maxInstalls: estInstalls,
            score: typeof raw.averageUserRating === 'number' ? raw.averageUserRating : 0,
            scoreText: typeof raw.averageUserRating === 'number' && raw.averageUserRating > 0 ? raw.averageUserRating.toFixed(1) : '—',
            ratings,
            free: (raw.price || 0) === 0,
            priceText: String(raw.formattedPrice || 'Free'),
            offersIAP: /subscription|in-app/i.test(String(raw.description || '')),
            adSupported: /ads|advertis/i.test(String(raw.description || '')),
            released: raw.releaseDate ? new Date(String(raw.releaseDate)).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : null,
            updatedTimestamp: raw.currentVersionReleaseDate ? Date.parse(String(raw.currentVersionReleaseDate)) : null,
          };
        });
        return NextResponse.json({
          status: 'success',
          store: 'ios',
          developer: apps[0]?.developer || devName,
          developerId: apps[0]?.developerId || devId,
          total: apps.length,
          apps,
        });
      }

      // Android Publisher Spy: try gplay.developer first, fallback to developer name search if needed
      let rawDevApps: Record<string, unknown>[] = [];
      if (devId) {
        rawDevApps = await gplay.developer({ devId, country, lang, num: 40, fullDetail: false }).catch(() => []);
      }
      if (rawDevApps.length === 0 && devName && devName !== devId) {
        rawDevApps = await gplay.developer({ devId: devName, country, lang, num: 40, fullDetail: false }).catch(() => []);
      }
      if (rawDevApps.length === 0 && devName) {
        const searched = await gplay.search({ term: devName, country, lang, num: 25, fullDetail: false }).catch(() => []);
        rawDevApps = searched.filter((a: Record<string, unknown>) =>
          String(a.developer || '').toLowerCase().includes(devName.toLowerCase())
        );
      }

      const ids = rawDevApps.slice(0, 30).map((a) => String(a.appId || '')).filter(Boolean);
      const detailed: ReturnType<typeof summarizePlayApp>[] = [];
      for (let i = 0; i < ids.length; i += 10) {
        const chunk = ids.slice(i, i + 10);
        const res = await Promise.all(chunk.map((id) => gplay.app({ appId: id, country, lang }).catch(() => null)));
        for (const item of res) {
          if (item) detailed.push(summarizePlayApp(item, detailed.length));
        }
      }
      detailed.sort((a, b) => (b.maxInstalls || 0) - (a.maxInstalls || 0));

      return NextResponse.json({
        status: 'success',
        store: 'android',
        developer: detailed[0]?.developer || devName,
        developerId: detailed[0]?.developerId || devId,
        total: detailed.length,
        apps: detailed,
      });
    }

    // === DEEP APP INSPECTOR (SIMILAR COMPETITORS + PUBLISHER PORTFOLIO + LIVE REVIEWS) ===
    const appId = typeof body.appId === 'string' ? body.appId.trim() : '';
    const developerId = typeof body.developerId === 'string' ? body.developerId.trim() : '';
    const developer = typeof body.developer === 'string' ? body.developer.trim() : '';
    if (!appId) {
      return NextResponse.json({ status: 'error', message: 'Missing appId' }, { status: 400 });
    }

    if (store === 'ios') {
      const [devRes, revRes] = await Promise.all([
        /^\d+$/.test(developerId)
          ? fetch(`https://itunes.apple.com/lookup?id=${developerId}&entity=software&country=${country}`).then((r) => r.json()).catch(() => ({ results: [] }))
          : Promise.resolve({ results: [] }),
        fetch(`https://itunes.apple.com/${country}/rss/customerreviews/id=${appId}/sortBy=mostRecent/json`).then((r) => r.json()).catch(() => ({})),
      ]);

      const devApps = (devRes.results || [])
        .filter((x: Record<string, unknown>) => x.wrapperType === 'software' && String(x.trackId) !== appId)
        .slice(0, 12)
        .map((raw: Record<string, unknown>, idx: number) => ({
          rank: idx + 1,
          appId: String(raw.trackId || ''),
          title: String(raw.trackName || ''),
          developer: String(raw.sellerName || developer),
          icon: String(raw.artworkUrl100 || raw.artworkUrl60 || ''),
          scoreText: typeof raw.averageUserRating === 'number' && raw.averageUserRating > 0 ? raw.averageUserRating.toFixed(1) : '—',
          installs: raw.userRatingCount ? `${Number(raw.userRatingCount).toLocaleString()} ratings` : '—',
          url: String(raw.trackViewUrl || ''),
        }));

      const rawRevEntries = revRes?.feed?.entry || [];
      const revList = (Array.isArray(rawRevEntries) ? rawRevEntries : [rawRevEntries])
        .slice(0, 12)
        .map((e: Record<string, unknown>) => {
          const author = e?.author as { name?: { label?: string } } | undefined;
          const rating = e?.['im:rating'] as { label?: string } | undefined;
          const titleObj = e?.title as { label?: string } | undefined;
          const contentObj = e?.content as { label?: string } | undefined;
          const updatedObj = e?.updated as { label?: string } | undefined;
          const versionObj = e?.['im:version'] as { label?: string } | undefined;
          return {
            userName: author?.name?.label || 'App Store User',
            score: parseInt(rating?.label || '5', 10) || 5,
            title: titleObj?.label || '',
            text: contentObj?.label || '',
            date: updatedObj?.label || '',
            version: versionObj?.label || '',
          };
        })
        .filter((r) => r.text);

      return NextResponse.json({
        status: 'success',
        store: 'ios',
        similar: [],
        publisherApps: devApps,
        reviews: revList,
      });
    }

    // Android Live Deep-Dive: Similar Competitors + Publisher Apps + Live Reviews in parallel!
    const [similarRaw, devRaw, reviewsRaw] = await Promise.all([
      gplay.similar({ appId, country, lang }).catch(() => []),
      developerId || developer
        ? gplay.developer({ devId: developerId || developer, country, lang, num: 15, fullDetail: false }).catch(() => [])
        : Promise.resolve([]),
      gplay.reviews({ appId, country, lang, sort: gplay.sort?.NEWEST || 2, num: 15 }).catch(() => ({ data: [] })),
    ]);

    // Fetch exact installs for top 8 similar competitors in parallel
    const simIds = (Array.isArray(similarRaw) ? similarRaw : []).slice(0, 8).map((s: Record<string, unknown>) => String(s.appId || '')).filter(Boolean);
    const simDetailed = (await Promise.all(simIds.map((id) => gplay.app({ appId: id, country, lang }).catch(() => null))))
      .filter(Boolean)
      .map((item, idx) => summarizePlayApp(item as Record<string, unknown>, idx));

    const publisherApps = (Array.isArray(devRaw) ? devRaw : [])
      .filter((a: Record<string, unknown>) => String(a.appId || '') !== appId)
      .slice(0, 12)
      .map((a: Record<string, unknown>, idx: number) => ({
        rank: idx + 1,
        appId: String(a.appId || ''),
        title: String(a.title || ''),
        developer: String(a.developer || developer),
        icon: String(a.icon || ''),
        scoreText: typeof a.scoreText === 'string' ? a.scoreText : (typeof a.score === 'number' && a.score > 0 ? a.score.toFixed(1) : '—'),
        installs: String(a.installs || '—'),
        url: String(a.url || `https://play.google.com/store/apps/details?id=${a.appId || ''}`),
      }));

    const rawReviews = Array.isArray(reviewsRaw?.data) ? reviewsRaw.data : [];
    const reviews = rawReviews.slice(0, 15).map((r: Record<string, unknown>) => ({
      userName: String(r.userName || 'Google Play User'),
      score: typeof r.score === 'number' ? r.score : 0,
      title: String(r.title || ''),
      text: String(r.text || ''),
      date: r.date ? String(r.date) : '',
      version: r.version ? String(r.version) : '',
      thumbsUp: typeof r.thumbsUp === 'number' ? r.thumbsUp : 0,
    }));

    return NextResponse.json({
      status: 'success',
      store: 'android',
      similar: simDetailed,
      publisherApps,
      reviews,
    });
  } catch (error) {
    console.error('[API/appspy-detail] error:', error);
    return NextResponse.json({ status: 'error', message: 'Failed to load live app intelligence.' }, { status: 500 });
  }
}
