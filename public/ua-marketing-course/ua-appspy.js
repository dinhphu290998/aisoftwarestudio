/* ==========================================================================
   AppSpy Pro — Live Android & iOS Market Intelligence (AppStoreSpy-Grade)
   Features:
   - Dual-Store Live Data: Google Play (Android) + Apple App Store (iOS)
   - 25 Countries, 32 Categories, Free-Form Search & Direct Package/URL Lookup
   - 14 Real Numeric/Date/Monetization Filters (Min/Max Installs, Monthly DL,
     Est. Revenue, Rating, Reviews, Release Date From/To, Updated Within Days,
     Free/Paid, IAP, Ads)
   - Publisher Spy (Live full studio portfolio)
   - Deep-Dive Modal (5★-1★ Histogram, Live Similar Competitors, Publisher Apps,
     Live User Reviews with Pain-Point Filter)
   - Persistent Watchlist (localStorage) + Side-by-Side 4-App Compare Matrix
   - Full Bilingual EN <-> VI & Responsive Multi-Screen Layout
   ========================================================================== */
(function () {
  'use strict';

  var WATCHLIST_KEY = 'ua_appspy_watchlist_v1';

  function loadWatchlist() {
    try {
      var raw = localStorage.getItem(WATCHLIST_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveWatchlist(list) {
    try {
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify(list.slice(0, 60)));
    } catch (e) {}
  }

  var state = {
    workspace: 'explorer', // 'explorer' | 'publisher' | 'watchlist' | 'keywords'
    store: 'android', // 'android' | 'ios'
    collection: 'TOP_FREE',
    category: 'TOOLS',
    country: 'us',
    query: '',
    num: 55,
    showAdvancedFilters: true,

    // Real numeric, date & monetization filters
    filters: {
      minInstalls: '',
      maxInstalls: '',
      minMonthlyDl: '',
      maxMonthlyDl: '',
      minRevenue: '',
      minRating: '',
      minRatingsCount: '',
      releasedFrom: '',
      releasedTo: '',
      updatedWithinDays: '',
      pricing: 'all', // all | free | paid
      hasIap: 'any',  // any | yes | no
      hasAds: 'any',  // any | yes | no
    },
    sortBy: 'rank',

    loading: false,
    loadedOnce: false,
    rawItems: [],
    filteredItems: [],
    fetchedAt: null,
    durationMs: null,
    cached: false,
    error: null,

    // Deep-dive modal state
    selectedApp: null,
    modalTab: 'overview', // overview | similar | publisher | reviews
    modalDetailLoading: false,
    modalDetail: null,
    reviewPainOnly: false,

    // Publisher Spy workspace state
    pubQuery: '',
    pubLoading: false,
    pubError: null,
    pubData: null,

    // Watchlist & Side-by-Side Compare
    watchlist: loadWatchlist(),
    compareIds: [],
    compareOpen: false,
  };

  function getLang() {
    try {
      var l = (document.documentElement.lang || '').toLowerCase();
      if (l === 'vi' || l === 'en') return l;
    } catch (e) {}
    return 'en';
  }

  function isVi() {
    return getLang() === 'vi';
  }

  var T = {
    en: {
      badge: 'APPSTORE SPY · REAL-TIME ANDROID & iOS MARKET INTELLIGENCE',
      title: 'AppStore Spy: Live App Explorer, Top Charts & Publisher Intelligence',
      subtitle: 'Query live Google Play & Apple App Store data across 25 countries and 32 categories — slice real apps by exact installs, monthly downloads, est. revenue, release dates, IAP/Ads flags, similar rivals, and live user reviews.',
      wsExplorer: 'App Explorer & Charts',
      wsPublisher: 'Publisher Spy',
      wsWatchlist: 'Watchlist',
      wsKeywords: 'ASO Keyword Sniper',
      storeAndroid: 'Google Play (Android)',
      storeIos: 'App Store (iOS)',
      colTopFree: 'Top Free',
      colGrossing: 'Top Grossing',
      colPaid: 'Top Paid',
      colRising: 'Rising / Breakout',
      lblCountry: 'Country (25 Markets)',
      lblCategory: 'Store Category (32)',
      lblPool: 'Scan Depth',
      lblSearch: 'Search Keyword / Package ID / Store URL',
      searchPlaceholder: 'e.g. emoji battery, pdf scanner, com.xxx.yyy, or Play/App Store URL...',
      btnScan: 'Fetch Live Data',
      btnScanning: 'Fetching...',
      btnFilters: 'Advanced Filters',
      btnResetFilters: 'Reset Filters',
      btnExport: 'Export CSV',
      btnCompare: 'Compare',
      fMinInstalls: 'Min Installs',
      fMaxInstalls: 'Max Installs',
      fMinMonthlyDl: 'Min Monthly DL',
      fMinRevenue: 'Min Est. Rev ($/mo)',
      fMinRating: 'Min Rating (★)',
      fMinReviews: 'Min Ratings Count',
      fRelFrom: 'Released From',
      fRelTo: 'Released To',
      fUpdDays: 'Updated Within (Days)',
      fPricing: 'Pricing',
      fIap: 'In-App Purchases (IAP)',
      fAds: 'Contains Ads',
      fSort: 'Sort Results By',
      optAll: 'All',
      optAny: 'Any',
      optFree: 'Free Only',
      optPaid: 'Paid Only',
      optYes: 'Yes',
      optNo: 'No',
      quickPresets: 'Quick Filters:',
      qpIndie: 'Indie (<100K)',
      qpScaling: 'Scaling (100K–1M)',
      qpNew90: 'Released ≤90d',
      qpUpd14: 'Updated ≤14d',
      qpHighRated: 'Rating ≥4.5★',
      qpHybrid: 'Ads + IAP',
      sortRank: '# Chart Rank',
      sortInstDesc: 'Total Installs (High → Low)',
      sortInstAsc: 'Total Installs (Low → High)',
      sortMoDlDesc: 'Est. Monthly Downloads (Hot)',
      sortRevDesc: 'Est. Monthly Revenue ($)',
      sortRatingDesc: 'Rating ★ (Highest)',
      sortRatingsCount: 'Ratings Count (Most)',
      sortRelDesc: 'Newest Released',
      sortUpdDesc: 'Most Recently Updated',
      kpiMatching: 'Matching Real Apps',
      kpiTotalInstalls: 'Combined Installs',
      kpiEstMoDl: 'Est. Monthly Downloads',
      kpiEstRev: 'Est. Monthly Revenue',
      kpiPoolNote: 'from live pool',
      kpiAvg: 'Avg',
      kpiEstDisclaimer: 'Modeled from velocity, IAP/Ads & country tier',
      thRank: '#',
      thApp: 'Application & Publisher',
      thCategory: 'Category',
      thInstalls: 'Total Installs',
      thMonthlyDl: 'Est. Monthly DL',
      thRevenue: 'Est. Revenue / Mo',
      thRating: 'Rating',
      thDates: 'Released / Updated',
      thActions: 'Inspect',
      loadingTitle: 'Fetching live store charts & full app metadata...',
      loadingSub: 'Pulling real install counts, release dates, rating histograms, IAP/Ads flags, and velocity metrics directly from the store.',
      emptyTitle: 'No apps in the live pool match your active filter criteria',
      emptySub: 'Try widening your Min/Max numeric filters, increasing Scan Depth (to 80), or searching a specific keyword.',
      btnInspect: 'Inspect',
      newTag: 'NEW',
      perDay: '/d',
      perMo: '/mo',
      updLabel: 'Upd',
      today: 'today',
      ago: 'ago',
      daysOld: 'd old',
      // Modal
      mTabOverview: 'Overview & Ratings',
      mTabSimilar: 'Similar Competitors',
      mTabPublisher: 'Publisher Portfolio',
      mTabReviews: 'Live User Reviews',
      mRatingDist: 'Live 5★ – 1★ Rating Distribution',
      mScreenshots: 'Store Listing Screenshots',
      mSummary: 'App Positioning & Description',
      mChangelog: 'Recent Release Notes',
      mLoadingIntel: 'Loading live similar competitors, publisher apps & user reviews...',
      mNoSimilar: 'No similar apps returned for this listing.',
      mNoPubApps: 'No other public apps found for this publisher.',
      mNoReviews: 'No recent reviews available for this region.',
      mPainOnly: 'Show 1★–3★ Pain Points Only',
      mOpenStore: 'Open Store',
      mSpyKw: 'Spy ASO Keywords',
      mFullPubSpy: 'Open Full Publisher Spy',
      mSaveWatch: 'Save to Watchlist',
      mSavedWatch: 'Saved ★',
      mClose: 'Close',
      // Publisher Spy
      pubTitle: 'Publisher & Studio Intelligence Spy',
      pubSubtitle: 'Enter any developer name or ID (or click any publisher name in Explorer) to pull their entire live app portfolio, total installs, rating health, and release cadence.',
      pubPlaceholder: 'Developer name or Google Play Dev ID (e.g. Voodoo, SayGames, AI Software Studio...)',
      pubBtn: 'Spy Publisher',
      pubTotalApps: 'Published Apps',
      pubTotalInstalls: 'Portfolio Installs',
      pubAvgRating: 'Avg Portfolio Rating',
      pubEmpty: 'Enter a developer name above or click any publisher name in App Explorer.',
      // Watchlist & Compare
      wlTitle: 'Saved Watchlist & Competitor Collections',
      wlSubtitle: 'Track target competitors and compare up to 4 apps side-by-side.',
      wlEmpty: 'Your watchlist is empty. Click the ☆ star icon on any app in App Explorer to save it here.',
      wlRemove: 'Remove',
      cmpTitle: 'Side-by-Side App Comparison Matrix',
      cmpSelectHint: 'Check 2–4 apps in the table to compare side-by-side.',
      // Categories
      cat_APPLICATION: 'All Applications',
      cat_TOOLS: 'Tools & Utilities',
      cat_PRODUCTIVITY: 'Productivity',
      cat_PERSONALIZATION: 'Personalization',
      cat_PHOTOGRAPHY: 'Photography',
      cat_VIDEO_PLAYERS: 'Video Players & Editors',
      cat_MUSIC_AND_AUDIO: 'Music & Audio',
      cat_ENTERTAINMENT: 'Entertainment',
      cat_FINANCE: 'Finance',
      cat_HEALTH_AND_FITNESS: 'Health & Fitness',
      cat_EDUCATION: 'Education',
      cat_LIFESTYLE: 'Lifestyle',
      cat_COMMUNICATION: 'Communication',
      cat_ART_AND_DESIGN: 'Art & Design',
      cat_BUSINESS: 'Business',
      cat_SOCIAL: 'Social',
      cat_WEATHER: 'Weather',
      cat_BOOKS_AND_REFERENCE: 'Books & Reference',
      cat_NEWS_AND_MAGAZINES: 'News & Magazines',
      cat_SHOPPING: 'Shopping',
      cat_TRAVEL_AND_LOCAL: 'Travel & Local',
      cat_AUTO_AND_VEHICLES: 'Auto & Vehicles',
      cat_MEDICAL: 'Medical',
      cat_MAPS_AND_NAVIGATION: 'Maps & Navigation',
      cat_GAME: 'All Games',
      cat_GAME_CASUAL: 'Games · Casual',
      cat_GAME_PUZZLE: 'Games · Puzzle',
      cat_GAME_ACTION: 'Games · Action',
      cat_GAME_SIMULATION: 'Games · Simulation',
      cat_GAME_ARCADE: 'Games · Arcade',
      cat_GAME_STRATEGY: 'Games · Strategy',
      cat_GAME_ROLE_PLAYING: 'Games · RPG',
      cat_GAME_ADVENTURE: 'Games · Adventure',
    },
    vi: {
      badge: 'APPSTORE SPY · PHÂN TÍCH DỮ LIỆU THỰC ANDROID & iOS',
      title: 'AppStore Spy: Khám Phá Top App, Lọc Chuyên Sâu & Soi Publisher',
      subtitle: 'Truy vấn dữ liệu trực tiếp từ Google Play & Apple App Store tại 25 quốc gia và 32 danh mục — lọc thật theo khoảng Install Min–Max, lượt tải/tháng, doanh thu ước tính, ngày ra mắt, cờ Ads/IAP, đối thủ tương tự và đánh giá thực của người dùng.',
      wsExplorer: 'Khám Phá App & Top Chart',
      wsPublisher: 'Soi Publisher (Studio)',
      wsWatchlist: 'Theo Dõi (Watchlist)',
      wsKeywords: 'Săn Từ Khóa ASO',
      storeAndroid: 'Google Play (Android)',
      storeIos: 'App Store (iOS)',
      colTopFree: 'Top Miễn Phí',
      colGrossing: 'Top Doanh Thu',
      colPaid: 'Top Trả Phí',
      colRising: 'Mới Nổi (Rising)',
      lblCountry: 'Quốc gia (25 Thị trường)',
      lblCategory: 'Danh mục Store (32)',
      lblPool: 'Số lượng quét',
      lblSearch: 'Tìm Từ khóa / Ngách / Package ID / Link Store',
      searchPlaceholder: 'VD: emoji battery, pdf scanner, com.xxx.yyy, hoặc dán link Google Play / App Store...',
      btnScan: 'Quét Dữ Liệu Thực',
      btnScanning: 'Đang tải...',
      btnFilters: 'Bộ Lọc Chuyên Sâu',
      btnResetFilters: 'Xóa Bộ Lọc',
      btnExport: 'Xuất CSV',
      btnCompare: 'So Sánh',
      fMinInstalls: 'Install Tối Thiểu',
      fMaxInstalls: 'Install Tối Đa',
      fMinMonthlyDl: 'Tải/Tháng Min',
      fMinRevenue: 'Doanh Thu Min ($/th)',
      fMinRating: 'Sao Tối Thiểu (★)',
      fMinReviews: 'Lượt Đánh Giá Min',
      fRelFrom: 'Ra Mắt Từ Ngày',
      fRelTo: 'Ra Mắt Đến Ngày',
      fUpdDays: 'Cập Nhật Trong (Ngày)',
      fPricing: 'Giá App',
      fIap: 'Mua Trong App (IAP)',
      fAds: 'Chứa Quảng Cáo (Ads)',
      fSort: 'Sắp Xếp Kết Quả',
      optAll: 'Tất cả',
      optAny: 'Bất kỳ',
      optFree: 'Chỉ Miễn phí',
      optPaid: 'Chỉ Trả phí',
      optYes: 'Có',
      optNo: 'Không',
      quickPresets: 'Lọc nhanh:',
      qpIndie: 'Indie (<100K)',
      qpScaling: 'Đang Scale (100K–1M)',
      qpNew90: 'Ra mắt ≤90 ngày',
      qpUpd14: 'Cập nhật ≤14 ngày',
      qpHighRated: 'Đánh giá ≥4.5★',
      qpHybrid: 'Hybrid (Ads+IAP)',
      sortRank: '# Thứ hạng Top Chart',
      sortInstDesc: 'Tổng Install (Cao → Thấp)',
      sortInstAsc: 'Tổng Install (Thấp → Cao · Soi đối thủ yếu)',
      sortMoDlDesc: 'Lượt Tải / Tháng (Hot nhất)',
      sortRevDesc: 'Doanh Thu Ước Tính / Tháng ($)',
      sortRatingDesc: 'Điểm Đánh Giá ★ (Cao nhất)',
      sortRatingsCount: 'Nhiều Lượt Đánh Giá Nhất',
      sortRelDesc: 'Mới Ra Mắt Nhất',
      sortUpdDesc: 'Mới Cập Nhật Nhất',
      kpiMatching: 'App Khớp Bộ Lọc Thực',
      kpiTotalInstalls: 'Tổng Lượt Install Thực',
      kpiEstMoDl: 'Ước Tính Tải / Tháng',
      kpiEstRev: 'Ước Tính Doanh Thu / Tháng',
      kpiPoolNote: 'từ tập dữ liệu live',
      kpiAvg: 'TB',
      kpiEstDisclaimer: 'Ước tính từ tốc độ tải, cờ IAP/Ads & hệ số quốc gia',
      thRank: '#',
      thApp: 'Ứng Dụng & Publisher',
      thCategory: 'Danh Mục',
      thInstalls: 'Tổng Install',
      thMonthlyDl: 'Tải / Tháng (Ước tính)',
      thRevenue: 'Doanh Thu / Tháng',
      thRating: 'Đánh Giá',
      thDates: 'Ra Mắt / Cập Nhật',
      thActions: 'Soi App',
      loadingTitle: 'Đang truy vấn trực tiếp dữ liệu từ Store & đọc chi tiết từng App...',
      loadingSub: 'Lấy số lượt install thực tế, ngày ra mắt, biểu đồ sao, cờ IAP/Ads và tính tốc độ tăng trưởng.',
      emptyTitle: 'Không có App nào trong tập quét live khớp bộ lọc hiện tại',
      emptySub: 'Hãy nới lỏng ngưỡng Min/Max, tăng Số lượng quét lên 80 hoặc nhập từ khóa ngách cụ thể để quét sâu hơn.',
      btnInspect: 'Soi App',
      newTag: 'MỚI',
      perDay: '/ng',
      perMo: '/th',
      updLabel: 'CN',
      today: 'hôm nay',
      ago: 'trước',
      daysOld: 'ngày',
      // Modal
      mTabOverview: 'Tổng Quan & Sao',
      mTabSimilar: 'Đối Thủ Tương Tự',
      mTabPublisher: 'App Cùng Publisher',
      mTabReviews: 'Review Người Dùng',
      mRatingDist: 'Phân Bố Đánh Giá Thực 5★ – 1★',
      mScreenshots: 'Ảnh Chụp Màn Hình Trên Store',
      mSummary: 'Mô Tả & Định Vị Sản Phẩm',
      mChangelog: 'Ghi Chú Bản Cập Nhật Gần Nhất',
      mLoadingIntel: 'Đang tải trực tiếp danh sách đối thủ tương tự, app cùng studio & review mới nhất...',
      mNoSimilar: 'Store không trả về danh sách app tương tự cho ứng dụng này.',
      mNoPubApps: 'Không tìm thấy ứng dụng công khai nào khác của nhà phát triển này.',
      mNoReviews: 'Chưa có review mới nhất tại thị trường này.',
      mPainOnly: 'Chỉ lọc Review 1★–3★ (Soi lỗi đối thủ)',
      mOpenStore: 'Mở Store',
      mSpyKw: 'Soi Từ Khóa ASO',
      mFullPubSpy: 'Soi Toàn Bộ Studio Này',
      mSaveWatch: 'Lưu Theo Dõi',
      mSavedWatch: 'Đã Lưu ★',
      mClose: 'Đóng',
      // Publisher Spy
      pubTitle: 'Soi Toàn Bộ Danh Mục Nhà Phát Triển (Publisher Spy)',
      pubSubtitle: 'Nhập tên Studio / Developer ID (hoặc bấm trực tiếp vào tên Publisher trong bảng) để kéo toàn bộ App thực tế của họ, tổng lượt tải và mô hình kiếm tiền.',
      pubPlaceholder: 'Nhập tên Studio hoặc Google Play Dev ID (VD: Voodoo, SayGames, AI Software Studio...)',
      pubBtn: 'Soi Publisher',
      pubTotalApps: 'Tổng Số App',
      pubTotalInstalls: 'Tổng Install Của Studio',
      pubAvgRating: 'Điểm TB Portfolio',
      pubEmpty: 'Nhập tên nhà phát triển ở trên hoặc bấm vào bất kỳ tên Publisher nào trong bảng Khám Phá App.',
      // Watchlist & Compare
      wlTitle: 'Danh Sách Theo Dõi (Watchlist) & So Sánh Đối Thủ',
      wlSubtitle: 'Lưu các App mục tiêu để theo dõi dài hạn và so sánh trực tiếp tối đa 4 App cùng lúc.',
      wlEmpty: 'Chưa có App nào trong Watchlist. Hãy bấm biểu tượng ngôi sao ☆ ở bảng Khám Phá App để lưu.',
      wlRemove: 'Gỡ',
      cmpTitle: 'Bảng So Sánh Đối Thủ Trực Diện (Side-by-Side)',
      cmpSelectHint: 'Tích chọn 2–4 App trong bảng để mở bảng so sánh trực diện.',
      // Categories
      cat_APPLICATION: 'Tất cả Ứng dụng',
      cat_TOOLS: 'Công cụ (Tools)',
      cat_PRODUCTIVITY: 'Năng suất (Productivity)',
      cat_PERSONALIZATION: 'Cá nhân hóa (Personalization)',
      cat_PHOTOGRAPHY: 'Nhiếp ảnh (Photography)',
      cat_VIDEO_PLAYERS: 'Trình phát & Sửa Video',
      cat_MUSIC_AND_AUDIO: 'Nhạc & Âm thanh',
      cat_ENTERTAINMENT: 'Giải trí (Entertainment)',
      cat_FINANCE: 'Tài chính (Finance)',
      cat_HEALTH_AND_FITNESS: 'Sức khỏe & Thể hình',
      cat_EDUCATION: 'Giáo dục (Education)',
      cat_LIFESTYLE: 'Phong cách sống',
      cat_COMMUNICATION: 'Liên lạc (Communication)',
      cat_ART_AND_DESIGN: 'Nghệ thuật & Thiết kế',
      cat_BUSINESS: 'Doanh nghiệp (Business)',
      cat_SOCIAL: 'Mạng xã hội (Social)',
      cat_WEATHER: 'Thời tiết (Weather)',
      cat_BOOKS_AND_REFERENCE: 'Sách & Tham khảo',
      cat_NEWS_AND_MAGAZINES: 'Tin tức & Tạp chí',
      cat_SHOPPING: 'Mua sắm (Shopping)',
      cat_TRAVEL_AND_LOCAL: 'Du lịch & Địa phương',
      cat_AUTO_AND_VEHICLES: 'Xe cộ (Auto)',
      cat_MEDICAL: 'Y tế (Medical)',
      cat_MAPS_AND_NAVIGATION: 'Bản đồ & Dẫn đường',
      cat_GAME: 'Tất cả Game',
      cat_GAME_CASUAL: 'Game Casual',
      cat_GAME_PUZZLE: 'Game Puzzle',
      cat_GAME_ACTION: 'Game Action',
      cat_GAME_SIMULATION: 'Game Simulation',
      cat_GAME_ARCADE: 'Game Arcade',
      cat_GAME_STRATEGY: 'Game Strategy',
      cat_GAME_ROLE_PLAYING: 'Game RPG',
      cat_GAME_ADVENTURE: 'Game Adventure',
    },
  };

  function tr(key) {
    var d = isVi() ? T.vi : T.en;
    return d[key] || T.en[key] || key;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtCompact(n) {
    if (!n || n <= 0) return '—';
    if (n >= 1e9) return (n / 1e9).toFixed(2) + 'B';
    if (n >= 1e6) return (n / 1e6).toFixed(n >= 10e6 ? 1 : 2) + 'M';
    if (n >= 1e3) return (n / 1e3).toFixed(n >= 100e3 ? 0 : 1) + 'K';
    return String(Math.round(n));
  }

  function fmtMoney(n) {
    if (!n || n <= 0) return '—';
    return '$' + fmtCompact(n);
  }

  function fmtRel(ts) {
    if (!ts) return '—';
    var d = Math.max(0, Math.floor((Date.now() - ts) / 86400000));
    if (d === 0) return tr('today');
    if (d < 30) return d + (isVi() ? 'ng ' : 'd ') + tr('ago');
    if (d < 365) return Math.floor(d / 30) + (isVi() ? 'th ' : 'mo ') + tr('ago');
    return (d / 365).toFixed(1) + (isVi() ? 'n ' : 'y ') + tr('ago');
  }

  function fmtDate(ts, fallback) {
    if (fallback) return fallback;
    if (!ts) return '—';
    try {
      return new Date(ts).toLocaleDateString(isVi() ? 'vi-VN' : 'en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch (e) {
      return '—';
    }
  }

  var COUNTRIES = [
    ['us', '🇺🇸 United States (US)'],
    ['vn', '🇻🇳 Việt Nam (VN)'],
    ['gb', '🇬🇧 United Kingdom (GB)'],
    ['de', '🇩🇪 Germany (DE)'],
    ['fr', '🇫🇷 France (FR)'],
    ['jp', '🇯🇵 Japan (JP)'],
    ['kr', '🇰🇷 South Korea (KR)'],
    ['ca', '🇨🇦 Canada (CA)'],
    ['au', '🇦🇺 Australia (AU)'],
    ['es', '🇪🇸 Spain (ES)'],
    ['it', '🇮🇹 Italy (IT)'],
    ['nl', '🇳🇱 Netherlands (NL)'],
    ['pl', '🇵🇱 Poland (PL)'],
    ['sg', '🇸🇬 Singapore (SG)'],
    ['tw', '🇹🇼 Taiwan (TW)'],
    ['sa', '🇸🇦 Saudi Arabia (SA)'],
    ['ae', '🇦🇪 UAE (AE)'],
    ['br', '🇧🇷 Brazil (BR)'],
    ['mx', '🇲🇽 Mexico (MX)'],
    ['tr', '🇹🇷 Turkey (TR)'],
    ['th', '🇹🇭 Thailand (TH)'],
    ['my', '🇲🇾 Malaysia (MY)'],
    ['id', '🇮🇩 Indonesia (ID)'],
    ['ph', '🇵🇭 Philippines (PH)'],
    ['in', '🇮🇳 India (IN)'],
  ];

  var CATEGORY_KEYS = [
    'APPLICATION', 'TOOLS', 'PRODUCTIVITY', 'PERSONALIZATION', 'PHOTOGRAPHY',
    'VIDEO_PLAYERS', 'MUSIC_AND_AUDIO', 'ENTERTAINMENT', 'FINANCE', 'HEALTH_AND_FITNESS',
    'EDUCATION', 'LIFESTYLE', 'COMMUNICATION', 'ART_AND_DESIGN', 'BUSINESS',
    'SOCIAL', 'WEATHER', 'BOOKS_AND_REFERENCE', 'NEWS_AND_MAGAZINES', 'SHOPPING',
    'TRAVEL_AND_LOCAL', 'AUTO_AND_VEHICLES', 'MEDICAL', 'MAPS_AND_NAVIGATION',
    'GAME', 'GAME_CASUAL', 'GAME_PUZZLE', 'GAME_ACTION', 'GAME_SIMULATION',
    'GAME_ARCADE', 'GAME_STRATEGY', 'GAME_ROLE_PLAYING', 'GAME_ADVENTURE',
  ];

  function countActiveFilters() {
    var f = state.filters;
    var c = 0;
    if (f.minInstalls !== '') c++;
    if (f.maxInstalls !== '') c++;
    if (f.minMonthlyDl !== '') c++;
    if (f.maxMonthlyDl !== '') c++;
    if (f.minRevenue !== '') c++;
    if (f.minRating !== '') c++;
    if (f.minRatingsCount !== '') c++;
    if (f.releasedFrom !== '') c++;
    if (f.releasedTo !== '') c++;
    if (f.updatedWithinDays !== '') c++;
    if (f.pricing !== 'all') c++;
    if (f.hasIap !== 'any') c++;
    if (f.hasAds !== 'any') c++;
    return c;
  }

  function applyRealFilters() {
    var f = state.filters;
    var now = Date.now();
    var minInst = f.minInstalls !== '' ? Number(f.minInstalls) : null;
    var maxInst = f.maxInstalls !== '' ? Number(f.maxInstalls) : null;
    var minMoDl = f.minMonthlyDl !== '' ? Number(f.minMonthlyDl) : null;
    var maxMoDl = f.maxMonthlyDl !== '' ? Number(f.maxMonthlyDl) : null;
    var minRev = f.minRevenue !== '' ? Number(f.minRevenue) : null;
    var minRat = f.minRating !== '' ? Number(f.minRating) : null;
    var minRatCnt = f.minRatingsCount !== '' ? Number(f.minRatingsCount) : null;
    var relFromTs = f.releasedFrom ? Date.parse(f.releasedFrom) : null;
    var relToTs = f.releasedTo ? Date.parse(f.releasedTo) + 86399999 : null;
    var updDays = f.updatedWithinDays !== '' ? Number(f.updatedWithinDays) : null;

    var list = state.rawItems.filter(function (a) {
      var inst = a.maxInstalls || a.minInstalls || 0;
      if (minInst !== null && !isNaN(minInst) && inst < minInst) return false;
      if (maxInst !== null && !isNaN(maxInst) && inst > maxInst) return false;
      if (minMoDl !== null && !isNaN(minMoDl) && (a.estMonthlyDownloads || 0) < minMoDl) return false;
      if (maxMoDl !== null && !isNaN(maxMoDl) && (a.estMonthlyDownloads || 0) > maxMoDl) return false;
      if (minRev !== null && !isNaN(minRev) && (a.estMonthlyRevenue || 0) < minRev) return false;
      if (minRat !== null && !isNaN(minRat) && (a.score || 0) < minRat) return false;
      if (minRatCnt !== null && !isNaN(minRatCnt) && (a.ratings || 0) < minRatCnt) return false;
      if (relFromTs && !isNaN(relFromTs)) {
        if (!a.releasedTimestamp || a.releasedTimestamp < relFromTs) return false;
      }
      if (relToTs && !isNaN(relToTs)) {
        if (!a.releasedTimestamp || a.releasedTimestamp > relToTs) return false;
      }
      if (updDays !== null && !isNaN(updDays) && updDays > 0) {
        if (!a.updatedTimestamp || (now - a.updatedTimestamp) > updDays * 86400000) return false;
      }
      if (f.pricing === 'free' && !a.free) return false;
      if (f.pricing === 'paid' && a.free) return false;
      if (f.hasIap === 'yes' && !a.offersIAP) return false;
      if (f.hasIap === 'no' && a.offersIAP) return false;
      if (f.hasAds === 'yes' && !a.adSupported) return false;
      if (f.hasAds === 'no' && a.adSupported) return false;
      return true;
    });

    list.sort(function (a, b) {
      var ai = a.maxInstalls || a.minInstalls || 0;
      var bi = b.maxInstalls || b.minInstalls || 0;
      switch (state.sortBy) {
        case 'installs_desc': return bi - ai;
        case 'installs_asc': return ai - bi;
        case 'monthly_dl_desc': return (b.estMonthlyDownloads || 0) - (a.estMonthlyDownloads || 0);
        case 'revenue_desc': return (b.estMonthlyRevenue || 0) - (a.estMonthlyRevenue || 0);
        case 'rating_desc': return (b.score || 0) - (a.score || 0);
        case 'ratings_count_desc': return (b.ratings || 0) - (a.ratings || 0);
        case 'released_desc': return (b.releasedTimestamp || 0) - (a.releasedTimestamp || 0);
        case 'updated_desc': return (b.updatedTimestamp || 0) - (a.updatedTimestamp || 0);
        default: return (a.rank || 999) - (b.rank || 999);
      }
    });

    state.filteredItems = list;
  }

  function isInWatchlist(appId) {
    return state.watchlist.some(function (w) { return w.appId === appId; });
  }

  function findAppById(appId) {
    var fromRaw = state.rawItems.find(function (a) { return a.appId === appId; });
    if (fromRaw) return fromRaw;
    var fromWl = state.watchlist.find(function (a) { return a.appId === appId; });
    if (fromWl) return fromWl;
    if (state.pubData && Array.isArray(state.pubData.apps)) {
      var fromPub = state.pubData.apps.find(function (a) { return a.appId === appId; });
      if (fromPub) return fromPub;
    }
    return null;
  }

  function renderHeaderShell() {
    var el = document.getElementById('appspyHeaderShell');
    if (!el) return;

    var tabs = [
      ['explorer', '🔍 ' + tr('wsExplorer')],
      ['publisher', '🏢 ' + tr('wsPublisher')],
      ['watchlist', '⭐ ' + tr('wsWatchlist') + (state.watchlist.length ? ' (' + state.watchlist.length + ')' : '')],
      ['keywords', '🎯 ' + tr('wsKeywords')],
    ];

    var tabsHtml = tabs.map(function (t) {
      var active = state.workspace === t[0];
      return '<button type="button" onclick="window.appSpySetWorkspace(\'' + t[0] + '\')" class="px-3 py-2 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap ' +
        (active ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900') + '">' +
        esc(t[1]) + '</button>';
    }).join('');

    el.innerHTML =
      '<div class="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5 shadow-2xs space-y-4">' +
        '<div class="flex flex-col xl:flex-row xl:items-center justify-between gap-4">' +
          '<div class="space-y-1 max-w-3xl">' +
            '<div class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-indigo-600">' +
              '<span class="relative flex h-2 w-2"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span></span>' +
              '<span>' + esc(tr('badge')) + '</span>' +
            '</div>' +
            '<h2 class="text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight">' + esc(tr('title')) + '</h2>' +
            '<p class="text-xs sm:text-[13px] text-slate-600 leading-relaxed">' + esc(tr('subtitle')) + '</p>' +
          '</div>' +
          '<div class="flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200 overflow-x-auto no-scrollbar touch-scroll-x self-start xl:self-center shrink-0 max-w-full">' +
            tabsHtml +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function renderExplorerView() {
    applyRealFilters();
    var items = state.filteredItems;
    var activeFilterCnt = countActiveFilters();

    var totalInst = 0, totalMoDl = 0, totalRev = 0, maxInstInList = 1;
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var ins = it.maxInstalls || it.minInstalls || 0;
      totalInst += ins;
      totalMoDl += (it.estMonthlyDownloads || 0);
      totalRev += (it.estMonthlyRevenue || 0);
      if (ins > maxInstInList) maxInstInList = ins;
    }

    var countryOpts = COUNTRIES.map(function (c) {
      return '<option value="' + c[0] + '"' + (state.country === c[0] ? ' selected' : '') + '>' + esc(c[1]) + '</option>';
    }).join('');

    var catOpts = CATEGORY_KEYS.map(function (k) {
      return '<option value="' + k + '"' + (state.category === k ? ' selected' : '') + '>' + esc(tr('cat_' + k)) + '</option>';
    }).join('');

    var poolOpts = [30, 55, 80].map(function (n) {
      return '<option value="' + n + '"' + (state.num === n ? ' selected' : '') + '>Top ' + n + ' live</option>';
    }).join('');

    var collections = [
      ['TOP_FREE', '🔥 ' + tr('colTopFree')],
      ['GROSSING', '💰 ' + tr('colGrossing')],
      ['TOP_PAID', '💎 ' + tr('colPaid')],
      ['TOP_RISING', '🚀 ' + tr('colRising')],
    ];

    var colHtml = collections.map(function (c) {
      var act = state.collection === c[0] && !state.query;
      return '<button type="button" onclick="window.appSpySelectCollection(\'' + c[0] + '\')" class="px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer whitespace-nowrap ' +
        (act ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs' : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300') + '">' +
        esc(c[1]) + '</button>';
    }).join('');

    var f = state.filters;
    var advHtml = state.showAdvancedFilters
      ? '<div class="pt-4 border-t border-slate-100 space-y-3.5">' +
          // Quick realistic filter presets
          '<div class="flex flex-wrap items-center gap-1.5 text-[11px]">' +
            '<span class="font-bold text-slate-500 mr-1">' + esc(tr('quickPresets')) + '</span>' +
            '<button type="button" onclick="window.appSpyApplyPreset(\'indie\')" class="px-2.5 py-1 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-semibold cursor-pointer">🔥 ' + esc(tr('qpIndie')) + '</button>' +
            '<button type="button" onclick="window.appSpyApplyPreset(\'scaling\')" class="px-2.5 py-1 rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 font-semibold cursor-pointer">🚀 ' + esc(tr('qpScaling')) + '</button>' +
            '<button type="button" onclick="window.appSpyApplyPreset(\'new90\')" class="px-2.5 py-1 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-semibold cursor-pointer">✨ ' + esc(tr('qpNew90')) + '</button>' +
            '<button type="button" onclick="window.appSpyApplyPreset(\'upd14\')" class="px-2.5 py-1 rounded-full bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 font-semibold cursor-pointer">⏱ ' + esc(tr('qpUpd14')) + '</button>' +
            '<button type="button" onclick="window.appSpyApplyPreset(\'rated\')" class="px-2.5 py-1 rounded-full bg-violet-50 hover:bg-violet-100 text-violet-700 border border-violet-200 font-semibold cursor-pointer">★ ' + esc(tr('qpHighRated')) + '</button>' +
            '<button type="button" onclick="window.appSpyApplyPreset(\'hybrid\')" class="px-2.5 py-1 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-semibold cursor-pointer">💰 ' + esc(tr('qpHybrid')) + '</button>' +
            (activeFilterCnt > 0 ? '<button type="button" onclick="window.appSpyResetFilters()" class="ml-auto px-2.5 py-1 rounded-full bg-slate-900 text-white font-bold cursor-pointer">✕ ' + esc(tr('btnResetFilters')) + ' (' + activeFilterCnt + ')</button>' : '') +
          '</div>' +

          // Real numeric & date filter grid (live oninput — updates results instantly without losing focus!)
          '<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">' +
            '<div><label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">' + esc(tr('fMinInstalls')) + '</label>' +
              '<input type="number" min="0" step="10000" value="' + esc(f.minInstalls) + '" placeholder="0" oninput="window.appSpySetFilter(\'minInstalls\', this.value, true)" onchange="window.appSpySetFilter(\'minInstalls\', this.value, false)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 font-mono text-xs text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none" /></div>' +
            '<div><label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">' + esc(tr('fMaxInstalls')) + '</label>' +
              '<input type="number" min="0" step="10000" value="' + esc(f.maxInstalls) + '" placeholder="∞" oninput="window.appSpySetFilter(\'maxInstalls\', this.value, true)" onchange="window.appSpySetFilter(\'maxInstalls\', this.value, false)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 font-mono text-xs text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none" /></div>' +
            '<div><label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">' + esc(tr('fMinMonthlyDl')) + '</label>' +
              '<input type="number" min="0" step="5000" value="' + esc(f.minMonthlyDl) + '" placeholder="0" oninput="window.appSpySetFilter(\'minMonthlyDl\', this.value, true)" onchange="window.appSpySetFilter(\'minMonthlyDl\', this.value, false)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 font-mono text-xs text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none" /></div>' +
            '<div><label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">' + esc(tr('fMinRevenue')) + '</label>' +
              '<input type="number" min="0" step="1000" value="' + esc(f.minRevenue) + '" placeholder="$0" oninput="window.appSpySetFilter(\'minRevenue\', this.value, true)" onchange="window.appSpySetFilter(\'minRevenue\', this.value, false)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 font-mono text-xs text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none" /></div>' +
            '<div><label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">' + esc(tr('fMinRating')) + '</label>' +
              '<input type="number" min="0" max="5" step="0.1" value="' + esc(f.minRating) + '" placeholder="0.0 – 5.0" oninput="window.appSpySetFilter(\'minRating\', this.value, true)" onchange="window.appSpySetFilter(\'minRating\', this.value, false)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 font-mono text-xs text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none" /></div>' +
            '<div><label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">' + esc(tr('fMinReviews')) + '</label>' +
              '<input type="number" min="0" step="100" value="' + esc(f.minRatingsCount) + '" placeholder="0" oninput="window.appSpySetFilter(\'minRatingsCount\', this.value, true)" onchange="window.appSpySetFilter(\'minRatingsCount\', this.value, false)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 font-mono text-xs text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none" /></div>' +
          '</div>' +

          // Date range, Updated days, Monetization & Sort
          '<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2.5 text-xs">' +
            '<div><label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">' + esc(tr('fRelFrom')) + '</label>' +
              '<input type="date" value="' + esc(f.releasedFrom) + '" onchange="window.appSpySetFilter(\'releasedFrom\', this.value, false)" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-900 focus:bg-white focus:border-indigo-500" /></div>' +
            '<div><label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">' + esc(tr('fRelTo')) + '</label>' +
              '<input type="date" value="' + esc(f.releasedTo) + '" onchange="window.appSpySetFilter(\'releasedTo\', this.value, false)" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-900 focus:bg-white focus:border-indigo-500" /></div>' +
            '<div><label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">' + esc(tr('fUpdDays')) + '</label>' +
              '<input type="number" min="1" step="1" value="' + esc(f.updatedWithinDays) + '" placeholder="e.g. 7, 30" oninput="window.appSpySetFilter(\'updatedWithinDays\', this.value, true)" onchange="window.appSpySetFilter(\'updatedWithinDays\', this.value, false)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 font-mono text-xs text-slate-900 focus:bg-white focus:border-indigo-500" /></div>' +
            '<div><label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">' + esc(tr('fPricing')) + '</label>' +
              '<select onchange="window.appSpySetFilter(\'pricing\', this.value, false)" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-800">' +
                '<option value="all"' + (f.pricing === 'all' ? ' selected' : '') + '>' + esc(tr('optAll')) + '</option>' +
                '<option value="free"' + (f.pricing === 'free' ? ' selected' : '') + '>' + esc(tr('optFree')) + '</option>' +
                '<option value="paid"' + (f.pricing === 'paid' ? ' selected' : '') + '>' + esc(tr('optPaid')) + '</option>' +
              '</select></div>' +
            '<div><label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">' + esc(tr('fIap')) + '</label>' +
              '<select onchange="window.appSpySetFilter(\'hasIap\', this.value, false)" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-800">' +
                '<option value="any"' + (f.hasIap === 'any' ? ' selected' : '') + '>' + esc(tr('optAny')) + '</option>' +
                '<option value="yes"' + (f.hasIap === 'yes' ? ' selected' : '') + '>' + esc(tr('optYes')) + '</option>' +
                '<option value="no"' + (f.hasIap === 'no' ? ' selected' : '') + '>' + esc(tr('optNo')) + '</option>' +
              '</select></div>' +
            '<div><label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">' + esc(tr('fAds')) + '</label>' +
              '<select onchange="window.appSpySetFilter(\'hasAds\', this.value, false)" class="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-800">' +
                '<option value="any"' + (f.hasAds === 'any' ? ' selected' : '') + '>' + esc(tr('optAny')) + '</option>' +
                '<option value="yes"' + (f.hasAds === 'yes' ? ' selected' : '') + '>' + esc(tr('optYes')) + '</option>' +
                '<option value="no"' + (f.hasAds === 'no' ? ' selected' : '') + '>' + esc(tr('optNo')) + '</option>' +
              '</select></div>' +
            '<div><label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">⇅ ' + esc(tr('fSort')) + '</label>' +
              '<select onchange="window.appSpySetSort(this.value)" class="w-full px-2 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50/50 text-xs font-bold text-indigo-900">' +
                '<option value="rank"' + (state.sortBy === 'rank' ? ' selected' : '') + '>' + esc(tr('sortRank')) + '</option>' +
                '<option value="installs_desc"' + (state.sortBy === 'installs_desc' ? ' selected' : '') + '>' + esc(tr('sortInstDesc')) + '</option>' +
                '<option value="installs_asc"' + (state.sortBy === 'installs_asc' ? ' selected' : '') + '>' + esc(tr('sortInstAsc')) + '</option>' +
                '<option value="monthly_dl_desc"' + (state.sortBy === 'monthly_dl_desc' ? ' selected' : '') + '>' + esc(tr('sortMoDlDesc')) + '</option>' +
                '<option value="revenue_desc"' + (state.sortBy === 'revenue_desc' ? ' selected' : '') + '>' + esc(tr('sortRevDesc')) + '</option>' +
                '<option value="rating_desc"' + (state.sortBy === 'rating_desc' ? ' selected' : '') + '>' + esc(tr('sortRatingDesc')) + '</option>' +
                '<option value="ratings_count_desc"' + (state.sortBy === 'ratings_count_desc' ? ' selected' : '') + '>' + esc(tr('sortRatingsCount')) + '</option>' +
                '<option value="released_desc"' + (state.sortBy === 'released_desc' ? ' selected' : '') + '>' + esc(tr('sortRelDesc')) + '</option>' +
                '<option value="updated_desc"' + (state.sortBy === 'updated_desc' ? ' selected' : '') + '>' + esc(tr('sortUpdDesc')) + '</option>' +
              '</select></div>' +
          '</div>' +
        '</div>'
      : '';

    // Table body
    var rowsHtml = '';
    if (state.loading) {
      rowsHtml =
        '<tr><td colspan="10" class="px-6 py-16 text-center">' +
          '<div class="inline-flex items-center justify-center w-11 h-11 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100 mb-3">' +
            '<svg class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3.5"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg>' +
          '</div>' +
          '<p class="text-sm font-bold text-slate-900">' + esc(tr('loadingTitle')) + '</p>' +
          '<p class="text-xs text-slate-500 mt-1 max-w-md mx-auto">' + esc(tr('loadingSub')) + '</p>' +
        '</td></tr>';
    } else if (state.error) {
      rowsHtml = '<tr><td colspan="10" class="px-6 py-12 text-center text-rose-600 text-sm font-semibold">⚠️ ' + esc(state.error) + '</td></tr>';
    } else if (items.length === 0) {
      rowsHtml =
        '<tr><td colspan="10" class="px-6 py-14 text-center">' +
          '<p class="text-sm font-bold text-slate-800">' + esc(tr('emptyTitle')) + '</p>' +
          '<p class="text-xs text-slate-500 mt-1">' + esc(tr('emptySub')) + '</p>' +
        '</td></tr>';
    } else {
      rowsHtml = items.map(function (app, idx) {
        var r = idx + 1;
        var rankCls = r === 1 ? 'bg-amber-400/20 text-amber-800 border-amber-300' : r === 2 ? 'bg-slate-200 text-slate-700 border-slate-300' : r === 3 ? 'bg-orange-100 text-orange-800 border-orange-200' : 'bg-slate-50 text-slate-600 border-slate-200';
        var ins = app.maxInstalls || app.minInstalls || 0;
        var pct = Math.max(6, Math.min(100, Math.round((Math.log10(Math.max(10, ins)) / Math.log10(Math.max(100, maxInstInList))) * 100)));
        var saved = isInWatchlist(app.appId);
        var checked = state.compareIds.indexOf(app.appId) !== -1;
        var isNew = app.ageDays !== null && app.ageDays <= 90;

        return '<tr class="hover:bg-indigo-50/35 transition">' +
          '<td class="pl-3 pr-1 py-3 whitespace-nowrap">' +
            '<div class="flex items-center gap-1.5">' +
              '<input type="checkbox" ' + (checked ? 'checked' : '') + ' onchange="window.appSpyToggleCompare(\'' + esc(app.appId) + '\')" class="w-3.5 h-3.5 rounded accent-indigo-600 cursor-pointer" title="' + esc(tr('btnCompare')) + '" />' +
              '<button type="button" onclick="window.appSpyToggleWatch(\'' + esc(app.appId) + '\')" class="text-sm leading-none cursor-pointer ' + (saved ? 'text-amber-500' : 'text-slate-300 hover:text-amber-400') + '" title="' + esc(tr('mSaveWatch')) + '">' + (saved ? '★' : '☆') + '</button>' +
            '</div>' +
          '</td>' +
          '<td class="px-2 py-3 whitespace-nowrap">' +
            '<span class="inline-flex items-center justify-center w-7 h-7 rounded-lg border font-mono text-xs font-extrabold ' + rankCls + '">' + r + '</span>' +
          '</td>' +
          '<td class="px-3 py-3 min-w-[260px]">' +
            '<div class="flex items-center gap-3">' +
              '<img src="' + esc(app.icon) + '" alt="" loading="lazy" onclick="window.appSpyInspect(\'' + esc(app.appId) + '\')" class="w-11 h-11 rounded-xl border border-slate-200 object-cover shrink-0 bg-slate-100 cursor-pointer" />' +
              '<div class="min-w-0">' +
                '<div class="flex items-center gap-1.5 flex-wrap">' +
                  '<button type="button" onclick="window.appSpyInspect(\'' + esc(app.appId) + '\')" class="font-bold text-slate-900 hover:text-indigo-600 text-[13px] truncate max-w-[220px] text-left cursor-pointer">' + esc(app.title) + '</button>' +
                  (isNew ? '<span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-extrabold uppercase">' + esc(tr('newTag')) + '</span>' : '') +
                  (app.offersIAP ? '<span class="px-1.5 py-0.5 rounded bg-violet-100 text-violet-700 text-[9px] font-bold">IAP</span>' : '') +
                  (app.adSupported ? '<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[9px] font-bold">Ads</span>' : '') +
                  (!app.free ? '<span class="px-1.5 py-0.5 rounded bg-sky-100 text-sky-800 text-[9px] font-bold">' + esc(app.priceText) + '</span>' : '') +
                '</div>' +
                '<button type="button" onclick="window.appSpyOpenPublisher(\'' + esc(app.developerId.replace(/'/g, '')) + '\', \'' + esc(app.developer.replace(/'/g, '')) + '\')" class="text-[11px] text-indigo-600 hover:underline font-medium truncate max-w-[240px] block text-left cursor-pointer">' + esc(app.developer) + ' ↗</button>' +
                '<div class="text-[10px] font-mono text-slate-400 truncate max-w-[240px]">' + esc(app.appId) + '</div>' +
              '</div>' +
            '</div>' +
          '</td>' +
          '<td class="px-3 py-3 whitespace-nowrap"><span class="px-2 py-1 rounded-md bg-slate-100 border border-slate-200 text-[11px] font-semibold text-slate-700">' + esc(app.genre) + '</span></td>' +
          '<td class="px-3 py-3 whitespace-nowrap min-w-[140px]">' +
            '<div class="flex items-baseline justify-between gap-2">' +
              '<span class="font-mono font-extrabold text-slate-900 text-xs">' + esc(fmtCompact(ins)) + '</span>' +
              '<span class="text-[10px] text-slate-400 font-mono">' + esc(app.installs) + '</span>' +
            '</div>' +
            '<div class="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden mt-1.5"><div class="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500" style="width:' + pct + '%"></div></div>' +
          '</td>' +
          '<td class="px-3 py-3 whitespace-nowrap">' +
            '<div class="font-mono text-xs font-bold text-emerald-700">~' + esc(fmtCompact(app.estMonthlyDownloads)) + esc(tr('perMo')) + '</div>' +
            '<div class="text-[10px] font-mono text-slate-400">~' + esc(fmtCompact(app.estDailyInstalls)) + esc(tr('perDay')) + '</div>' +
          '</td>' +
          '<td class="px-3 py-3 whitespace-nowrap">' +
            '<span class="font-mono text-xs font-bold text-indigo-700">' + esc(fmtMoney(app.estMonthlyRevenue)) + '</span>' +
          '</td>' +
          '<td class="px-3 py-3 whitespace-nowrap">' +
            '<div class="font-mono text-xs font-bold text-slate-900">★ ' + esc(app.scoreText) + '</div>' +
            '<div class="text-[10px] text-slate-500 font-mono">' + (app.ratings > 0 ? esc(fmtCompact(app.ratings)) : '—') + '</div>' +
          '</td>' +
          '<td class="px-3 py-3 whitespace-nowrap text-[11px]">' +
            '<div class="font-semibold text-slate-800">' + esc(fmtDate(app.releasedTimestamp, app.released)) + (app.ageDays !== null && app.ageDays <= 180 ? ' <span class="text-emerald-600 font-mono">(' + app.ageDays + esc(tr('daysOld')) + ')</span>' : '') + '</div>' +
            '<div class="text-[10px] text-slate-400">' + esc(tr('updLabel')) + ': ' + esc(fmtRel(app.updatedTimestamp)) + '</div>' +
          '</td>' +
          '<td class="px-3 py-3 whitespace-nowrap text-right">' +
            '<button type="button" onclick="window.appSpyInspect(\'' + esc(app.appId) + '\')" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-indigo-600 text-white text-[11px] font-bold transition cursor-pointer">' + esc(tr('btnInspect')) + ' →</button>' +
          '</td>' +
        '</tr>';
      }).join('');
    }

    return (
      '<div class="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5 shadow-2xs space-y-4">' +
        // Row 0: Store Switcher (Android vs iOS) + Chart Type Pills + Utility Buttons
        '<div class="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-100 pb-3.5">' +
          '<div class="flex flex-wrap items-center gap-2">' +
            '<div class="inline-flex p-0.5 rounded-lg bg-slate-100 border border-slate-200">' +
              '<button type="button" onclick="window.appSpySelectStore(\'android\')" class="px-3 py-1.5 rounded-md text-xs font-bold cursor-pointer transition ' + (state.store === 'android' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900') + '">🤖 ' + esc(tr('storeAndroid')) + '</button>' +
              '<button type="button" onclick="window.appSpySelectStore(\'ios\')" class="px-3 py-1.5 rounded-md text-xs font-bold cursor-pointer transition ' + (state.store === 'ios' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900') + '">🍎 ' + esc(tr('storeIos')) + '</button>' +
            '</div>' +
            '<div class="flex flex-wrap items-center gap-1.5">' + colHtml + '</div>' +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-2">' +
            (state.compareIds.length >= 2 ? '<button type="button" onclick="window.appSpyOpenCompare()" class="px-3 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold cursor-pointer shadow-xs">⚔️ ' + esc(tr('btnCompare')) + ' (' + state.compareIds.length + ')</button>' : '') +
            '<button type="button" onclick="window.appSpyToggleAdvFilters()" class="px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition ' + (state.showAdvancedFilters ? 'bg-indigo-50 border-indigo-300 text-indigo-700' : 'bg-white border-slate-300 text-slate-700') + '">🎛 ' + esc(tr('btnFilters')) + (activeFilterCnt ? ' (' + activeFilterCnt + ')' : '') + '</button>' +
            '<button type="button" onclick="window.appSpyExportCsv()" class="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer">⬇ ' + esc(tr('btnExport')) + '</button>' +
            '<button type="button" onclick="window.appSpyFetchCharts(true)" class="px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-indigo-600 text-white text-xs font-bold cursor-pointer shadow-xs">' + (state.loading ? esc(tr('btnScanning')) : '🔍 ' + esc(tr('btnScan'))) + '</button>' +
          '</div>' +
        '</div>' +

        // Row 1: Primary Live Query Controls
        '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">' +
          '<div class="lg:col-span-3">' +
            '<label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">' + esc(tr('lblCountry')) + '</label>' +
            '<select onchange="window.appSpyUpdateQuery(\'country\', this.value)" class="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-900">' + countryOpts + '</select>' +
          '</div>' +
          '<div class="lg:col-span-3">' +
            '<label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">' + esc(tr('lblCategory')) + '</label>' +
            '<select onchange="window.appSpyUpdateQuery(\'category\', this.value)" class="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-900">' + catOpts + '</select>' +
          '</div>' +
          '<div class="lg:col-span-2">' +
            '<label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">' + esc(tr('lblPool')) + '</label>' +
            '<select onchange="window.appSpyUpdateQuery(\'num\', Number(this.value))" class="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-900">' + poolOpts + '</select>' +
          '</div>' +
          '<div class="lg:col-span-4">' +
            '<label class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">' + esc(tr('lblSearch')) + '</label>' +
            '<div class="relative flex items-center">' +
              '<input id="appspyQueryInput" type="text" value="' + esc(state.query) + '" placeholder="' + esc(tr('searchPlaceholder')) + '" onkeydown="if(event.key===\'Enter\'){window.appSpySearchNow();}" class="w-full bg-white border border-slate-300 rounded-lg pl-3 pr-16 py-2 text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600" />' +
              (state.query ? '<button type="button" onclick="window.appSpyClearSearch()" class="absolute right-9 px-1.5 py-1 text-xs text-slate-400 hover:text-slate-700 cursor-pointer">✕</button>' : '') +
              '<button type="button" onclick="window.appSpySearchNow()" class="absolute right-1.5 px-2 py-1 rounded-md bg-slate-900 hover:bg-indigo-600 text-white text-xs cursor-pointer">🔍</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        advHtml +
      '</div>' +

      // KPI + Table Container (wrapped in #appspyExplorerResults so typing in filters updates ONLY results without losing input focus!)
      '<div id="appspyExplorerResults" class="space-y-4">' +
        renderExplorerResultsInner(items, totalInst, totalMoDl, totalRev, rowsHtml) +
      '</div>'
    );
  }

  function renderExplorerResultsInner(items, totalInst, totalMoDl, totalRev, rowsHtml) {
    var liveStamp = state.fetchedAt
      ? '<span class="inline-flex items-center gap-1.5 text-[10.5px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">' +
          '<span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>' +
          'LIVE · ' + esc(new Date(state.fetchedAt).toLocaleTimeString()) +
          (state.durationMs ? ' · ' + (state.durationMs / 1000).toFixed(1) + 's' : '') +
        '</span>'
      : '';

    return (
      '<div class="grid grid-cols-2 lg:grid-cols-4 gap-3">' +
        '<div class="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">' +
          '<div class="flex items-center justify-between gap-1"><span class="text-[10px] font-bold uppercase tracking-wider text-slate-500">' + esc(tr('kpiMatching')) + '</span>' + liveStamp + '</div>' +
          '<div class="text-2xl font-extrabold font-mono text-slate-900 mt-1">' + items.length + ' <span class="text-xs font-semibold text-slate-400">/ ' + state.rawItems.length + '</span></div>' +
          '<div class="text-[10.5px] text-slate-500 mt-1">' + esc(tr('kpiPoolNote')) + ' (' + (state.store === 'ios' ? 'iOS' : 'Android') + ' · ' + state.country.toUpperCase() + ')</div>' +
        '</div>' +
        '<div class="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">' +
          '<div class="text-[10px] font-bold uppercase tracking-wider text-slate-500">' + esc(tr('kpiTotalInstalls')) + '</div>' +
          '<div class="text-2xl font-extrabold font-mono text-indigo-600 mt-1">' + esc(fmtCompact(totalInst)) + '</div>' +
          '<div class="text-[10.5px] text-slate-500 mt-1">' + esc(tr('kpiAvg')) + ': <b class="font-mono text-slate-700">' + esc(fmtCompact(items.length ? totalInst / items.length : 0)) + '</b> / app</div>' +
        '</div>' +
        '<div class="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">' +
          '<div class="text-[10px] font-bold uppercase tracking-wider text-slate-500">' + esc(tr('kpiEstMoDl')) + '</div>' +
          '<div class="text-2xl font-extrabold font-mono text-emerald-600 mt-1">~' + esc(fmtCompact(totalMoDl)) + '</div>' +
          '<div class="text-[10.5px] text-slate-500 mt-1">' + esc(tr('kpiAvg')) + ': <b class="font-mono text-slate-700">~' + esc(fmtCompact(items.length ? totalMoDl / items.length : 0)) + '</b>' + esc(tr('perMo')) + '</div>' +
        '</div>' +
        '<div class="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">' +
          '<div class="text-[10px] font-bold uppercase tracking-wider text-slate-500">' + esc(tr('kpiEstRev')) + '</div>' +
          '<div class="text-2xl font-extrabold font-mono text-violet-600 mt-1">' + esc(fmtMoney(totalRev)) + '</div>' +
          '<div class="text-[10px] text-slate-400 mt-1 truncate">' + esc(tr('kpiEstDisclaimer')) + '</div>' +
        '</div>' +
      '</div>' +

      '<div class="bg-white border border-slate-200/90 rounded-xl overflow-hidden shadow-2xs">' +
        '<div class="overflow-x-auto custom-scrollbar">' +
          '<table class="w-full text-left border-collapse">' +
            '<thead class="bg-slate-50 text-[10.5px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200">' +
              '<tr>' +
                '<th class="pl-3 pr-1 py-3 w-12"></th>' +
                '<th class="px-2 py-3">' + esc(tr('thRank')) + '</th>' +
                '<th class="px-3 py-3">' + esc(tr('thApp')) + '</th>' +
                '<th class="px-3 py-3">' + esc(tr('thCategory')) + '</th>' +
                '<th class="px-3 py-3">' + esc(tr('thInstalls')) + '</th>' +
                '<th class="px-3 py-3">' + esc(tr('thMonthlyDl')) + '</th>' +
                '<th class="px-3 py-3">' + esc(tr('thRevenue')) + '</th>' +
                '<th class="px-3 py-3">' + esc(tr('thRating')) + '</th>' +
                '<th class="px-3 py-3">' + esc(tr('thDates')) + '</th>' +
                '<th class="px-3 py-3 text-right">' + esc(tr('thActions')) + '</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody class="divide-y divide-slate-100">' + rowsHtml + '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>'
    );
  }

  function renderExplorerResultsOnly() {
    var box = document.getElementById('appspyExplorerResults');
    if (!box) {
      renderChartsPanel();
      return;
    }
    var full = renderExplorerView();
    var marker = '<div id="appspyExplorerResults" class="space-y-4">';
    var idx = full.indexOf(marker);
    if (idx !== -1) {
      box.innerHTML = full.slice(idx + marker.length, full.lastIndexOf('</div>'));
    } else {
      renderChartsPanel();
    }
  }

  function renderPublisherView() {
    var d = state.pubData;
    var apps = d && Array.isArray(d.apps) ? d.apps : [];
    var totInst = apps.reduce(function (s, a) { return s + (a.maxInstalls || a.minInstalls || 0); }, 0);
    var ratedApps = apps.filter(function (a) { return a.score > 0; });
    var avgScore = ratedApps.length ? (ratedApps.reduce(function (s, a) { return s + a.score; }, 0) / ratedApps.length).toFixed(2) : '—';

    var bodyHtml = '';
    if (state.pubLoading) {
      bodyHtml = '<div class="p-14 text-center"><div class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 mb-3"><svg class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3.5"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg></div><p class="text-sm font-bold text-slate-900">' + esc(tr('loadingTitle')) + '</p></div>';
    } else if (state.pubError) {
      bodyHtml = '<div class="p-10 text-center text-rose-600 text-sm font-semibold">⚠️ ' + esc(state.pubError) + '</div>';
    } else if (!d || apps.length === 0) {
      bodyHtml = '<div class="p-14 text-center text-slate-500 text-sm">' + esc(tr('pubEmpty')) + '</div>';
    } else {
      bodyHtml =
        '<div class="p-4 sm:p-5 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-4">' +
          '<div>' +
            '<div class="text-xs font-bold uppercase text-indigo-600">🏢 ' + (d.store === 'ios' ? 'Apple App Store' : 'Google Play') + ' Publisher</div>' +
            '<h3 class="text-lg font-extrabold text-slate-900">' + esc(d.developer) + '</h3>' +
            '<div class="text-[11px] font-mono text-slate-500">ID: ' + esc(d.developerId) + '</div>' +
          '</div>' +
          '<div class="flex flex-wrap gap-3">' +
            '<div class="px-3.5 py-2 rounded-xl bg-white border border-slate-200"><div class="text-[10px] font-bold uppercase text-slate-400">' + esc(tr('pubTotalApps')) + '</div><div class="text-lg font-extrabold font-mono text-slate-900">' + apps.length + '</div></div>' +
            '<div class="px-3.5 py-2 rounded-xl bg-white border border-slate-200"><div class="text-[10px] font-bold uppercase text-slate-400">' + esc(tr('pubTotalInstalls')) + '</div><div class="text-lg font-extrabold font-mono text-indigo-600">' + esc(fmtCompact(totInst)) + '</div></div>' +
            '<div class="px-3.5 py-2 rounded-xl bg-white border border-slate-200"><div class="text-[10px] font-bold uppercase text-slate-400">' + esc(tr('pubAvgRating')) + '</div><div class="text-lg font-extrabold font-mono text-amber-600">★ ' + esc(avgScore) + '</div></div>' +
          '</div>' +
        '</div>' +
        '<div class="divide-y divide-slate-100">' +
          apps.map(function (a, i) {
            return '<div class="p-3.5 sm:px-5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 hover:bg-slate-50 transition">' +
              '<div class="flex items-center gap-3 min-w-0">' +
                '<span class="font-mono text-xs font-bold text-slate-400 w-5">' + (i + 1) + '</span>' +
                '<img src="' + esc(a.icon) + '" alt="" class="w-11 h-11 rounded-xl border border-slate-200 shrink-0 bg-slate-100" />' +
                '<div class="min-w-0">' +
                  '<div class="font-bold text-slate-900 text-sm truncate">' + esc(a.title) + '</div>' +
                  '<div class="text-[11px] font-mono text-slate-400 truncate">' + esc(a.appId) + ' · ' + esc(a.genre) + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="flex items-center gap-4 text-xs shrink-0">' +
                '<div class="text-right"><div class="font-mono font-extrabold text-slate-900">' + esc(fmtCompact(a.maxInstalls || a.minInstalls)) + '</div><div class="text-[10px] text-slate-400">' + esc(a.installs) + '</div></div>' +
                '<div class="font-mono font-bold text-amber-600">★ ' + esc(a.scoreText) + '</div>' +
                '<div class="text-[11px] text-slate-500 hidden sm:block">' + esc(a.released || '—') + '</div>' +
                '<a href="' + esc(a.url) + '" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-indigo-600 text-white text-[11px] font-bold">↗ Store</a>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>';
    }

    return (
      '<div class="bg-white border border-slate-200/90 rounded-xl p-5 shadow-2xs space-y-4">' +
        '<div>' +
          '<h3 class="text-base font-extrabold text-slate-900">🏢 ' + esc(tr('pubTitle')) + '</h3>' +
          '<p class="text-xs text-slate-500 mt-0.5">' + esc(tr('pubSubtitle')) + '</p>' +
        '</div>' +
        '<div class="flex flex-col sm:flex-row gap-2.5">' +
          '<input id="appspyPubInput" type="text" value="' + esc(state.pubQuery) + '" placeholder="' + esc(tr('pubPlaceholder')) + '" onkeydown="if(event.key===\'Enter\'){window.appSpyRunPublisherSearch();}" class="flex-1 bg-white border border-slate-300 rounded-lg px-3.5 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:border-indigo-600" />' +
          '<button type="button" onclick="window.appSpyRunPublisherSearch()" class="px-5 py-2 rounded-lg bg-slate-900 hover:bg-indigo-600 text-white text-xs font-bold cursor-pointer shrink-0">🔍 ' + esc(tr('pubBtn')) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="bg-white border border-slate-200/90 rounded-xl overflow-hidden shadow-2xs">' + bodyHtml + '</div>'
    );
  }

  function renderWatchlistView() {
    var list = state.watchlist;
    var content = list.length === 0
      ? '<div class="p-14 text-center text-slate-500 text-sm">' + esc(tr('wlEmpty')) + '</div>'
      : '<div class="divide-y divide-slate-100">' + list.map(function (a) {
          var checked = state.compareIds.indexOf(a.appId) !== -1;
          return '<div class="p-4 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50">' +
            '<div class="flex items-center gap-3 min-w-0">' +
              '<input type="checkbox" ' + (checked ? 'checked' : '') + ' onchange="window.appSpyToggleCompare(\'' + esc(a.appId) + '\')" class="w-4 h-4 accent-indigo-600 cursor-pointer" />' +
              '<img src="' + esc(a.icon) + '" alt="" class="w-11 h-11 rounded-xl border border-slate-200 shrink-0" />' +
              '<div class="min-w-0">' +
                '<div class="font-bold text-slate-900 text-sm truncate">' + esc(a.title) + '</div>' +
                '<div class="text-[11px] text-slate-500 truncate">' + esc(a.developer) + ' · <span class="font-mono">' + esc(a.appId) + '</span></div>' +
              '</div>' +
            '</div>' +
            '<div class="flex items-center gap-4 text-xs">' +
              '<div class="font-mono font-bold text-slate-900">' + esc(fmtCompact(a.maxInstalls || a.minInstalls)) + '</div>' +
              '<div class="font-mono text-emerald-700 font-bold">~' + esc(fmtCompact(a.estMonthlyDownloads)) + esc(tr('perMo')) + '</div>' +
              '<div class="font-mono text-indigo-700 font-bold">' + esc(fmtMoney(a.estMonthlyRevenue)) + '</div>' +
              '<div class="font-mono font-bold">★ ' + esc(a.scoreText) + '</div>' +
              '<button type="button" onclick="window.appSpyInspect(\'' + esc(a.appId) + '\')" class="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-[11px] font-bold cursor-pointer">' + esc(tr('btnInspect')) + '</button>' +
              '<button type="button" onclick="window.appSpyToggleWatch(\'' + esc(a.appId) + '\')" class="px-2.5 py-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 text-[11px] font-bold cursor-pointer">' + esc(tr('wlRemove')) + '</button>' +
            '</div>' +
          '</div>';
        }).join('') + '</div>';

    return (
      '<div class="bg-white border border-slate-200/90 rounded-xl p-5 shadow-2xs flex flex-wrap items-center justify-between gap-3">' +
        '<div>' +
          '<h3 class="text-base font-extrabold text-slate-900">⭐ ' + esc(tr('wlTitle')) + '</h3>' +
          '<p class="text-xs text-slate-500 mt-0.5">' + esc(tr('wlSubtitle')) + '</p>' +
        '</div>' +
        (state.compareIds.length >= 2
          ? '<button type="button" onclick="window.appSpyOpenCompare()" class="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold cursor-pointer">⚔️ ' + esc(tr('btnCompare')) + ' (' + state.compareIds.length + ')</button>'
          : '<span class="text-xs text-slate-400">' + esc(tr('cmpSelectHint')) + '</span>') +
      '</div>' +
      '<div class="bg-white border border-slate-200/90 rounded-xl overflow-hidden shadow-2xs">' + content + '</div>'
    );
  }

  function renderChartsPanel() {
    var root = document.getElementById('appspyChartsPanel');
    if (!root) return;
    if (state.workspace === 'explorer') {
      root.innerHTML = renderExplorerView();
    } else if (state.workspace === 'publisher') {
      root.innerHTML = renderPublisherView();
    } else if (state.workspace === 'watchlist') {
      root.innerHTML = renderWatchlistView();
    }
  }

  function renderModal() {
    var modal = document.getElementById('appspyDetailModal');
    if (!modal) return;

    // Side-by-Side Compare Modal
    if (state.compareOpen) {
      var apps = state.compareIds.map(findAppById).filter(Boolean).slice(0, 4);
      var metrics = [
        [tr('thCategory'), function (a) { return esc(a.genre); }],
        [tr('thInstalls'), function (a) { return '<b class="font-mono">' + esc(fmtCompact(a.maxInstalls || a.minInstalls)) + '</b> <span class="text-[10px] text-slate-400">(' + esc(a.installs) + ')</span>'; }],
        [tr('thMonthlyDl'), function (a) { return '<b class="font-mono text-emerald-700">~' + esc(fmtCompact(a.estMonthlyDownloads)) + esc(tr('perMo')) + '</b>'; }],
        [tr('thRevenue'), function (a) { return '<b class="font-mono text-indigo-700">' + esc(fmtMoney(a.estMonthlyRevenue)) + '</b>'; }],
        [tr('thRating'), function (a) { return '★ ' + esc(a.scoreText) + ' (' + esc(fmtCompact(a.ratings)) + ')'; }],
        [tr('fPricing'), function (a) { return esc(a.priceText) + (a.offersIAP ? ' + IAP' : '') + (a.adSupported ? ' + Ads' : ''); }],
        [tr('thDates'), function (a) { return esc(fmtDate(a.releasedTimestamp, a.released)) + '<div class="text-[10px] text-slate-400">' + esc(tr('updLabel')) + ': ' + esc(fmtRel(a.updatedTimestamp)) + '</div>'; }],
      ];
      modal.classList.remove('hidden');
      modal.innerHTML =
        '<div class="fixed inset-0 z-[9995] bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5" onclick="if(event.target===this) window.appSpyCloseModal()">' +
          '<div class="bg-white border border-slate-200 rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden">' +
            '<div class="p-4 sm:p-5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">' +
              '<h3 class="text-base sm:text-lg font-extrabold text-slate-900">⚔️ ' + esc(tr('cmpTitle')) + '</h3>' +
              '<button type="button" onclick="window.appSpyCloseModal()" class="w-8 h-8 rounded-lg border border-slate-200 bg-white text-slate-600 font-bold text-lg cursor-pointer">&times;</button>' +
            '</div>' +
            '<div class="p-4 sm:p-5 overflow-auto custom-scrollbar">' +
              '<table class="w-full text-left border-collapse text-xs min-w-[600px]">' +
                '<thead><tr class="border-b border-slate-200"><th class="p-3 text-slate-400 uppercase text-[10px]">Metric</th>' +
                  apps.map(function (a) {
                    return '<th class="p-3"><div class="flex items-center gap-2"><img src="' + esc(a.icon) + '" class="w-9 h-9 rounded-lg border border-slate-200" /><div class="min-w-0"><div class="font-bold text-slate-900 truncate max-w-[160px]">' + esc(a.title) + '</div><div class="text-[10px] text-slate-500 truncate max-w-[160px]">' + esc(a.developer) + '</div></div></div></th>';
                  }).join('') +
                '</tr></thead>' +
                '<tbody class="divide-y divide-slate-100">' +
                  metrics.map(function (m) {
                    return '<tr><td class="p-3 font-bold text-slate-600 bg-slate-50/70">' + esc(m[0]) + '</td>' + apps.map(function (a) { return '<td class="p-3">' + m[1](a) + '</td>'; }).join('') + '</tr>';
                  }).join('') +
                '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +
        '</div>';
      return;
    }

    var app = state.selectedApp;
    if (!app) {
      modal.classList.add('hidden');
      modal.innerHTML = '';
      return;
    }

    var saved = isInWatchlist(app.appId);
    var detail = state.modalDetail;
    var tabContentHtml = '';

    if (state.modalTab === 'overview') {
      // 5-star to 1-star Histogram
      var histHtml = '';
      if (app.histogram) {
        var totalH = 0;
        [5, 4, 3, 2, 1].forEach(function (k) { totalH += (app.histogram[String(k)] || 0); });
        if (totalH > 0) {
          histHtml = '<div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">' +
            '<div class="text-[11px] font-bold uppercase tracking-wider text-slate-500">' + esc(tr('mRatingDist')) + '</div>' +
            [5, 4, 3, 2, 1].map(function (star) {
              var cnt = app.histogram[String(star)] || 0;
              var pct = Math.round((cnt / totalH) * 100);
              var barColor = star >= 4 ? 'bg-emerald-500' : star === 3 ? 'bg-amber-400' : 'bg-rose-500';
              return '<div class="flex items-center gap-2 text-xs font-mono">' +
                '<span class="w-8 font-bold text-slate-700">' + star + '★</span>' +
                '<div class="flex-1 h-2 rounded-full bg-slate-200 overflow-hidden"><div class="h-full ' + barColor + '" style="width:' + pct + '%"></div></div>' +
                '<span class="w-16 text-right text-slate-500 text-[11px]">' + pct + '% (' + esc(fmtCompact(cnt)) + ')</span>' +
              '</div>';
            }).join('') +
          '</div>';
        }
      }

      var shotsHtml = (app.screenshots || []).length
        ? '<div class="space-y-2"><div class="text-[11px] font-bold uppercase tracking-wider text-slate-500">' + esc(tr('mScreenshots')) + '</div>' +
          '<div class="flex gap-2.5 overflow-x-auto pb-2 custom-scrollbar">' +
            app.screenshots.map(function (s) { return '<img src="' + esc(s) + '" alt="" loading="lazy" class="h-44 rounded-xl border border-slate-200 object-cover shrink-0 bg-slate-100" />'; }).join('') +
          '</div></div>'
        : '';

      tabContentHtml =
        '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3">' +
          '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[10px] font-bold uppercase text-slate-500">' + esc(tr('thInstalls')) + '</div><div class="text-base font-extrabold font-mono text-slate-900 mt-0.5">' + esc(fmtCompact(app.maxInstalls || app.minInstalls)) + '</div><div class="text-[10px] text-slate-400 font-mono">' + esc(app.installs) + '</div></div>' +
          '<div class="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200"><div class="text-[10px] font-bold uppercase text-emerald-700">' + esc(tr('thMonthlyDl')) + '</div><div class="text-base font-extrabold font-mono text-emerald-700 mt-0.5">~' + esc(fmtCompact(app.estMonthlyDownloads)) + esc(tr('perMo')) + '</div><div class="text-[10px] text-emerald-600 font-mono">~' + esc(fmtCompact(app.estDailyInstalls)) + esc(tr('perDay')) + '</div></div>' +
          '<div class="p-3 rounded-xl bg-indigo-50/70 border border-indigo-200"><div class="text-[10px] font-bold uppercase text-indigo-700">' + esc(tr('thRevenue')) + '</div><div class="text-base font-extrabold font-mono text-indigo-700 mt-0.5">' + esc(fmtMoney(app.estMonthlyRevenue)) + '</div><div class="text-[10px] text-indigo-600 truncate">' + esc(app.iapRange || (app.offersIAP ? 'IAP' : app.adSupported ? 'Ads' : app.priceText)) + '</div></div>' +
          '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[10px] font-bold uppercase text-slate-500">' + esc(tr('thDates')) + '</div><div class="text-xs font-bold text-slate-900 mt-1">' + esc(fmtDate(app.releasedTimestamp, app.released)) + '</div><div class="text-[10px] text-slate-400">' + esc(tr('updLabel')) + ': ' + esc(fmtRel(app.updatedTimestamp)) + '</div></div>' +
        '</div>' +
        histHtml + shotsHtml +
        (app.summary || app.description ? '<div class="space-y-1.5"><div class="text-[11px] font-bold uppercase tracking-wider text-slate-500">' + esc(tr('mSummary')) + '</div>' + (app.summary ? '<p class="text-xs font-semibold text-slate-800 bg-indigo-50/60 border border-indigo-100 rounded-lg p-3">' + esc(app.summary) + '</p>' : '') + (app.description ? '<p class="text-xs text-slate-600 leading-relaxed whitespace-pre-line">' + esc(app.description) + '</p>' : '') + '</div>' : '') +
        (app.recentChanges ? '<div class="space-y-1.5"><div class="text-[11px] font-bold uppercase tracking-wider text-slate-500">' + esc(tr('mChangelog')) + '</div><p class="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3 whitespace-pre-line">' + esc(app.recentChanges) + '</p></div>' : '');
    } else if (state.modalDetailLoading) {
      tabContentHtml = '<div class="py-12 text-center text-xs text-slate-500"><div class="inline-block animate-spin w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full mb-2"></div><p>' + esc(tr('mLoadingIntel')) + '</p></div>';
    } else if (state.modalTab === 'similar') {
      var sims = (detail && detail.similar) || [];
      tabContentHtml = sims.length === 0
        ? '<p class="py-10 text-center text-xs text-slate-500">' + esc(tr('mNoSimilar')) + '</p>'
        : '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' + sims.map(function (s) {
            return '<div class="p-3 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between gap-3">' +
              '<div class="flex items-center gap-2.5 min-w-0">' +
                '<img src="' + esc(s.icon) + '" class="w-10 h-10 rounded-lg border border-slate-200 shrink-0" />' +
                '<div class="min-w-0"><div class="font-bold text-slate-900 text-xs truncate">' + esc(s.title) + '</div><div class="text-[10.5px] text-slate-500 truncate">' + esc(s.developer) + ' · ★ ' + esc(s.scoreText) + '</div></div>' +
              '</div>' +
              '<div class="text-right shrink-0"><div class="font-mono font-extrabold text-xs text-indigo-700">' + esc(fmtCompact(s.maxInstalls || s.minInstalls)) + '</div><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" class="text-[10px] font-bold text-slate-500 hover:text-indigo-600">↗ Store</a></div>' +
            '</div>';
          }).join('') + '</div>';
    } else if (state.modalTab === 'publisher') {
      var pApps = (detail && detail.publisherApps) || [];
      tabContentHtml =
        '<div class="flex items-center justify-between mb-3">' +
          '<div class="text-xs font-bold text-slate-700">' + esc(app.developer) + ' (' + pApps.length + ')</div>' +
          '<button type="button" onclick="window.appSpyOpenPublisher(\'' + esc(app.developerId.replace(/'/g, '')) + '\', \'' + esc(app.developer.replace(/'/g, '')) + '\')" class="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-[11px] font-bold cursor-pointer">🏢 ' + esc(tr('mFullPubSpy')) + '</button>' +
        '</div>' +
        (pApps.length === 0
          ? '<p class="py-8 text-center text-xs text-slate-500">' + esc(tr('mNoPubApps')) + '</p>'
          : '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' + pApps.map(function (p) {
              return '<a href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer" class="p-3 rounded-xl border border-slate-200 hover:border-indigo-300 flex items-center gap-2.5 transition">' +
                '<img src="' + esc(p.icon) + '" class="w-10 h-10 rounded-lg border border-slate-200 shrink-0" />' +
                '<div class="min-w-0 flex-1"><div class="font-bold text-slate-900 text-xs truncate">' + esc(p.title) + '</div><div class="text-[10.5px] text-slate-500">★ ' + esc(p.scoreText) + ' · ' + esc(p.installs) + '</div></div>' +
              '</a>';
            }).join('') + '</div>');
    } else if (state.modalTab === 'reviews') {
      var revs = (detail && detail.reviews) || [];
      var shownRevs = state.reviewPainOnly ? revs.filter(function (r) { return r.score <= 3; }) : revs;
      tabContentHtml =
        '<div class="flex items-center justify-between mb-3">' +
          '<label class="inline-flex items-center gap-2 text-xs font-bold text-rose-700 cursor-pointer"><input type="checkbox" ' + (state.reviewPainOnly ? 'checked' : '') + ' onchange="window.appSpyTogglePainReviews(this.checked)" class="accent-rose-600" /> ' + esc(tr('mPainOnly')) + '</label>' +
          '<span class="text-[11px] font-mono text-slate-400">' + shownRevs.length + ' / ' + revs.length + '</span>' +
        '</div>' +
        (shownRevs.length === 0
          ? '<p class="py-8 text-center text-xs text-slate-500">' + esc(tr('mNoReviews')) + '</p>'
          : '<div class="space-y-2.5">' + shownRevs.map(function (rv) {
              var starCls = rv.score >= 4 ? 'text-emerald-600' : rv.score === 3 ? 'text-amber-600' : 'text-rose-600';
              return '<div class="p-3 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1">' +
                '<div class="flex items-center justify-between text-[11px]"><span class="font-bold text-slate-800">' + esc(rv.userName) + '</span><span class="font-mono font-extrabold ' + starCls + '">' + '★'.repeat(Math.max(1, Math.min(5, rv.score || 1))) + ' (' + rv.score + '/5)</span></div>' +
                '<p class="text-xs text-slate-700 leading-relaxed">' + esc(rv.text) + '</p>' +
                '<div class="text-[10px] text-slate-400 font-mono">' + esc(rv.version ? 'v' + rv.version + ' · ' : '') + esc(rv.date ? String(rv.date).slice(0, 10) : '') + '</div>' +
              '</div>';
            }).join('') + '</div>');
    }

    var mTabs = [
      ['overview', '📊 ' + tr('mTabOverview')],
      ['similar', '⚔️ ' + tr('mTabSimilar')],
      ['publisher', '🏢 ' + tr('mTabPublisher')],
      ['reviews', '💬 ' + tr('mTabReviews')],
    ];

    modal.classList.remove('hidden');
    modal.innerHTML =
      '<div class="fixed inset-0 z-[9995] bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-5" onclick="if(event.target===this) window.appSpyCloseModal()">' +
        '<div class="bg-white border border-slate-200 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden">' +
          '<div class="p-4 sm:p-5 border-b border-slate-200 bg-slate-50 flex items-start justify-between gap-3">' +
            '<div class="flex items-center gap-3 min-w-0">' +
              '<img src="' + esc(app.icon) + '" alt="" class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border border-slate-200 shadow-xs shrink-0 bg-white" />' +
              '<div class="min-w-0">' +
                '<div class="flex items-center gap-1.5 flex-wrap">' +
                  '<span class="px-2 py-0.5 rounded bg-indigo-100 text-indigo-700 text-[10px] font-bold uppercase">' + esc(app.genre) + '</span>' +
                  '<span class="px-2 py-0.5 rounded bg-slate-200 text-slate-700 text-[10px] font-mono font-bold">' + (app.store === 'ios' ? 'iOS' : 'Android') + ' · v' + esc(app.version || '—') + '</span>' +
                '</div>' +
                '<h3 class="text-base sm:text-xl font-extrabold text-slate-900 truncate mt-0.5">' + esc(app.title) + '</h3>' +
                '<div class="text-xs text-slate-600 truncate">' + esc(app.developer) + ' · <span class="font-mono text-indigo-600">' + esc(app.appId) + '</span></div>' +
              '</div>' +
            '</div>' +
            '<button type="button" onclick="window.appSpyCloseModal()" class="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 font-bold text-lg flex items-center justify-center cursor-pointer shrink-0">&times;</button>' +
          '</div>' +
          '<div class="px-4 sm:px-5 pt-2.5 bg-white border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto no-scrollbar touch-scroll-x">' +
            mTabs.map(function (mt) {
              var act = state.modalTab === mt[0];
              return '<button type="button" onclick="window.appSpySetModalTab(\'' + mt[0] + '\')" class="px-3 py-2 text-xs font-bold border-b-2 whitespace-nowrap cursor-pointer transition ' +
                (act ? 'border-indigo-600 text-indigo-700' : 'border-transparent text-slate-500 hover:text-slate-900') + '">' + esc(mt[1]) + '</button>';
            }).join('') +
          '</div>' +
          '<div class="p-4 sm:p-5 overflow-y-auto custom-scrollbar flex-1 space-y-4">' + tabContentHtml + '</div>' +
          '<div class="p-3.5 sm:p-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2">' +
            '<div class="flex items-center gap-2">' +
              '<button type="button" onclick="window.appSpyCloseModal()" class="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700 cursor-pointer">' + esc(tr('mClose')) + '</button>' +
              '<button type="button" onclick="window.appSpyToggleWatch(\'' + esc(app.appId) + '\')" class="px-3.5 py-2 rounded-lg border text-xs font-bold cursor-pointer ' + (saved ? 'bg-amber-50 border-amber-300 text-amber-800' : 'bg-white border-slate-300 text-slate-700') + '">' + esc(saved ? tr('mSavedWatch') : '☆ ' + tr('mSaveWatch')) + '</button>' +
            '</div>' +
            '<div class="flex items-center gap-2">' +
              '<button type="button" onclick="window.appSpyJumpToKeywords(\'' + esc(app.title.replace(/'/g, '')) + '\')" class="px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer">🎯 ' + esc(tr('mSpyKw')) + '</button>' +
              '<a href="' + esc(app.url) + '" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold">↗ ' + esc(tr('mOpenStore')) + '</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function syncVisibility() {
    var chartsEl = document.getElementById('appspyChartsPanel');
    var kwEl = document.getElementById('appspyKeywordPanel');
    if (chartsEl) chartsEl.classList.toggle('hidden', state.workspace === 'keywords');
    if (kwEl) kwEl.classList.toggle('hidden', state.workspace !== 'keywords');
  }

  function renderAll() {
    renderHeaderShell();
    syncVisibility();
    renderChartsPanel();
    if (state.selectedApp || state.compareOpen) renderModal();
  }

  async function fetchCharts(forceRefresh) {
    state.loading = true;
    state.error = null;
    state.loadedOnce = true;
    renderChartsPanel();

    try {
      var res = await fetch('/api/ua-course/appspy-charts?t=' + Date.now(), {
        method: 'POST',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-cache' },
        body: JSON.stringify({
          store: state.store,
          collection: state.collection,
          category: state.category,
          query: state.query,
          pricing: state.filters.pricing,
          country: state.country,
          num: state.num,
          forceRefresh: true,
        }),
      });
      var json = await res.json();
      if (!res.ok || json.status !== 'success') throw new Error(json.message || 'API error');
      state.rawItems = Array.isArray(json.data) ? json.data : [];
      state.fetchedAt = json.fetchedAt || new Date().toISOString();
      state.durationMs = typeof json.durationMs === 'number' ? json.durationMs : null;
      state.cached = false;
    } catch (err) {
      state.error = (err && err.message) ? err.message : 'Network error';
    } finally {
      state.loading = false;
      renderChartsPanel();
    }
  }

  async function fetchAppDeepDetail(app) {
    state.modalDetailLoading = true;
    state.modalDetail = null;
    renderModal();
    try {
      var res = await fetch('/api/ua-course/appspy-detail?t=' + Date.now(), {
        method: 'POST',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-cache' },
        body: JSON.stringify({
          action: 'app',
          store: app.store || state.store,
          appId: app.appId,
          developerId: app.developerId,
          developer: app.developer,
          country: state.country,
        }),
      });
      var json = await res.json();
      if (res.ok && json.status === 'success') {
        state.modalDetail = json;
      }
    } catch (e) {
      // ignore
    } finally {
      state.modalDetailLoading = false;
      renderModal();
    }
  }

  async function fetchPublisherSpy(devId, devName) {
    state.pubLoading = true;
    state.pubError = null;
    state.pubData = null;
    renderChartsPanel();
    try {
      var res = await fetch('/api/ua-course/appspy-detail?t=' + Date.now(), {
        method: 'POST',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-cache' },
        body: JSON.stringify({
          action: 'publisher',
          store: state.store,
          developerId: devId || devName,
          developer: devName || devId,
          country: state.country,
        }),
      });
      var json = await res.json();
      if (!res.ok || json.status !== 'success') throw new Error(json.message || 'API error');
      state.pubData = json;
    } catch (err) {
      state.pubError = (err && err.message) ? err.message : 'Network error';
    } finally {
      state.pubLoading = false;
      renderChartsPanel();
    }
  }

  // === Public UI Handlers ===
  window.appSpySetWorkspace = function (ws) {
    state.workspace = ws;
    renderAll();
    if (ws === 'explorer' && !state.loadedOnce && !state.loading) fetchCharts(false);
  };
  window.appSpySetSubTab = window.appSpySetWorkspace;

  window.appSpySelectStore = function (st) {
    state.store = st === 'ios' ? 'ios' : 'android';
    fetchCharts(false);
  };

  window.appSpySelectCollection = function (col) {
    state.collection = col;
    state.query = '';
    fetchCharts(false);
  };

  window.appSpyUpdateQuery = function (field, value) {
    state[field] = value;
    if (field === 'category') state.query = '';
    fetchCharts(false);
  };

  window.appSpySearchNow = function () {
    var inp = document.getElementById('appspyQueryInput');
    state.query = inp ? inp.value.trim() : '';
    fetchCharts(false);
  };

  window.appSpyClearSearch = function () {
    state.query = '';
    fetchCharts(false);
  };

  window.appSpyToggleAdvFilters = function () {
    state.showAdvancedFilters = !state.showAdvancedFilters;
    renderChartsPanel();
  };

  window.appSpySetFilter = function (key, val, keepFocus) {
    state.filters[key] = val;

    // Smart live refetch when switching Paid / Free so users NEVER get empty lists when switching from Top Free -> Paid Only!
    if (key === 'pricing') {
      if (state.query) {
        fetchCharts(true);
        return;
      }
      if (val === 'paid' && state.collection === 'TOP_FREE') {
        state.collection = 'TOP_PAID';
        fetchCharts(true);
        return;
      }
      if (val === 'free' && state.collection === 'TOP_PAID') {
        state.collection = 'TOP_FREE';
        fetchCharts(true);
        return;
      }
    }

    if (keepFocus) {
      renderExplorerResultsOnly();
    } else {
      renderChartsPanel();
    }
  };

  window.appSpySetSort = function (val) {
    state.sortBy = val;
    renderChartsPanel();
  };

  window.appSpyResetFilters = function () {
    state.filters = {
      minInstalls: '', maxInstalls: '', minMonthlyDl: '', maxMonthlyDl: '',
      minRevenue: '', minRating: '', minRatingsCount: '',
      releasedFrom: '', releasedTo: '', updatedWithinDays: '',
      pricing: 'all', hasIap: 'any', hasAds: 'any',
    };
    state.sortBy = 'rank';
    renderChartsPanel();
  };

  window.appSpyApplyPreset = function (preset) {
    window.appSpyResetFilters();
    var d = new Date();
    if (preset === 'indie') {
      state.filters.maxInstalls = '100000';
      state.sortBy = 'monthly_dl_desc';
    } else if (preset === 'scaling') {
      state.filters.minInstalls = '100000';
      state.filters.maxInstalls = '1000000';
      state.sortBy = 'monthly_dl_desc';
    } else if (preset === 'new90') {
      d.setDate(d.getDate() - 90);
      state.filters.releasedFrom = d.toISOString().slice(0, 10);
      state.sortBy = 'released_desc';
    } else if (preset === 'upd14') {
      state.filters.updatedWithinDays = '14';
      state.sortBy = 'updated_desc';
    } else if (preset === 'rated') {
      state.filters.minRating = '4.5';
      state.filters.minRatingsCount = '500';
      state.sortBy = 'rating_desc';
    } else if (preset === 'hybrid') {
      state.filters.hasAds = 'yes';
      state.filters.hasIap = 'yes';
      state.sortBy = 'revenue_desc';
    }
    renderChartsPanel();
  };

  window.appSpyFetchCharts = fetchCharts;

  window.appSpyInspect = function (appId) {
    var app = findAppById(appId);
    if (!app) return;
    state.compareOpen = false;
    state.selectedApp = app;
    state.modalTab = 'overview';
    state.reviewPainOnly = false;
    fetchAppDeepDetail(app);
  };

  window.appSpySetModalTab = function (tab) {
    state.modalTab = tab;
    renderModal();
  };

  window.appSpyTogglePainReviews = function (checked) {
    state.reviewPainOnly = Boolean(checked);
    renderModal();
  };

  window.appSpyCloseModal = function () {
    state.selectedApp = null;
    state.compareOpen = false;
    renderModal();
  };

  window.appSpyOpenPublisher = function (devId, devName) {
    state.selectedApp = null;
    state.compareOpen = false;
    renderModal();
    state.workspace = 'publisher';
    state.pubQuery = devName || devId;
    renderAll();
    fetchPublisherSpy(devId, devName);
  };

  window.appSpyRunPublisherSearch = function () {
    var inp = document.getElementById('appspyPubInput');
    var q = inp ? inp.value.trim() : '';
    if (!q) return;
    state.pubQuery = q;
    fetchPublisherSpy(q, q);
  };

  window.appSpyToggleWatch = function (appId) {
    var idx = state.watchlist.findIndex(function (w) { return w.appId === appId; });
    if (idx >= 0) {
      state.watchlist.splice(idx, 1);
    } else {
      var app = findAppById(appId);
      if (app) state.watchlist.unshift(app);
    }
    saveWatchlist(state.watchlist);
    renderAll();
  };

  window.appSpyToggleCompare = function (appId) {
    var idx = state.compareIds.indexOf(appId);
    if (idx >= 0) {
      state.compareIds.splice(idx, 1);
    } else if (state.compareIds.length < 4) {
      state.compareIds.push(appId);
    }
    renderChartsPanel();
  };

  window.appSpyOpenCompare = function () {
    if (state.compareIds.length < 2) return;
    state.selectedApp = null;
    state.compareOpen = true;
    renderModal();
  };

  window.appSpyJumpToKeywords = function (title) {
    state.selectedApp = null;
    state.compareOpen = false;
    renderModal();
    state.workspace = 'keywords';
    renderAll();
    var seed = String(title || '').split(/[-:|–—]/)[0].trim().slice(0, 32);
    var seedInput = document.getElementById('customSeed');
    if (seedInput && seed) {
      seedInput.value = seed;
      if (typeof window.onCustomSeedInput === 'function') window.onCustomSeedInput();
      if (typeof window.runAutoSuggest === 'function') window.runAutoSuggest();
    }
  };

  window.appSpyExportCsv = function () {
    applyRealFilters();
    if (!state.filteredItems.length) return;
    var headers = ['Rank', 'Store', 'Title', 'AppId', 'Publisher', 'Category', 'InstallsLabel', 'EstExactInstalls', 'EstMonthlyDownloads', 'EstDailyInstalls', 'EstMonthlyRevenueUSD', 'Rating', 'RatingsCount', 'Free', 'Price', 'OffersIAP', 'AdSupported', 'Released', 'StoreURL'];
    var rows = [headers.join(',')];
    state.filteredItems.forEach(function (a, i) {
      rows.push([
        i + 1, a.store, a.title, a.appId, a.developer, a.genre, a.installs,
        a.maxInstalls || a.minInstalls, a.estMonthlyDownloads, a.estDailyInstalls,
        a.estMonthlyRevenue, a.scoreText, a.ratings, a.free, a.priceText,
        a.offersIAP, a.adSupported, a.released || '', a.url,
      ].map(function (v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; }).join(','));
    });
    var blob = new Blob(['\uFEFF' + rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'appspy-' + state.store + '-' + state.country + '-' + state.category.toLowerCase() + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  window.renderAppSpyLanguage = function () {
    renderAll();
  };

  function hookSwitches() {
    if (typeof window.switchTab === 'function' && !window.__appSpySwitchHooked) {
      var origSwitch = window.switchTab;
      window.switchTab = function (tabName) {
        var res = origSwitch.apply(this, arguments);
        if (tabName === 'aso') {
          renderAll();
          if (state.workspace === 'explorer' && !state.loadedOnce && !state.loading) fetchCharts(false);
        }
        return res;
      };
      window.__appSpySwitchHooked = true;
    }
    if (typeof window.setUaCourseLanguage === 'function' && !window.__appSpyLangHooked) {
      var origLang = window.setUaCourseLanguage;
      window.setUaCourseLanguage = function () {
        var res = origLang.apply(this, arguments);
        renderAll();
        return res;
      };
      window.__appSpyLangHooked = true;
    }
  }

  function boot() {
    hookSwitches();
    renderAll();
    var tabEl = document.getElementById('tabContent-aso');
    if (tabEl && !tabEl.classList.contains('hidden') && !state.loadedOnce) {
      fetchCharts(false);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 40); });
  } else {
    setTimeout(boot, 40);
  }
})();
