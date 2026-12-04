import fs from 'fs';
import path from 'path';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const gplayModule = require('google-play-scraper');
const gplay = gplayModule.default || gplayModule;

export interface MarketConfig {
  name: string;
  lang: string;
  country: string;
}

export const SUPPORTED_MARKETS: Record<string, MarketConfig> = {
  global: { name: '🌐 Toàn Cầu (Global English)', lang: 'en', country: 'us' },
  us: { name: '🇺🇸 United States (Mỹ - Tiếng Anh)', lang: 'en', country: 'us' },
  gb: { name: '🇬🇧 United Kingdom (Anh)', lang: 'en', country: 'gb' },
  vn: { name: '🇻🇳 Việt Nam (Tiếng Việt)', lang: 'vi', country: 'vn' },
  in: { name: '🇮🇳 India (Ấn Độ - Tiếng Anh)', lang: 'en', country: 'in' },
  br: { name: '🇧🇷 Brazil (Bồ Đào Nha)', lang: 'pt', country: 'br' },
};

export interface NicheCategory {
  name: string;
  icon: string;
  description: string;
  seeds?: string[];
}

export const NICHE_CATEGORIES: Record<string, NicheCategory> = {
  all: {
    name: 'Tất Cả Các Ngách (All Niches)',
    icon: '🌟',
    description: 'Quét luân phiên ngẫu nhiên toàn bộ các ngách tiện ích quốc tế, không trùng lặp.',
  },
  video_media: {
    name: 'Video & Media Tools',
    icon: '🎬',
    description: 'Tải video đa nền tảng, lưu status, lưu story, tách nhạc MP3, nén video không logo.',
    seeds: [
      'snap video', 'status saver', 'story saver', 'reel download',
      'video saver without watermark', 'short video download', 'media grabber',
      'video to mp3', 'audio extractor', 'video converter mp4',
      'video compressor reduce size', 'slow motion video maker',
      'video reverse rewind', 'status video saver', 'reel saver hd',
      'tube downloader hd', 'video cut and join', 'subtitle downloader',
      'video format converter', 'play video offline',
    ],
  },
  battery_charging: {
    name: 'Pin, Sạc & Phần Cứng Điện Thoại',
    icon: '⚡',
    description: 'Đo dòng sạc điện thoại, kiểm tra sạc nhanh, kiểm tra sức khỏe pin, cảnh báo sạc đầy.',
    seeds: [
      'fast charging test', 'charging speed meter', 'charger wattage test',
      'battery health test', 'charging sound alert', 'ampere charging',
      'battery cycle count', 'fast charge check', 'battery monitor widget',
      'charging animation 3d', 'charger disconnect alarm', 'battery full alarm',
      'cpu temperature cooler', 'battery saver ultra', 'overheating alert phone',
      'battery life extender', 'charge current tester',
    ],
  },
  sound_speaker: {
    name: 'Loa & Âm Thanh (Water Eject)',
    icon: '🔊',
    description: 'Đẩy nước đẩy bụi loa điện thoại qua sóng âm, tăng âm lượng, khuếch đại micro, đổi giọng.',
    seeds: [
      'speaker cleaner water', 'water eject sound', 'volume booster max',
      'speaker dust remover', 'sound amplifier', 'bass booster equalizer',
      'water out of speaker', 'hearing amplifier', 'microphone live mic',
      'voice changer girl', 'decibel sound meter', 'noise generator white noise',
      'ear speaker volume booster', 'water eject shortcut', 'fix my speakers clear wave',
      'high frequency sound generator', 'headphones volume booster',
    ],
  },
  network_device: {
    name: 'Mạng & Tiện Ích Thiết Bị',
    icon: '📶',
    description: 'Đo tốc độ wifi, tìm tai nghe bluetooth, sửa điểm chết màn hình, test cảm ứng.',
    seeds: [
      'wifi speed test', 'bluetooth finder', 'airpod tracker',
      'screen burn in fix', 'dead pixel test', 'wifi signal meter',
      'ping test gamer', 'touch screen test', 'wifi password show qr',
      'dns changer fast', 'display hz test', 'vibration tester motor',
      'compass accurate sensor', 'hotspot data tracker', 'bluetooth device locator',
    ],
  },
  photo_document: {
    name: 'Ảnh, Camera & Tài Liệu',
    icon: '📷',
    description: 'Chụp ảnh thẻ, đóng dấu ngày giờ camera, nén video, quét tài liệu sang PDF.',
    seeds: [
      'passport photo maker', 'id photo background', 'timestamp camera date',
      'compress video size', 'photo to pdf converter', 'receipt scanner pdf',
      'blur background photo', 'watermark remover video', 'compress photo kb',
      'background eraser transparent', 'pdf merge combine', 'id card maker print',
      'magnifying glass zoom', 'document camera scanner', 'image resize 50kb',
    ],
  },
  security_utility: {
    name: 'Bảo Mật & Tiện Ích Tiện Lợi',
    icon: '🔒',
    description: 'Khóa máy tính ngụy trang, cuộc gọi giả khẩn cấp, chuông chống trộm nhấc máy.',
    seeds: [
      'secret calculator vault', 'fake call prank', 'anti theft alarm phone',
      'hidden photo vault', 'fake battery percentage', 'app lock fingerprint',
      'screen recorder no lag', 'dont touch my phone alarm', 'counter clicker tally',
      'flashlight strobe blink', 'whistle phone finder', 'clap to find phone',
    ],
  },
  sensors_daily_tools: {
    name: 'Cảm Ứng & Thước Đo Hàng Ngày',
    icon: '📐',
    description: 'Thước đo cm, bọt nước cân bằng, máy đo kim loại, máy đếm bước chân.',
    seeds: [
      'bubble level tool', 'ruler measure cm', 'metal detector gold',
      'sound meter db', 'pedometer step tracker', 'lux light meter',
      'barometer altitude meter', 'stud finder wall', 'speedometer gps kph',
      'protractor angle finder', 'magnometer sensor',
    ],
  },
};

export const INTENT_MODIFIERS = [
  'download', 'free', 'no watermark', 'fast', 'pro', 'test',
  'checker', 'hd', 'easy', 'sound', 'app', 'without watermark',
  'offline', 'lite', 'saver', 'meter', 'tool',
];

const PLATFORM_BLACKLIST = [
  'windows', 'windows 10', 'windows 11', 'win 10', 'win 11', 'win 7', 'win xp',
  'laptop', 'pc', 'computer', 'mac', 'macos', 'macbook', 'imac',
  'ios', 'iphone', 'ipad', 'apple watch', 'chromebook', 'linux', 'ubuntu',
  'powerpoint', 'word doc', 'excel sheet', 'photoshop', 'illustrator',
  'extension', 'chrome extension', 'firefox addon',
  'emulator', 'bluestacks', 'nox', 'ldplayer', 'memu',
  'ps4', 'ps5', 'xbox', 'switch', 'nintendo',
  'driver', 'usb driver', 'motherboard', 'bios',
];

const PIRACY_GARBAGE_BLACKLIST = [
  'apk', 'mod', 'hack', 'cheat', 'crack', 'unlimited money',
  'obb', 'mediafire', 'mega nz', 'torrent', 'download pc',
  'keygen', 'free download pc', 'exe', 'zip', 'rar',
  'clone', 'cloner', 'cloning',
];

const TRADEMARK_BLACKLIST = [
  'parallel space', 'whatsapp', 'tiktok', 'instagram', 'youtube',
  'facebook', 'telegram', 'netflix', 'spotify', 'snapchat', 'reddit', 'twitter',
  'capcut', 'kinemaster', 'tubemate', 'snaptube', 'vidmate', 'inshot',
  'picsart', 'snapseed', 'canva', 'filmora', 'alight motion', 'vsco',
  'truecaller', 'shazam', 'clean master', 'ccleaner', 'duolingo',
];

const TMP_HISTORY_FILE = path.join(
  process.platform === 'win32' ? process.env.TEMP || 'C:\\Windows\\Temp' : '/tmp',
  'ua_aso_seen_keywords.json'
);

// In-memory store survives warm serverless invocations; synced cleanly to /tmp when writable
let memorySeenKeywords: Set<string> | null = null;

function normalizeHistoryKw(kw: string): string {
  return kw
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function loadSeenKeywords(): Set<string> {
  if (memorySeenKeywords) {
    return new Set(memorySeenKeywords);
  }
  const set = new Set<string>();
  try {
    if (fs.existsSync(TMP_HISTORY_FILE)) {
      const raw = fs.readFileSync(TMP_HISTORY_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        for (const item of parsed) {
          if (typeof item === 'string' && item.trim()) {
            const norm = normalizeHistoryKw(item);
            if (norm) set.add(norm);
          }
        }
      }
    }
  } catch {
    // Gracefully fallback to empty in-memory set on restricted filesystems
  }
  memorySeenKeywords = set;
  return new Set(set);
}

function saveSeenKeywords(seen: Set<string>): void {
  memorySeenKeywords = new Set(seen);
  try {
    fs.writeFileSync(TMP_HISTORY_FILE, JSON.stringify([...seen].sort(), null, 2), 'utf-8');
  } catch {
    // Non-fatal on read-only environments
  }
}

export function markKeywordsAsSeen(keywords: string[]): void {
  const seen = loadSeenKeywords();
  for (const kw of keywords) {
    const norm = normalizeHistoryKw(kw);
    if (norm) seen.add(norm);
  }
  saveSeenKeywords(seen);
}

export function clearSeenHistory(): number {
  const seen = loadSeenKeywords();
  const count = seen.size;
  memorySeenKeywords = new Set<string>();
  try {
    if (fs.existsSync(TMP_HISTORY_FILE)) {
      fs.unlinkSync(TMP_HISTORY_FILE);
    }
  } catch {
    // ignore
  }
  return count;
}

export function getSeenCount(): number {
  return loadSeenKeywords().size;
}

export function cleanText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function validateMobileKeyword(keyword: string): { valid: boolean; reason: string } {
  const kwLower = keyword.toLowerCase().trim();
  const words = new Set(kwLower.match(/\b[\p{L}\p{N}_]+\b/gu) || []);

  for (const term of PLATFORM_BLACKLIST) {
    if (kwLower.includes(term)) {
      return { valid: false, reason: `Chứa thuật ngữ máy tính/phần mềm bàn (${term}), không phải ứng dụng mobile.` };
    }
  }

  for (const term of PIRACY_GARBAGE_BLACKLIST) {
    if (words.has(term) || kwLower.includes(` ${term}`) || kwLower.includes(`${term} `)) {
      return { valid: false, reason: `Chứa từ khóa tải lậu/vi phạm (${term}), không dùng được trên Google Play.` };
    }
  }

  for (const tm of TRADEMARK_BLACKLIST) {
    if (kwLower.includes(tm)) {
      return { valid: false, reason: `Chứa thương hiệu độc quyền (${tm}) có nguy cơ vi phạm Impersonation.` };
    }
  }

  const allowedSingles = new Set(['ampere', 'fast charging', 'water eject']);
  if (words.size < 2 && !allowedSingles.has(kwLower)) {
    return { valid: false, reason: 'Từ khóa quá ngắn hoặc quá chung chung.' };
  }

  if (kwLower.length > 32) {
    return { valid: false, reason: 'Từ khóa vượt quá giới hạn ký tự cho App Title Google Play.' };
  }

  return { valid: true, reason: 'Hợp lệ cho ứng dụng mobile' };
}

const USER_AGENTS = [
  'Mozilla/5.0 (Linux; Android 14; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
];

export async function fetchSuggestions(
  query: string,
  lang = 'en',
  country = 'us'
): Promise<Array<{ keyword: string; rank: number }>> {
  const cleanQ = cleanText(query);
  if (!cleanQ) return [];
  const encoded = encodeURIComponent(cleanQ);
  const endpoints = [
    `https://suggestqueries.google.com/complete/search?client=android&hl=${lang}&gl=${country}&q=${encoded}`,
    `https://suggestqueries.google.com/complete/search?client=chrome&hl=${lang}&gl=${country}&q=${encoded}`,
  ];

  for (const url of endpoints) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 3500);
      const res = await fetch(url, {
        headers: {
          'User-Agent': USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)],
          Accept: '*/*',
        },
        signal: controller.signal,
      });
      clearTimeout(timeout);
      if (!res.ok) continue;
      const data = await res.json();
      if (Array.isArray(data) && Array.isArray(data[1])) {
        const out: Array<{ keyword: string; rank: number }> = [];
        data[1].forEach((item: unknown, idx: number) => {
          const raw = Array.isArray(item) ? String(item[0] ?? '') : String(item ?? '');
          const kw = cleanText(raw);
          if (kw.length > 2) {
            out.push({ keyword: kw, rank: idx + 1 });
          }
        });
        if (out.length > 0) return out;
      }
    } catch {
      // Try next endpoint
    }
  }
  return [];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export async function getCandidatesForNiche(params: {
  nicheKey?: string;
  marketKey?: string;
  customSeed?: string | null;
  maxCandidates?: number;
  excludeSeen?: boolean;
}): Promise<Array<{ keyword: string; suggest_rank: number }>> {
  const {
    nicheKey = 'all',
    marketKey = 'us',
    customSeed = null,
    maxCandidates = 8,
    excludeSeen = true,
  } = params;

  const market = SUPPORTED_MARKETS[marketKey] || SUPPORTED_MARKETS.us;
  const { lang, country } = market;
  const seenSet = excludeSeen && !customSeed ? loadSeenKeywords() : new Set<string>();
  const freshCandidates = new Map<string, number>();

  if (customSeed && customSeed.trim()) {
    const baseSeed = cleanText(customSeed.trim());
    if (validateMobileKeyword(baseSeed).valid) {
      freshCandidates.set(baseSeed, 1);
    }

    const directSuggs = await fetchSuggestions(baseSeed, lang, country);
    for (const s of directSuggs) {
      if (validateMobileKeyword(s.keyword).valid && !freshCandidates.has(s.keyword)) {
        freshCandidates.set(s.keyword, s.rank);
        if (freshCandidates.size >= maxCandidates) break;
      }
    }

    if (freshCandidates.size < maxCandidates) {
      const expandedMods = ['tracker', 'monitor', 'timer', 'checker', 'free', 'pro', 'tool', 'app'];
      const modResults = await Promise.all(
        expandedMods.slice(0, 5).map((m) => fetchSuggestions(`${baseSeed} ${m}`, lang, country))
      );
      for (const list of modResults) {
        for (const s of list) {
          if (validateMobileKeyword(s.keyword).valid && !freshCandidates.has(s.keyword)) {
            freshCandidates.set(s.keyword, s.rank);
            if (freshCandidates.size >= maxCandidates) break;
          }
        }
        if (freshCandidates.size >= maxCandidates) break;
      }
    }

    return [...freshCandidates.entries()]
      .sort((a, b) => a[1] - b[1])
      .slice(0, maxCandidates)
      .map(([keyword, suggest_rank]) => ({ keyword, suggest_rank }));
  }

  let seedsPool: string[] = [];
  if (nicheKey === 'all') {
    for (const [key, cat] of Object.entries(NICHE_CATEGORIES)) {
      if (key !== 'all' && cat.seeds) {
        seedsPool.push(...cat.seeds);
      }
    }
  } else {
    const cat = NICHE_CATEGORIES[nicheKey];
    seedsPool = [...(cat?.seeds || ['video downloader', 'fast charging'])];
  }

  const sampledSeeds = shuffle(seedsPool).slice(0, 8);
  const letters = shuffle('abcdefghijklmnopqrstuvwxyz'.split(''));

  const batchQueries: string[] = [];
  sampledSeeds.forEach((seed, idx) => {
    batchQueries.push(seed);
    batchQueries.push(`${seed} ${letters[idx % letters.length]}`);
  });

  // Fetch in fast parallel chunks of 4 queries
  for (let i = 0; i < batchQueries.length && freshCandidates.size < maxCandidates; i += 4) {
    const chunk = batchQueries.slice(i, i + 4);
    const results = await Promise.all(chunk.map((q) => fetchSuggestions(q, lang, country)));
    for (const list of results) {
      for (const s of list) {
        const norm = normalizeHistoryKw(s.keyword);
        if (
          validateMobileKeyword(s.keyword).valid &&
          !freshCandidates.has(s.keyword) &&
          !seenSet.has(norm)
        ) {
          freshCandidates.set(s.keyword, s.rank);
          if (freshCandidates.size >= maxCandidates) break;
        }
      }
      if (freshCandidates.size >= maxCandidates) break;
    }
  }

  return [...freshCandidates.entries()]
    .sort((a, b) => a[1] - b[1])
    .slice(0, maxCandidates)
    .map(([keyword, suggest_rank]) => ({ keyword, suggest_rank }));
}

function parseInstallsCount(installsStr: unknown): number {
  if (typeof installsStr === 'number' && !Number.isNaN(installsStr)) {
    return installsStr;
  }
  if (!installsStr) return 0;
  const clean = String(installsStr).replace(/[^\d]/g, '');
  return clean ? parseInt(clean, 10) : 0;
}

function toTitleCase(str: string): string {
  return str.replace(/\b\w/g, (c) => c.toUpperCase());
}

function generateTitleSuggestion(keyword: string, marketLang = 'en'): string {
  const kwTitle = toTitleCase(keyword);
  if (kwTitle.length <= 20) {
    const hooks = marketLang === 'vi' ? ['Pro', 'Nhanh', 'Chuẩn', 'Mới'] : ['Pro', 'Fast', 'HD', 'Lite', 'Tool', 'Master'];
    for (const h of hooks) {
      const candidate = `${kwTitle} - ${h}`;
      if (candidate.length <= 30) return candidate;
    }
    return kwTitle;
  }
  if (kwTitle.length <= 30) return kwTitle;
  const words = kwTitle.split(/\s+/);
  while (words.join(' ').length > 30 && words.length > 1) {
    words.pop();
  }
  const fitted = words.join(' ');
  return fitted.length <= 30 ? fitted : kwTitle.slice(0, 30);
}

function generateShortDescription(keyword: string, marketLang = 'en'): string {
  const kwTitle = toTitleCase(keyword);
  const kwLower = keyword.toLowerCase();
  let candidates: string[] = [];

  if (marketLang === 'vi') {
    if (kwLower.includes('sạc') || kwLower.includes('pin')) {
      candidates = [
        `Ứng dụng ${keyword} đo dòng điện & công suất sạc pin.`,
        `Công cụ ${keyword} kiểm tra pin và củ sạc chính xác.`,
      ];
    } else if (kwLower.includes('video')) {
      candidates = [
        `Công cụ ${keyword} nhanh chóng, chất lượng HD và dễ dùng.`,
        `Tải và lưu ${keyword} chất lượng cao về điện thoại.`,
      ];
    } else {
      candidates = [
        `Công cụ ${keyword} tiện lợi, nhẹ máy và hoàn toàn miễn phí.`,
        `Ứng dụng ${keyword} đơn giản, dễ dùng cho điện thoại Android.`,
      ];
    }
  } else if (kwLower.includes('charg') || kwLower.includes('battery')) {
    candidates = [
      `${kwTitle} tool to monitor current speed & wattage.`,
      `Fast ${keyword} tester to check charging speed & battery.`,
    ];
  } else if (kwLower.includes('video') || kwLower.includes('download') || kwLower.includes('saver')) {
    candidates = [
      `Fast ${keyword} tool to save media offline in HD quality.`,
      `Easy ${keyword} utility to download clips without watermark.`,
    ];
  } else if (kwLower.includes('water') || kwLower.includes('sound') || kwLower.includes('speaker')) {
    candidates = [
      `Clear ${keyword} tool using sound waves to fix speaker.`,
      `Effective ${keyword} tool to remove water & dust quickly.`,
    ];
  } else if (kwLower.includes('wifi') || kwLower.includes('speed') || kwLower.includes('ping')) {
    candidates = [
      `Accurate ${keyword} meter to test network latency and ping.`,
      `Fast ${keyword} tester to check network speed in real time.`,
    ];
  } else {
    candidates = [
      `Best ${keyword} utility tool for Android. Simple & fast.`,
      `Fast and lightweight ${keyword} tool for Android devices.`,
    ];
  }

  for (const c of candidates) {
    if (c.length <= 80) return c;
  }
  const fallback = `Best ${keyword} utility for Android. Fast & lightweight.`;
  return fallback.length <= 80 ? fallback : fallback.slice(0, 80);
}

function generatePackageName(keyword: string): string {
  const words = keyword.toLowerCase().match(/\b[a-z0-9]+\b/g) || [];
  const cleanSlug = words.length > 0 ? words.slice(0, 3).join('.') : 'utility';
  return `com.utility.${cleanSlug}`;
}

function generateFeatureBlueprint(keyword: string): {
  blueprint: string;
  android_api: string;
  build_ease: number;
  dev_time: string;
} {
  const kwLower = keyword.toLowerCase();
  if (['usage', 'tracker', 'screen time', 'limit', 'thời gian'].some((k) => kwLower.includes(k))) {
    return {
      blueprint: 'App theo dõi thời gian sử dụng ứng dụng qua UsageStatsManager của Android, hiển thị biểu đồ & giới hạn giờ dùng.',
      android_api: 'android.app.usage.UsageStatsManager, Settings.ACTION_USAGE_ACCESS_SETTINGS',
      build_ease: 90,
      dev_time: '1-2 ngày',
    };
  }
  if (['charg', 'sạc', 'battery', 'pin', 'watt'].some((k) => kwLower.includes(k))) {
    return {
      blueprint: 'App đọc thông số BatteryManager Android: đo dòng sạc (mA), điện áp, công suất (W), nhiệt độ.',
      android_api: 'android.os.BatteryManager, Intent.ACTION_BATTERY_CHANGED',
      build_ease: 92,
      dev_time: '1-2 ngày',
    };
  }
  if (['sound', 'speaker', 'water', 'loa', 'eject'].some((k) => kwLower.includes(k))) {
    return {
      blueprint: 'App phát tần số âm thanh 165Hz rung màng loa để đẩy nước và bụi ra ngoài qua AudioTrack.',
      android_api: 'android.media.MediaPlayer, AudioTrack (PCM 165Hz)',
      build_ease: 95,
      dev_time: '1 ngày',
    };
  }
  if (['video', 'download', 'saver', 'story', 'reel'].some((k) => kwLower.includes(k))) {
    return {
      blueprint: 'Micro-tool tải video qua URL hoặc WebView, bắt link MP4 và lưu vào thư viện MediaStore.',
      android_api: 'android.webkit.WebView, DownloadManager, MediaStore.Video',
      build_ease: 88,
      dev_time: '2 ngày',
    };
  }
  if (['wifi', 'speed', 'ping', 'mạng'].some((k) => kwLower.includes(k))) {
    return {
      blueprint: 'App test ping máy chủ gần nhất qua socket TCP/HTTP, hiển thị đồng hồ đo tốc độ Mbps.',
      android_api: 'android.net.wifi.WifiManager, java.net.Socket',
      build_ease: 90,
      dev_time: '1-2 ngày',
    };
  }
  if (['photo', 'pdf', 'scanner', 'ảnh'].some((k) => kwLower.includes(k))) {
    return {
      blueprint: 'App chuyển đổi ảnh JPG sang PDF hoặc cắt ảnh thẻ chuẩn tỉ lệ (3x4, 4x6, 2x2 inch).',
      android_api: 'android.graphics.pdf.PdfDocument, Bitmap.createBitmap',
      build_ease: 85,
      dev_time: '2-3 ngày',
    };
  }
  return {
    blueprint: 'App tiện ích đơn tính năng, tập trung giao diện 1 màn hình và nút thực thi nhanh.',
    android_api: 'Android Jetpack Compose / Android Native SDK',
    build_ease: 85,
    dev_time: '2 ngày',
  };
}

export interface AsoAnalysisResult {
  keyword: string;
  suggest_rank: number;
  metrics: {
    D: number;
    C: number;
    competition_ease: number;
    W: number;
    R: number;
    B: number;
    apps_under_100k: number;
    dev_time: string;
  };
  volume_score: number;
  difficulty_score: number;
  opportunity_score: number;
  exact_matches_top5: number;
  exact_matches_top10: number;
  winning_signals_count: number;
  winning_signals: Array<{ name: string; active: boolean; desc: string }>;
  tier: string;
  tier_label: string;
  badge_color: string;
  is_jackpot: boolean;
  recommended_title: string;
  short_description: string;
  package_name: string;
  feature_blueprint: string;
  android_api: string;
  dev_time: string;
  recommendation: {
    app_title: string;
    short_description: string;
    package_name: string;
    feature_blueprint: string;
    android_api: string;
    dev_time: string;
  };
  win_reason: string;
  evidence_points: string[];
  top1_app: Record<string, unknown> | null;
  top5_apps: Array<Record<string, unknown>>;
}

export async function analyzeKeyword(
  keyword: string,
  suggestRank = 5,
  lang = 'en',
  country = 'us'
): Promise<AsoAnalysisResult | null> {
  if (!validateMobileKeyword(keyword).valid) {
    return null;
  }

  let rawApps: Array<Record<string, unknown>> = [];
  try {
    rawApps = await gplay.search({
      term: keyword,
      lang,
      country,
      num: 10,
      fullDetail: true,
    });
  } catch (err) {
    console.warn(`[ASO] gplay.search failed for "${keyword}":`, err);
    return null;
  }

  if (!Array.isArray(rawApps) || rawApps.length === 0) {
    return null;
  }

  const kwClean = cleanText(keyword);
  const kwTokens = kwClean.split(/\s+/).filter(Boolean);

  const top5Apps: Array<Record<string, unknown>> = [];
  let exactMatchesTop5 = 0;
  let exactMatchesTop10 = 0;
  let appsUnder100k = 0;
  let appsUnder10kReviews = 0;
  let totalReviews = 0;
  let megaApps = 0;

  const sliced = rawApps.slice(0, 10);
  sliced.forEach((app, i) => {
    const title = String(app.title || '');
    const titleClean = cleanText(title);
    const titleTokens = new Set(titleClean.split(/\s+/).filter(Boolean));

    const isExact = titleClean.includes(kwClean);
    const isPartial = kwTokens.every((t) => titleTokens.has(t)) && !isExact;

    if (isExact) {
      exactMatchesTop10 += 1;
      if (i < 5) exactMatchesTop5 += 1;
    }

    const installsNum = parseInstallsCount(app.minInstalls ?? app.installs);
    if (installsNum < 100000) appsUnder100k += 1;
    if (installsNum >= 5000000) megaApps += 1;

    const reviews = typeof app.reviews === 'number' ? app.reviews : parseInstallsCount(app.reviews);
    totalReviews += reviews;
    if (reviews < 5000) appsUnder10kReviews += 1;

    if (i < 5) {
      top5Apps.push({
        rank: i + 1,
        title,
        app_id: String(app.appId || ''),
        developer: String(app.developer || 'Unknown'),
        score: Number((Number(app.score) || 0).toFixed(1)),
        reviews,
        installs: String(app.installs || (installsNum ? `${installsNum.toLocaleString()}+` : '0+')),
        installs_num: installsNum,
        icon: String(app.icon || ''),
        is_exact: isExact,
        is_partial: isPartial,
      });
    }
  });

  // 1. D: Search Demand
  const D = Number(Math.min(100, Math.max(35, 100 - (suggestRank - 1) * 6)).toFixed(1));

  // 2. C: Keyword Difficulty
  const avgReviews = totalReviews / Math.max(1, sliced.length);
  const reviewPenalty = Math.min(25, (avgReviews / 20000) * 25);
  const megaPenalty = Math.min(20, megaApps * 5);
  const exactPenalty = exactMatchesTop5 * 22 + exactMatchesTop10 * 6;
  const rawDiff = exactPenalty + reviewPenalty + megaPenalty;
  const C = Number(Math.max(10, Math.min(95, rawDiff)).toFixed(1));
  const competitionEase = Number((100 - C).toFixed(1));

  // 3. W: Weak Competitors
  const baseW = (appsUnder100k / 10) * 60;
  const smallRevBonus = (appsUnder10kReviews / 10) * 25;
  const top1Installs = Number(top5Apps[0]?.installs_num || 0);
  const top1Bonus = top1Installs < 100000 ? 15 : top1Installs < 1000000 ? 5 : 0;
  const W = Number(Math.min(100, baseW + smallRevBonus + top1Bonus).toFixed(1));

  // 4. R: Search Intent
  const intentWords = [
    'download', 'saver', 'video', 'status', 'reel', 'story', 'mp3',
    'charge', 'charging', 'battery', 'sạc', 'pin', 'watt', 'ampere',
    'sound', 'speaker', 'water', 'eject', 'cleaner', 'booster', 'volume',
    'speed', 'wifi', 'test', 'checker', 'finder', 'burn', 'pixel',
    'photo', 'scanner', 'pdf', 'vault', 'prank', 'fake',
    'usage', 'tracker', 'stats', 'history', 'limit', 'timer',
    'alarm', 'unplug', 'disconnect', 'level', 'ruler', 'measure',
  ];
  const words = kwClean.split(/\s+/).filter(Boolean);
  const hasAction = intentWords.some((w) => kwClean.includes(w));
  const R = words.length >= 3 && hasAction ? 92 : words.length >= 2 && hasAction ? 85 : hasAction ? 75 : 60;

  // 5. B: Build Ease
  const bpInfo = generateFeatureBlueprint(keyword);
  const B = bpInfo.build_ease;

  const opportunityScore = Number(
    (0.3 * D + 0.3 * competitionEase + 0.2 * W + 0.1 * R + 0.1 * B).toFixed(1)
  );

  const sigIntent = R >= 75;
  const sigTitle = exactMatchesTop5 === 0 || (exactMatchesTop5 <= 1 && exactMatchesTop10 <= 2);
  const sigWeak = appsUnder100k >= 3 || top1Installs < 1000000;
  const sigFast = B >= 80;
  const sigExpansion = true;

  const winningSignals = [
    {
      name: 'Keyword mô tả nhu cầu cụ thể',
      active: sigIntent,
      desc: `Ý định tìm kiếm giải quyết vấn đề cụ thể (R = ${R}/100).`,
    },
    {
      name: 'Lỗ hổng Title đối thủ (Title Gap)',
      active: sigTitle,
      desc: `Top 5 đối thủ mới chỉ có ${exactMatchesTop5}/5 app đặt đúng tên. Cơ hội đặt Exact Match ăn Top 1.`,
    },
    {
      name: 'App nhỏ có thể đứng trên app lớn',
      active: sigWeak,
      desc: `Top 10 có ${appsUnder100k}/10 app dưới 100K lượt tải, cho thấy Store ưu tiên Relevance.`,
    },
    {
      name: 'Tính năng phát triển nhanh',
      active: sigFast,
      desc: `Thời gian dựng MVP ước tính: ${bpInfo.dev_time} bằng Android Native APIs.`,
    },
    {
      name: 'Tiềm năng mở rộng keyword',
      active: sigExpansion,
      desc: 'Bộ từ khóa đuôi dài (LSI) dễ tối ưu Short Description (80 ký tự) và Long Description.',
    },
  ];

  const winningSignalsCount = winningSignals.filter((s) => s.active).length;

  let isJackpot = false;
  let tier = 'SKIP';
  let tierLabel = '🔴 BÃO HÒA';
  let badgeColor = 'red';

  if (exactMatchesTop5 === 0 && opportunityScore >= 80 && appsUnder100k >= 3 && winningSignalsCount >= 4) {
    isJackpot = true;
    tier = 'JACKPOT';
    tierLabel = '🔥 SIÊU KÈO - LÀM LUÔN!';
    badgeColor = 'amber';
  } else if (exactMatchesTop5 <= 1 && opportunityScore >= 70) {
    tier = 'GOLDMINE';
    tierLabel = '💎 KÈO THƠM (GOLDMINE)';
    badgeColor = 'emerald';
  } else if (opportunityScore >= 58) {
    tier = 'HIGH_POTENTIAL';
    tierLabel = '🟢 TIỀM NĂNG CAO';
    badgeColor = 'green';
  } else if (opportunityScore >= 45) {
    tier = 'MODERATE';
    tierLabel = '🟡 TRUNG BÌNH';
    badgeColor = 'yellow';
  }

  const recommendedTitle = generateTitleSuggestion(keyword, lang);
  const shortDesc = generateShortDescription(keyword, lang);
  const pkgName = generatePackageName(keyword);

  return {
    keyword,
    suggest_rank: suggestRank,
    metrics: {
      D,
      C,
      competition_ease: competitionEase,
      W,
      R,
      B,
      apps_under_100k: appsUnder100k,
      dev_time: bpInfo.dev_time,
    },
    volume_score: D,
    difficulty_score: C,
    opportunity_score: opportunityScore,
    exact_matches_top5: exactMatchesTop5,
    exact_matches_top10: exactMatchesTop10,
    winning_signals_count: winningSignalsCount,
    winning_signals: winningSignals,
    tier,
    tier_label: tierLabel,
    badge_color: badgeColor,
    is_jackpot: isJackpot,
    recommended_title: recommendedTitle,
    short_description: shortDesc,
    package_name: pkgName,
    feature_blueprint: bpInfo.blueprint,
    android_api: bpInfo.android_api,
    dev_time: bpInfo.dev_time,
    recommendation: {
      app_title: recommendedTitle,
      short_description: shortDesc,
      package_name: pkgName,
      feature_blueprint: bpInfo.blueprint,
      android_api: bpInfo.android_api,
      dev_time: bpInfo.dev_time,
    },
    win_reason: `Top 10 có ${appsUnder100k}/10 app dưới 100K lượt tải, đối thủ chưa tối ưu tiêu đề chính xác (${exactMatchesTop5}/5 app). Đạt ${winningSignalsCount}/5 Tín Hiệu Thắng với Điểm Cơ Hội ${opportunityScore}/100.`,
    evidence_points: [
      `Search Demand (D = ${D}/100): Xuất hiện tại vị trí #${suggestRank} trên Google Play Suggest.`,
      `Keyword Difficulty (C = ${C}/100): Có ${exactMatchesTop5}/5 app Top đầu đặt exact match trong Tiêu đề.`,
      `Weak Competitors (W = ${W}/100): Có ${appsUnder100k}/10 app đối thủ dưới 100K lượt tải.`,
      `Search Intent (R = ${R}/100): Từ khóa mang ý định tìm kiếm công cụ/tiện ích rõ ràng.`,
      `Build Ease (B = ${B}/100): Dựng MVP bằng Android SDK (${bpInfo.android_api}) trong ${bpInfo.dev_time}.`,
    ],
    top1_app: top5Apps[0] || null,
    top5_apps: top5Apps,
  };
}
