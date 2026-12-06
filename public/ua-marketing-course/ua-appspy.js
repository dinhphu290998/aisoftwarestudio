/* ==========================================================================
   AppSpy Radar — Real-Time Google Play Top Charts, Niche Spy & Install Analytics
   Supports 100% live Google Play data (Top Free, Grossing, Paid, Rising),
   Category / Niche / Country / Timeframe / Install Tier filters, Velocity
   analytics, App Deep-Dive Modal, CSV Export, and seamless EN / VI switching.
   ========================================================================== */
(function () {
  'use strict';

  var state = {
    subTab: 'charts', // 'charts' | 'keywords'
    collection: 'TOP_FREE',
    category: 'TOOLS',
    niche: 'none',
    query: '',
    country: 'us',
    timeframe: 'all',
    installTier: 'all',
    sortBy: 'rank',
    loading: false,
    loadedOnce: false,
    rawItems: [],
    filteredItems: [],
    fetchedAt: null,
    error: null,
    selectedApp: null,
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
      badge: 'APPSPY RADAR · LIVE GOOGLE PLAY INTELLIGENCE',
      title: 'AppSpy: Top Charts, Niche Spy & Install Velocity Radar',
      subtitle: 'Track live Google Play top-ranking apps across 14 countries, 17 categories, and 12 UA niches — filter by release timeframe, install tier, monetization (IAP/Ads), and daily install velocity.',
      subCharts: 'Top Charts & AppSpy',
      subKeywords: 'Keyword Sniper (5-Factor ASO)',
      colTopFree: 'Top Free',
      colGrossing: 'Top Grossing',
      colPaid: 'Top Paid',
      colRising: 'Rising & Breakout',
      lblCountry: 'Country / Market',
      lblCategory: 'Google Play Category',
      lblNiche: 'Niche Spy Preset',
      lblSearch: 'Custom Niche / App Search',
      searchPlaceholder: 'e.g. emoji battery, pdf scanner, water eject...',
      btnScan: 'Scan Top Apps',
      btnScanning: 'Scanning...',
      lblTimeframe: 'Timeframe / Freshness',
      lblInstallTier: 'Install Volume Tier',
      lblSortBy: 'Sort By',
      btnExport: 'Export CSV',
      btnRefresh: 'Refresh Live',
      tfAll: 'All Time (Current Top)',
      tfUpd7: 'Updated in Last 7 Days',
      tfUpd30: 'Updated in Last 30 Days',
      tfRel30: 'New Releases (≤ 30 Days)',
      tfRel90: 'Rising Releases (≤ 90 Days)',
      tfRel1y: 'Released Within 1 Year',
      tierAll: 'All Install Ranges',
      tierUnder100k: 'Under 100K (Indie / Easy Entry)',
      tier100k1m: '100K – 1M (Scaling Fast)',
      tier1m10m: '1M – 10M (Growth Winners)',
      tierOver10m: '10M+ (Mega Leaders)',
      sortRank: '# Current Chart Rank',
      sortInstDesc: 'Installs (High → Low)',
      sortInstAsc: 'Installs (Low → High · Weak Rivals)',
      sortVelocity: 'Est. Installs / Day (Hottest)',
      sortRating: 'User Rating (Highest ★)',
      sortReleased: 'Newest Released First',
      sortUpdated: 'Most Recently Updated',
      nicheNone: 'Standard Top Chart (By Category)',
      nicheEmoji: 'Emoji Battery & Status Bar',
      nicheBattery: 'Fast Charge & Battery Health',
      nicheSpeaker: 'Speaker Cleaner & Water Eject',
      nicheVideo: 'Video Downloader & Status Saver',
      nichePdf: 'PDF Scanner & Document Reader',
      nicheCast: 'Screen Mirroring, TV Cast & Remote',
      nicheDrama: 'Short Drama, Mini Series & Reels',
      nicheScreen: 'Screen Time, App Blocker & Focus',
      nicheWifi: 'Wi-Fi Speed, VPN & Bluetooth Finder',
      nicheVault: 'Calculator Vault, App Lock & Alarm',
      nichePhoto: 'AI Photo Enhancer & BG Remover',
      nicheQuran: 'Quran, Prayer Times & Qibla',
      kpiAppsTitle: 'Apps in View',
      kpiInstallsTitle: 'Combined Real Installs',
      kpiVelocityTitle: 'Fastest Rising Velocity',
      kpiRisingTitle: 'Rising Challengers',
      kpiRisingSub: 'Under 100K installs or ≤ 90d old',
      kpiAvg: 'Avg',
      kpiAdsIap: 'with Ads / IAP',
      thRank: '#',
      thApp: 'Application & Developer',
      thCategory: 'Category',
      thInstalls: 'Installs (Est. Exact)',
      thVelocity: 'Est. Installs / Day',
      thRating: 'Rating',
      thTimeline: 'Released / Updated',
      thAction: 'Inspect',
      loadingTitle: 'Querying live Google Play Top Charts & app metadata...',
      loadingSub: 'Fetching real install counts, release dates, ratings, IAP/Ads flags, and calculating daily velocity.',
      emptyTitle: 'No apps match your current timeframe or install filters',
      emptySub: 'Try widening the Timeframe or Install Tier filter, or scan another country / niche.',
      inspectBtn: 'Inspect',
      liveUpdated: 'Live snapshot:',
      newBadge: 'NEW',
      perDay: '/day',
      daysOld: 'd old',
      updAgo: 'Upd',
      ago: 'ago',
      today: 'today',
      modalClose: 'Close',
      modalOpenPlay: 'Open Google Play',
      modalSpyKw: 'Spy ASO Keywords',
      modalInstalls: 'Real Installs',
      modalVelocity: 'Daily Velocity',
      modalReleased: 'Released Date',
      modalUpdated: 'Last Updated',
      modalMonetization: 'Monetization',
      modalSummary: 'App Summary & Positioning',
      modalScreenshots: 'Google Play Store Screenshots',
      modalRecentChanges: 'Latest Release Notes',
      freeWithAds: 'Free · Ad-Supported',
      freeWithIap: 'Free · IAP',
      freeClean: 'Free',
      catAll: 'All Applications',
      catTools: 'Tools & Utilities',
      catProd: 'Productivity',
      catPers: 'Personalization',
      catPhoto: 'Photography',
      catVideo: 'Video Players & Editors',
      catMusic: 'Music & Audio',
      catEnt: 'Entertainment',
      catFin: 'Finance',
      catHealth: 'Health & Fitness',
      catEdu: 'Education',
      catLife: 'Lifestyle',
      catComm: 'Communication',
      catGame: 'All Games',
      catCasual: 'Games · Casual',
      catPuzzle: 'Games · Puzzle',
      catAction: 'Games · Action',
      alertNoCsv: 'No app data to export yet!',
    },
    vi: {
      badge: 'APPSPY RADAR · THỐNG KÊ GOOGLE PLAY THỜI GIAN THỰC',
      title: 'AppSpy: Thống Kê Top App, Soi Ngách & Tốc Độ Install',
      subtitle: 'Theo dõi bảng xếp hạng Top App Google Play trực tiếp theo 14 quốc gia, 17 danh mục và 12 ngách UA thực chiến — lọc theo thời gian ra mắt/cập nhật, dải số lượt install, mô hình kiếm tiền (IAP/Ads) và tốc độ tăng trưởng lượt tải/ngày.',
      subCharts: 'Bảng Xếp Hạng Top App (AppSpy)',
      subKeywords: 'Săn Từ Khóa ASO (5 Yếu Tố)',
      colTopFree: 'Top Miễn Phí',
      colGrossing: 'Top Doanh Thu',
      colPaid: 'Top Trả Phí',
      colRising: 'Top Mới Nổi (Rising)',
      lblCountry: 'Quốc gia / Thị trường',
      lblCategory: 'Danh mục Google Play',
      lblNiche: 'Top theo Ngách (Niche Spy)',
      lblSearch: 'Tìm Ngách / App tùy chỉnh',
      searchPlaceholder: 'VD: emoji battery, pdf scanner, water eject...',
      btnScan: 'Quét Top App',
      btnScanning: 'Đang quét...',
      lblTimeframe: 'Lọc theo Thời gian',
      lblInstallTier: 'Lọc theo Số lượt Install',
      lblSortBy: 'Sắp xếp bảng',
      btnExport: 'Xuất CSV',
      btnRefresh: 'Làm mới Live',
      tfAll: 'Mọi thời điểm (Top hiện tại)',
      tfUpd7: 'Cập nhật trong 7 ngày qua',
      tfUpd30: 'Cập nhật trong 30 ngày qua',
      tfRel30: 'App mới ra mắt ≤ 30 ngày (Hot)',
      tfRel90: 'App mới nổi ≤ 90 ngày (Rising)',
      tfRel1y: 'Ra mắt trong 1 năm qua',
      tierAll: 'Mọi mức Install',
      tierUnder100k: 'Dưới 100K (Indie / Ngách dễ đánh)',
      tier100k1m: '100K – 1M (Đang Scale mạnh)',
      tier1m10m: '1M – 10M (Growth Winner)',
      tierOver10m: 'Trên 10M+ (Ông lớn Top Chart)',
      sortRank: '# Thứ hạng Top hiện tại',
      sortInstDesc: 'Lượt Install (Cao → Thấp)',
      sortInstAsc: 'Lượt Install (Thấp → Cao · Soi đối thủ yếu)',
      sortVelocity: 'Tốc độ tải / ngày (Hot Trend)',
      sortRating: 'Điểm đánh giá (Cao nhất ★)',
      sortReleased: 'Mới ra mắt nhất',
      sortUpdated: 'Mới cập nhật nhất',
      nicheNone: 'Theo Bảng Xếp Hạng Danh Mục',
      nicheEmoji: 'Emoji Battery & Status Bar',
      nicheBattery: 'Pin, Sạc Nhanh & Battery Health',
      nicheSpeaker: 'Loa, Đẩy Nước (Water Eject) & Volume',
      nicheVideo: 'Tải Video, Reels & Status Saver',
      nichePdf: 'Quét PDF & Đọc Tài Liệu',
      nicheCast: 'Screen Mirroring, TV Cast & Remote',
      nicheDrama: 'Short Drama, Mini Series & Reels',
      nicheScreen: 'Screen Time, Khóa App & Tập Trung',
      nicheWifi: 'Wi-Fi Speed, VPN & Tìm Bluetooth',
      nicheVault: 'Khóa Máy Tính, App Lock & Chống Trộm',
      nichePhoto: 'AI Nét Ảnh & Tách Nền',
      nicheQuran: 'Quran, Giờ Cầu Nguyện & Qibla',
      kpiAppsTitle: 'Số App trong bảng',
      kpiInstallsTitle: 'Tổng lượt Install thực tế',
      kpiVelocityTitle: 'Tăng trưởng nhanh nhất',
      kpiRisingTitle: 'App mới nổi / dễ cạnh tranh',
      kpiRisingSub: 'Dưới 100K tải hoặc mới ra ≤ 90 ngày',
      kpiAvg: 'TB',
      kpiAdsIap: 'có Ads / IAP',
      thRank: '#',
      thApp: 'Ứng dụng & Nhà phát triển',
      thCategory: 'Danh mục',
      thInstalls: 'Lượt Install (Ước tính)',
      thVelocity: 'Tốc độ tải / ngày',
      thRating: 'Đánh giá',
      thTimeline: 'Ra mắt / Cập nhật',
      thAction: 'Soi chi tiết',
      loadingTitle: 'Đang lấy bảng xếp hạng Top App trực tiếp từ Google Play...',
      loadingSub: 'Đọc số lượt install thực tế, ngày ra mắt, đánh giá, IAP/Ads và tính tốc độ tăng trưởng/ngày.',
      emptyTitle: 'Không có app nào khớp bộ lọc thời gian hoặc lượt install hiện tại',
      emptySub: 'Hãy mở rộng bộ lọc Thời gian / Số lượt Install hoặc chọn quốc gia / ngách khác.',
      inspectBtn: 'Soi App',
      liveUpdated: 'Dữ liệu live:',
      newBadge: 'MỚI',
      perDay: '/ngày',
      daysOld: 'ngày tuổi',
      updAgo: 'CN',
      ago: 'trước',
      today: 'hôm nay',
      modalClose: 'Đóng',
      modalOpenPlay: 'Mở Google Play',
      modalSpyKw: 'Soi Từ Khóa ASO',
      modalInstalls: 'Lượt Install Thực',
      modalVelocity: 'Tốc Độ / Ngày',
      modalReleased: 'Ngày Ra Mắt',
      modalUpdated: 'Cập Nhật Gần Nhất',
      modalMonetization: 'Kiếm Tiền',
      modalSummary: 'Tóm Tắt & Định Vị Ứng Dụng',
      modalScreenshots: 'Ảnh Chụp Màn Hình Trên Google Play',
      modalRecentChanges: 'Ghi Chú Bản Cập Nhật Mới Nhất',
      freeWithAds: 'Miễn phí · Có Ads',
      freeWithIap: 'Miễn phí · Có IAP',
      freeClean: 'Miễn phí',
      catAll: 'Tất cả Ứng dụng',
      catTools: 'Công cụ (Tools)',
      catProd: 'Năng suất (Productivity)',
      catPers: 'Cá nhân hóa (Personalization)',
      catPhoto: 'Nhiếp ảnh (Photography)',
      catVideo: 'Trình phát & Sửa Video',
      catMusic: 'Nhạc & Âm thanh',
      catEnt: 'Giải trí (Entertainment)',
      catFin: 'Tài chính (Finance)',
      catHealth: 'Sức khỏe & Thể hình',
      catEdu: 'Giáo dục (Education)',
      catLife: 'Phong cách sống',
      catComm: 'Liên lạc (Communication)',
      catGame: 'Tất cả Game',
      catCasual: 'Game Casual',
      catPuzzle: 'Game Puzzle',
      catAction: 'Game Action',
      alertNoCsv: 'Chưa có dữ liệu App để xuất CSV!',
    },
  };

  function tr(key) {
    var dict = isVi() ? T.vi : T.en;
    return dict[key] || T.en[key] || key;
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

  function fmtRelativeDays(ts) {
    if (!ts) return '—';
    var diffDays = Math.max(0, Math.floor((Date.now() - ts) / 86400000));
    if (diffDays === 0) return tr('today');
    if (diffDays < 30) return diffDays + (isVi() ? ' ngày ' : 'd ') + tr('ago');
    if (diffDays < 365) return Math.floor(diffDays / 30) + (isVi() ? ' tháng ' : 'mo ') + tr('ago');
    return (diffDays / 365).toFixed(1) + (isVi() ? ' năm ' : 'y ') + tr('ago');
  }

  function fmtDateShort(ts, fallbackStr) {
    if (fallbackStr) return fallbackStr;
    if (!ts) return '—';
    try {
      return new Date(ts).toLocaleDateString(isVi() ? 'vi-VN' : 'en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch (e) {
      return '—';
    }
  }

  var COUNTRIES = [
    ['us', '🇺🇸 United States (US)'],
    ['vn', '🇻🇳 Việt Nam (VN)'],
    ['gb', '🇬🇧 United Kingdom (UK)'],
    ['de', '🇩🇪 Germany (DE)'],
    ['jp', '🇯🇵 Japan (JP)'],
    ['kr', '🇰🇷 South Korea (KR)'],
    ['br', '🇧🇷 Brazil (BR)'],
    ['in', '🇮🇳 India (IN)'],
    ['id', '🇮🇩 Indonesia (ID)'],
    ['th', '🇹🇭 Thailand (TH)'],
    ['ph', '🇵🇭 Philippines (PH)'],
    ['ca', '🇨🇦 Canada (CA)'],
    ['au', '🇦🇺 Australia (AU)'],
    ['fr', '🇫🇷 France (FR)'],
  ];

  var CATEGORIES = [
    ['APPLICATION', 'catAll'],
    ['TOOLS', 'catTools'],
    ['PRODUCTIVITY', 'catProd'],
    ['PERSONALIZATION', 'catPers'],
    ['PHOTOGRAPHY', 'catPhoto'],
    ['VIDEO_PLAYERS', 'catVideo'],
    ['MUSIC_AND_AUDIO', 'catMusic'],
    ['ENTERTAINMENT', 'catEnt'],
    ['FINANCE', 'catFin'],
    ['HEALTH_AND_FITNESS', 'catHealth'],
    ['EDUCATION', 'catEdu'],
    ['LIFESTYLE', 'catLife'],
    ['COMMUNICATION', 'catComm'],
    ['GAME', 'catGame'],
    ['GAME_CASUAL', 'catCasual'],
    ['GAME_PUZZLE', 'catPuzzle'],
    ['GAME_ACTION', 'catAction'],
  ];

  var NICHES = [
    ['none', 'nicheNone'],
    ['emoji_battery', 'nicheEmoji'],
    ['battery_charging', 'nicheBattery'],
    ['sound_speaker', 'nicheSpeaker'],
    ['video_media', 'nicheVideo'],
    ['pdf_scanner', 'nichePdf'],
    ['screen_cast', 'nicheCast'],
    ['short_drama', 'nicheDrama'],
    ['screen_time', 'nicheScreen'],
    ['wifi_network', 'nicheWifi'],
    ['security_vault', 'nicheVault'],
    ['ai_photo', 'nichePhoto'],
    ['quran_prayer', 'nicheQuran'],
  ];

  function applyClientFilters() {
    var now = Date.now();
    var list = state.rawItems.slice();

    // Timeframe filter
    if (state.timeframe === 'updated_7d') {
      list = list.filter(function (a) { return a.updatedTimestamp && (now - a.updatedTimestamp) <= 7 * 86400000; });
    } else if (state.timeframe === 'updated_30d') {
      list = list.filter(function (a) { return a.updatedTimestamp && (now - a.updatedTimestamp) <= 30 * 86400000; });
    } else if (state.timeframe === 'released_30d') {
      list = list.filter(function (a) { return a.ageDays !== null && a.ageDays <= 30; });
    } else if (state.timeframe === 'released_90d') {
      list = list.filter(function (a) { return a.ageDays !== null && a.ageDays <= 90; });
    } else if (state.timeframe === 'released_1y') {
      list = list.filter(function (a) { return a.ageDays !== null && a.ageDays <= 365; });
    }

    // Install tier filter
    if (state.installTier === 'under_100k') {
      list = list.filter(function (a) { return (a.maxInstalls || a.minInstalls) < 100000; });
    } else if (state.installTier === '100k_1m') {
      list = list.filter(function (a) {
        var v = a.maxInstalls || a.minInstalls;
        return v >= 100000 && v < 1000000;
      });
    } else if (state.installTier === '1m_10m') {
      list = list.filter(function (a) {
        var v = a.maxInstalls || a.minInstalls;
        return v >= 1000000 && v < 10000000;
      });
    } else if (state.installTier === 'over_10m') {
      list = list.filter(function (a) { return (a.maxInstalls || a.minInstalls) >= 10000000; });
    }

    // Sort
    list.sort(function (a, b) {
      var av = a.maxInstalls || a.minInstalls || 0;
      var bv = b.maxInstalls || b.minInstalls || 0;
      switch (state.sortBy) {
        case 'installs_desc': return bv - av;
        case 'installs_asc': return av - bv;
        case 'velocity_desc': return (b.estDailyInstalls || 0) - (a.estDailyInstalls || 0);
        case 'rating_desc': return (b.score || 0) - (a.score || 0);
        case 'released_desc': return (b.releasedTimestamp || 0) - (a.releasedTimestamp || 0);
        case 'updated_desc': return (b.updatedTimestamp || 0) - (a.updatedTimestamp || 0);
        default: return (a.rank || 999) - (b.rank || 999);
      }
    });

    state.filteredItems = list;
  }

  function renderHeaderSwitch() {
    var bar = document.getElementById('appspyHeaderShell');
    if (!bar) return;

    var chartsActive = state.subTab === 'charts';
    bar.innerHTML =
      '<div class="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">' +
        '<div class="space-y-1 max-w-3xl">' +
          '<div class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-indigo-600">' +
            '<span class="relative flex h-2 w-2"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span></span>' +
            '<span>' + esc(tr('badge')) + '</span>' +
          '</div>' +
          '<h2 class="text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight">' + esc(tr('title')) + '</h2>' +
          '<p class="text-xs sm:text-[13px] text-slate-600 leading-relaxed">' + esc(tr('subtitle')) + '</p>' +
        '</div>' +
        '<div class="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 self-start lg:self-center shrink-0">' +
          '<button type="button" onclick="window.appSpySetSubTab(\'charts\')" class="px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ' +
            (chartsActive ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900') + '">' +
            '<span>🏆 ' + esc(tr('subCharts')) + '</span>' +
          '</button>' +
          '<button type="button" onclick="window.appSpySetSubTab(\'keywords\')" class="px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ' +
            (!chartsActive ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900') + '">' +
            '<span>🎯 ' + esc(tr('subKeywords')) + '</span>' +
          '</button>' +
        '</div>' +
      '</div>';
  }

  function renderChartsPanel() {
    var root = document.getElementById('appspyChartsPanel');
    if (!root) return;

    applyClientFilters();
    var items = state.filteredItems;

    // KPI computations
    var totalInstalls = 0;
    var adsOrIapCount = 0;
    var risingCount = 0;
    var topVelApp = null;
    var maxInstInList = 1;

    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var inst = it.maxInstalls || it.minInstalls || 0;
      totalInstalls += inst;
      if (inst > maxInstInList) maxInstInList = inst;
      if (it.adSupported || it.offersIAP) adsOrIapCount++;
      if (inst < 100000 || (it.ageDays !== null && it.ageDays <= 90)) risingCount++;
      if (!topVelApp || (it.estDailyInstalls || 0) > (topVelApp.estDailyInstalls || 0)) {
        topVelApp = it;
      }
    }
    var avgInst = items.length ? Math.round(totalInstalls / items.length) : 0;
    var adsIapPct = items.length ? Math.round((adsOrIapCount / items.length) * 100) : 0;

    var collections = [
      ['TOP_FREE', '🔥 ' + tr('colTopFree')],
      ['GROSSING', '💰 ' + tr('colGrossing')],
      ['TOP_PAID', '💎 ' + tr('colPaid')],
      ['TOP_RISING', '🚀 ' + tr('colRising')],
    ];

    var colPillsHtml = collections.map(function (c) {
      var active = state.collection === c[0] && state.niche === 'none' && !state.query;
      return '<button type="button" onclick="window.appSpySelectCollection(\'' + c[0] + '\')" class="px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer border ' +
        (active
          ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
          : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:text-indigo-700') + '">' +
        esc(c[1]) + '</button>';
    }).join('');

    var countryOpts = COUNTRIES.map(function (c) {
      return '<option value="' + c[0] + '"' + (state.country === c[0] ? ' selected' : '') + '>' + esc(c[1]) + '</option>';
    }).join('');

    var catOpts = CATEGORIES.map(function (c) {
      return '<option value="' + c[0] + '"' + (state.category === c[0] ? ' selected' : '') + '>' + esc(tr(c[1])) + '</option>';
    }).join('');

    var nicheOpts = NICHES.map(function (n) {
      return '<option value="' + n[0] + '"' + (state.niche === n[0] ? ' selected' : '') + '>' + esc(tr(n[1])) + '</option>';
    }).join('');

    var tfOpts = [
      ['all', tr('tfAll')],
      ['updated_7d', tr('tfUpd7')],
      ['updated_30d', tr('tfUpd30')],
      ['released_30d', tr('tfRel30')],
      ['released_90d', tr('tfRel90')],
      ['released_1y', tr('tfRel1y')],
    ].map(function (o) {
      return '<option value="' + o[0] + '"' + (state.timeframe === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
    }).join('');

    var tierOpts = [
      ['all', tr('tierAll')],
      ['under_100k', '🔥 ' + tr('tierUnder100k')],
      ['100k_1m', '🚀 ' + tr('tier100k1m')],
      ['1m_10m', '💎 ' + tr('tier1m10m')],
      ['over_10m', '👑 ' + tr('tierOver10m')],
    ].map(function (o) {
      return '<option value="' + o[0] + '"' + (state.installTier === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
    }).join('');

    var sortOpts = [
      ['rank', tr('sortRank')],
      ['installs_desc', tr('sortInstDesc')],
      ['installs_asc', tr('sortInstAsc')],
      ['velocity_desc', tr('sortVelocity')],
      ['rating_desc', tr('sortRating')],
      ['released_desc', tr('sortReleased')],
      ['updated_desc', tr('sortUpdated')],
    ].map(function (o) {
      return '<option value="' + o[0] + '"' + (state.sortBy === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
    }).join('');

    // Build rows
    var tableBodyHtml = '';
    if (state.loading) {
      tableBodyHtml =
        '<tr><td colspan="8" class="px-6 py-16 text-center">' +
          '<div class="inline-flex items-center justify-center w-11 h-11 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100 mb-3">' +
            '<svg class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3.5"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg>' +
          '</div>' +
          '<p class="text-sm font-bold text-slate-900">' + esc(tr('loadingTitle')) + '</p>' +
          '<p class="text-xs text-slate-500 mt-1 max-w-md mx-auto">' + esc(tr('loadingSub')) + '</p>' +
        '</td></tr>';
    } else if (state.error) {
      tableBodyHtml =
        '<tr><td colspan="8" class="px-6 py-12 text-center text-rose-600 text-sm font-semibold">' +
          '⚠️ ' + esc(state.error) +
        '</td></tr>';
    } else if (items.length === 0) {
      tableBodyHtml =
        '<tr><td colspan="8" class="px-6 py-14 text-center">' +
          '<p class="text-sm font-bold text-slate-800">' + esc(tr('emptyTitle')) + '</p>' +
          '<p class="text-xs text-slate-500 mt-1">' + esc(tr('emptySub')) + '</p>' +
        '</td></tr>';
    } else {
      tableBodyHtml = items.map(function (app, idx) {
        var displayRank = idx + 1;
        var rankCls = displayRank === 1
          ? 'bg-amber-400/20 text-amber-800 border-amber-300'
          : displayRank === 2
          ? 'bg-slate-200/80 text-slate-700 border-slate-300'
          : displayRank === 3
          ? 'bg-orange-100 text-orange-800 border-orange-200'
          : 'bg-slate-50 text-slate-600 border-slate-200';

        var instNum = app.maxInstalls || app.minInstalls || 0;
        var pctBar = Math.max(6, Math.min(100, Math.round((Math.log10(Math.max(10, instNum)) / Math.log10(Math.max(100, maxInstInList))) * 100)));
        var isNew = app.ageDays !== null && app.ageDays <= 90;
        var vel = app.estDailyInstalls || 0;
        var velCls = vel >= 5000 ? 'text-emerald-700 bg-emerald-50 border-emerald-200' : vel >= 1000 ? 'text-indigo-700 bg-indigo-50 border-indigo-200' : 'text-slate-600 bg-slate-50 border-slate-200';

        return '<tr class="hover:bg-indigo-50/35 transition cursor-pointer" onclick="window.appSpyInspect(\'' + esc(app.appId) + '\')">' +
          '<td class="px-4 py-3.5 whitespace-nowrap">' +
            '<span class="inline-flex items-center justify-center w-7 h-7 rounded-lg border font-mono text-xs font-extrabold ' + rankCls + '">' + displayRank + '</span>' +
          '</td>' +
          '<td class="px-4 py-3.5 min-w-[270px]">' +
            '<div class="flex items-center gap-3">' +
              '<img src="' + esc(app.icon) + '" alt="" loading="lazy" class="w-11 h-11 rounded-xl border border-slate-200 object-cover shrink-0 bg-slate-100" />' +
              '<div class="min-w-0">' +
                '<div class="flex items-center gap-1.5 flex-wrap">' +
                  '<span class="font-bold text-slate-900 text-[13px] truncate max-w-[230px]">' + esc(app.title) + '</span>' +
                  (isNew ? '<span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-extrabold uppercase">' + esc(tr('newBadge')) + '</span>' : '') +
                  (app.offersIAP ? '<span class="px-1.5 py-0.5 rounded bg-violet-100 text-violet-700 text-[9px] font-bold">IAP</span>' : '') +
                  (app.adSupported ? '<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[9px] font-bold">Ads</span>' : '') +
                  (!app.free ? '<span class="px-1.5 py-0.5 rounded bg-sky-100 text-sky-800 text-[9px] font-bold">' + esc(app.priceText) + '</span>' : '') +
                '</div>' +
                '<div class="text-[11px] text-slate-500 truncate max-w-[260px]">' + esc(app.developer) + '</div>' +
                '<div class="text-[10px] font-mono text-slate-400 truncate max-w-[260px]">' + esc(app.appId) + '</div>' +
              '</div>' +
            '</div>' +
          '</td>' +
          '<td class="px-4 py-3.5 whitespace-nowrap">' +
            '<span class="px-2 py-1 rounded-md bg-slate-100 border border-slate-200 text-[11px] font-semibold text-slate-700">' + esc(app.genre) + '</span>' +
          '</td>' +
          '<td class="px-4 py-3.5 whitespace-nowrap min-w-[150px]">' +
            '<div class="flex items-baseline justify-between gap-2">' +
              '<span class="font-mono font-extrabold text-slate-900 text-xs">' + esc(fmtCompact(instNum)) + '</span>' +
              '<span class="text-[10px] text-slate-400 font-mono">' + esc(app.installs) + '</span>' +
            '</div>' +
            '<div class="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden mt-1.5">' +
              '<div class="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500" style="width:' + pctBar + '%"></div>' +
            '</div>' +
          '</td>' +
          '<td class="px-4 py-3.5 whitespace-nowrap">' +
            (vel > 0
              ? '<span class="inline-flex items-center gap-1 px-2 py-1 rounded-md border font-mono text-[11px] font-bold ' + velCls + '">~' + esc(fmtCompact(vel)) + esc(tr('perDay')) + '</span>'
              : '<span class="text-xs text-slate-400">—</span>') +
          '</td>' +
          '<td class="px-4 py-3.5 whitespace-nowrap">' +
            '<div class="font-mono text-xs font-bold text-slate-900">★ ' + esc(app.scoreText) + '</div>' +
            '<div class="text-[10px] text-slate-500 font-mono">' + (app.ratings > 0 ? esc(fmtCompact(app.ratings)) : '—') + '</div>' +
          '</td>' +
          '<td class="px-4 py-3.5 whitespace-nowrap text-[11px]">' +
            '<div class="font-semibold text-slate-800">' + esc(fmtDateShort(app.releasedTimestamp, app.released)) + (app.ageDays !== null && app.ageDays <= 180 ? ' <span class="text-emerald-600 font-mono">(' + app.ageDays + esc(tr('daysOld')) + ')</span>' : '') + '</div>' +
            '<div class="text-[10px] text-slate-400">' + esc(tr('updAgo')) + ': ' + esc(fmtRelativeDays(app.updatedTimestamp)) + '</div>' +
          '</td>' +
          '<td class="px-4 py-3.5 whitespace-nowrap text-right">' +
            '<button type="button" onclick="event.stopPropagation(); window.appSpyInspect(\'' + esc(app.appId) + '\')" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-indigo-600 text-white text-[11px] font-bold transition cursor-pointer">' + esc(tr('inspectBtn')) + ' →</button>' +
          '</td>' +
        '</tr>';
      }).join('');
    }

    var fetchedBadge = state.fetchedAt
      ? '<span class="text-[11px] font-mono text-slate-400">' + esc(tr('liveUpdated')) + ' ' + esc(new Date(state.fetchedAt).toLocaleTimeString()) + '</span>'
      : '';

    root.innerHTML =
      // Control Bar
      '<div class="bg-white border border-slate-200/90 rounded-xl p-5 shadow-2xs space-y-4">' +
        // Quick Chart Type Pills + Action Buttons
        '<div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">' +
          '<div class="flex flex-wrap items-center gap-2">' + colPillsHtml + '</div>' +
          '<div class="flex items-center gap-2">' +
            fetchedBadge +
            '<button type="button" onclick="window.appSpyExportCsv()" class="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer transition">⬇ ' + esc(tr('btnExport')) + '</button>' +
            '<button type="button" onclick="window.appSpyFetchCharts()" class="px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-indigo-600 text-white text-xs font-bold shadow-xs cursor-pointer transition">' + (state.loading ? esc(tr('btnScanning')) : '🔍 ' + esc(tr('btnScan'))) + '</button>' +
          '</div>' +
        '</div>' +

        // Row 1: Server-side Top Chart Filters (Country, Category, Niche, Custom Search)
        '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">' +
          '<div>' +
            '<label class="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">' + esc(tr('lblCountry')) + '</label>' +
            '<select onchange="window.appSpyUpdateFilter(\'country\', this.value, true)" class="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:border-indigo-600">' + countryOpts + '</select>' +
          '</div>' +
          '<div>' +
            '<label class="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">' + esc(tr('lblCategory')) + '</label>' +
            '<select onchange="window.appSpyUpdateFilter(\'category\', this.value, true)" class="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:border-indigo-600">' + catOpts + '</select>' +
          '</div>' +
          '<div>' +
            '<label class="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">' + esc(tr('lblNiche')) + '</label>' +
            '<select onchange="window.appSpyUpdateFilter(\'niche\', this.value, true)" class="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:border-indigo-600">' + nicheOpts + '</select>' +
          '</div>' +
          '<div>' +
            '<label class="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">' + esc(tr('lblSearch')) + '</label>' +
            '<div class="relative flex items-center">' +
              '<input id="appspyQueryInput" type="text" value="' + esc(state.query) + '" placeholder="' + esc(tr('searchPlaceholder')) + '" onkeydown="if(event.key===\'Enter\'){window.appSpySearchNow();}" class="w-full bg-white border border-slate-300 rounded-lg pl-3 pr-10 py-2 text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600" />' +
              '<button type="button" onclick="window.appSpySearchNow()" class="absolute right-1.5 p-1.5 rounded-md bg-slate-900 hover:bg-indigo-600 text-white cursor-pointer transition" title="' + esc(tr('btnScan')) + '">🔍</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        // Row 2: Instant Analytical Filters (Timeframe, Install Volume Tier, Sort By)
        '<div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">' +
          '<div>' +
            '<label class="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">⏱ ' + esc(tr('lblTimeframe')) + '</label>' +
            '<select onchange="window.appSpyUpdateFilter(\'timeframe\', this.value, false)" class="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-indigo-600">' + tfOpts + '</select>' +
          '</div>' +
          '<div>' +
            '<label class="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">📊 ' + esc(tr('lblInstallTier')) + '</label>' +
            '<select onchange="window.appSpyUpdateFilter(\'installTier\', this.value, false)" class="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-indigo-600">' + tierOpts + '</select>' +
          '</div>' +
          '<div>' +
            '<label class="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">⇅ ' + esc(tr('lblSortBy')) + '</label>' +
            '<select onchange="window.appSpyUpdateFilter(\'sortBy\', this.value, false)" class="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-indigo-600">' + sortOpts + '</select>' +
          '</div>' +
        '</div>' +
      '</div>' +

      // KPI Summary Cards
      '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">' +
        '<div class="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">' +
          '<div class="text-[11px] font-bold uppercase tracking-wider text-slate-500">' + esc(tr('kpiAppsTitle')) + '</div>' +
          '<div class="text-2xl font-extrabold font-mono text-slate-900 mt-1">' + items.length + ' <span class="text-xs font-semibold text-slate-400">/ ' + state.rawItems.length + '</span></div>' +
          '<div class="text-[11px] text-slate-500 mt-1">' + adsIapPct + '% ' + esc(tr('kpiAdsIap')) + '</div>' +
        '</div>' +
        '<div class="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">' +
          '<div class="text-[11px] font-bold uppercase tracking-wider text-slate-500">' + esc(tr('kpiInstallsTitle')) + '</div>' +
          '<div class="text-2xl font-extrabold font-mono text-indigo-600 mt-1">' + esc(fmtCompact(totalInstalls)) + '</div>' +
          '<div class="text-[11px] text-slate-500 mt-1">' + esc(tr('kpiAvg')) + ': <b class="font-mono text-slate-700">' + esc(fmtCompact(avgInst)) + '</b> / app</div>' +
        '</div>' +
        '<div class="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs ' + (topVelApp ? 'cursor-pointer hover:border-indigo-300 transition' : '') + '"' + (topVelApp ? ' onclick="window.appSpyInspect(\'' + esc(topVelApp.appId) + '\')"' : '') + '>' +
          '<div class="text-[11px] font-bold uppercase tracking-wider text-slate-500">' + esc(tr('kpiVelocityTitle')) + '</div>' +
          '<div class="text-2xl font-extrabold font-mono text-emerald-600 mt-1">' + (topVelApp && topVelApp.estDailyInstalls > 0 ? '~' + esc(fmtCompact(topVelApp.estDailyInstalls)) + esc(tr('perDay')) : '—') + '</div>' +
          '<div class="text-[11px] text-slate-600 font-semibold truncate mt-1">' + (topVelApp ? esc(topVelApp.title) : '—') + '</div>' +
        '</div>' +
        '<div class="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">' +
          '<div class="text-[11px] font-bold uppercase tracking-wider text-slate-500">' + esc(tr('kpiRisingTitle')) + '</div>' +
          '<div class="text-2xl font-extrabold font-mono text-amber-600 mt-1">' + risingCount + '</div>' +
          '<div class="text-[11px] text-slate-500 mt-1">' + esc(tr('kpiRisingSub')) + '</div>' +
        '</div>' +
      '</div>' +

      // Leaderboard Table
      '<div class="bg-white border border-slate-200/90 rounded-xl overflow-hidden shadow-2xs">' +
        '<div class="overflow-x-auto custom-scrollbar">' +
          '<table class="w-full text-left border-collapse">' +
            '<thead class="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200">' +
              '<tr>' +
                '<th class="px-4 py-3">' + esc(tr('thRank')) + '</th>' +
                '<th class="px-4 py-3">' + esc(tr('thApp')) + '</th>' +
                '<th class="px-4 py-3">' + esc(tr('thCategory')) + '</th>' +
                '<th class="px-4 py-3">' + esc(tr('thInstalls')) + '</th>' +
                '<th class="px-4 py-3">' + esc(tr('thVelocity')) + '</th>' +
                '<th class="px-4 py-3">' + esc(tr('thRating')) + '</th>' +
                '<th class="px-4 py-3">' + esc(tr('thTimeline')) + '</th>' +
                '<th class="px-4 py-3 text-right">' + esc(tr('thAction')) + '</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody class="divide-y divide-slate-100">' + tableBodyHtml + '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>';
  }

  function renderModal() {
    var modal = document.getElementById('appspyDetailModal');
    if (!modal) return;
    var app = state.selectedApp;
    if (!app) {
      modal.classList.add('hidden');
      modal.innerHTML = '';
      return;
    }

    var instNum = app.maxInstalls || app.minInstalls || 0;
    var monLabel = !app.free
      ? app.priceText
      : app.offersIAP && app.adSupported
      ? 'Hybrid (Ads + IAP' + (app.iapRange ? ' ' + app.iapRange : '') + ')'
      : app.offersIAP
      ? tr('freeWithIap') + (app.iapRange ? ' (' + app.iapRange + ')' : '')
      : app.adSupported
      ? tr('freeWithAds')
      : tr('freeClean');

    var shotsHtml = (app.screenshots || []).length
      ? '<div class="space-y-2">' +
          '<div class="text-xs font-bold uppercase tracking-wider text-slate-500">' + esc(tr('modalScreenshots')) + '</div>' +
          '<div class="flex gap-2.5 overflow-x-auto pb-2 custom-scrollbar">' +
            app.screenshots.map(function (s) {
              return '<img src="' + esc(s) + '" alt="" loading="lazy" class="h-44 rounded-xl border border-slate-200 object-cover shrink-0 bg-slate-100" />';
            }).join('') +
          '</div>' +
        '</div>'
      : '';

    modal.classList.remove('hidden');
    modal.innerHTML =
      '<div class="fixed inset-0 z-[9995] bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5" onclick="if(event.target===this) window.appSpyCloseModal()">' +
        '<div class="bg-white border border-slate-200 rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden">' +
          // Header
          '<div class="p-5 border-b border-slate-200 bg-slate-50 flex items-start justify-between gap-4">' +
            '<div class="flex items-center gap-3.5 min-w-0">' +
              '<img src="' + esc(app.icon) + '" alt="" class="w-16 h-16 rounded-2xl border border-slate-200 shadow-xs shrink-0 bg-white" />' +
              '<div class="min-w-0">' +
                '<div class="flex items-center gap-2 flex-wrap">' +
                  '<span class="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-700 text-[10px] font-bold uppercase">' + esc(app.genre) + '</span>' +
                  '<span class="text-[11px] font-mono text-slate-500">v' + esc(app.version || '—') + '</span>' +
                '</div>' +
                '<h3 class="text-lg sm:text-xl font-extrabold text-slate-900 truncate mt-0.5">' + esc(app.title) + '</h3>' +
                '<div class="text-xs text-slate-600 font-medium truncate">' + esc(app.developer) + ' · <span class="font-mono text-indigo-600">' + esc(app.appId) + '</span></div>' +
              '</div>' +
            '</div>' +
            '<button type="button" onclick="window.appSpyCloseModal()" class="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 font-bold text-lg flex items-center justify-center cursor-pointer shrink-0">&times;</button>' +
          '</div>' +

          // Body
          '<div class="p-5 overflow-y-auto custom-scrollbar space-y-5">' +
            '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3">' +
              '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200">' +
                '<div class="text-[10px] font-bold uppercase text-slate-500">' + esc(tr('modalInstalls')) + '</div>' +
                '<div class="text-base font-extrabold font-mono text-slate-900 mt-0.5">' + esc(fmtCompact(instNum)) + '</div>' +
                '<div class="text-[10px] text-slate-400 font-mono">' + esc(app.installs) + '</div>' +
              '</div>' +
              '<div class="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200">' +
                '<div class="text-[10px] font-bold uppercase text-emerald-700">' + esc(tr('modalVelocity')) + '</div>' +
                '<div class="text-base font-extrabold font-mono text-emerald-700 mt-0.5">' + (app.estDailyInstalls > 0 ? '~' + esc(fmtCompact(app.estDailyInstalls)) + esc(tr('perDay')) : '—') + '</div>' +
                '<div class="text-[10px] text-emerald-600 font-mono">★ ' + esc(app.scoreText) + ' (' + esc(fmtCompact(app.ratings)) + ')</div>' +
              '</div>' +
              '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200">' +
                '<div class="text-[10px] font-bold uppercase text-slate-500">' + esc(tr('modalReleased')) + '</div>' +
                '<div class="text-xs font-bold text-slate-900 mt-1">' + esc(fmtDateShort(app.releasedTimestamp, app.released)) + '</div>' +
                '<div class="text-[10px] text-slate-500">' + (app.ageDays ? app.ageDays + ' ' + esc(tr('daysOld')) : '—') + '</div>' +
              '</div>' +
              '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200">' +
                '<div class="text-[10px] font-bold uppercase text-slate-500">' + esc(tr('modalMonetization')) + '</div>' +
                '<div class="text-xs font-bold text-indigo-700 mt-1">' + esc(monLabel) + '</div>' +
                '<div class="text-[10px] text-slate-400">' + esc(tr('modalUpdated')) + ': ' + esc(fmtRelativeDays(app.updatedTimestamp)) + '</div>' +
              '</div>' +
            '</div>' +

            shotsHtml +

            (app.summary || app.description
              ? '<div class="space-y-1.5">' +
                  '<div class="text-xs font-bold uppercase tracking-wider text-slate-500">' + esc(tr('modalSummary')) + '</div>' +
                  (app.summary ? '<p class="text-xs font-semibold text-slate-800 bg-indigo-50/60 border border-indigo-100 rounded-lg p-3">' + esc(app.summary) + '</p>' : '') +
                  (app.description ? '<p class="text-xs text-slate-600 leading-relaxed whitespace-pre-line">' + esc(app.description) + '</p>' : '') +
                '</div>'
              : '') +

            (app.recentChanges
              ? '<div class="space-y-1.5">' +
                  '<div class="text-xs font-bold uppercase tracking-wider text-slate-500">' + esc(tr('modalRecentChanges')) + '</div>' +
                  '<p class="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3 whitespace-pre-line">' + esc(app.recentChanges) + '</p>' +
                '</div>'
              : '') +
          '</div>' +

          // Footer Actions
          '<div class="p-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2">' +
            '<button type="button" onclick="window.appSpyCloseModal()" class="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer">' + esc(tr('modalClose')) + '</button>' +
            '<div class="flex items-center gap-2">' +
              '<button type="button" onclick="window.appSpyJumpToKeywords(\'' + esc(app.title.replace(/'/g, '')) + '\')" class="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer">🎯 ' + esc(tr('modalSpyKw')) + '</button>' +
              '<a href="' + esc(app.url) + '" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold">↗ ' + esc(tr('modalOpenPlay')) + '</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function syncSubTabsVisibility() {
    var chartsEl = document.getElementById('appspyChartsPanel');
    var kwEl = document.getElementById('appspyKeywordPanel');
    if (chartsEl) chartsEl.classList.toggle('hidden', state.subTab !== 'charts');
    if (kwEl) kwEl.classList.toggle('hidden', state.subTab !== 'keywords');
  }

  function renderAll() {
    renderHeaderSwitch();
    syncSubTabsVisibility();
    renderChartsPanel();
    if (state.selectedApp) renderModal();
  }

  async function fetchCharts() {
    state.loading = true;
    state.error = null;
    state.loadedOnce = true;
    renderChartsPanel();

    try {
      var res = await fetch('/api/ua-course/appspy-charts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          collection: state.collection,
          category: state.category,
          niche: state.niche,
          query: state.query,
          country: state.country,
          num: 30,
        }),
      });
      var json = await res.json();
      if (!res.ok || json.status !== 'success') {
        throw new Error(json.message || 'API error');
      }
      state.rawItems = Array.isArray(json.data) ? json.data : [];
      state.fetchedAt = json.fetchedAt || new Date().toISOString();
    } catch (err) {
      state.error = (err && err.message) ? err.message : 'Network error';
    } finally {
      state.loading = false;
      renderChartsPanel();
    }
  }

  // Public API handlers
  window.appSpySetSubTab = function (tab) {
    state.subTab = tab === 'keywords' ? 'keywords' : 'charts';
    renderAll();
    if (state.subTab === 'charts' && !state.loadedOnce && !state.loading) {
      fetchCharts();
    }
  };

  window.appSpySelectCollection = function (col) {
    state.collection = col;
    state.niche = 'none';
    state.query = '';
    fetchCharts();
  };

  window.appSpyUpdateFilter = function (field, value, shouldRefetch) {
    var prev = state[field];
    state[field] = value;
    if (field === 'category' && value !== prev) {
      state.niche = 'none';
      state.query = '';
    }
    if (field === 'niche' && value !== 'none') {
      state.query = '';
    }
    if (shouldRefetch) {
      fetchCharts();
    } else {
      renderChartsPanel();
    }
  };

  window.appSpySearchNow = function () {
    var inp = document.getElementById('appspyQueryInput');
    state.query = inp ? inp.value.trim() : '';
    if (state.query) state.niche = 'none';
    fetchCharts();
  };

  window.appSpyFetchCharts = fetchCharts;

  window.appSpyInspect = function (appId) {
    var found = state.rawItems.find(function (a) { return a.appId === appId; });
    if (found) {
      state.selectedApp = found;
      renderModal();
    }
  };

  window.appSpyCloseModal = function () {
    state.selectedApp = null;
    renderModal();
  };

  window.appSpyJumpToKeywords = function (title) {
    state.selectedApp = null;
    renderModal();
    state.subTab = 'keywords';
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
    applyClientFilters();
    if (!state.filteredItems.length) {
      alert(tr('alertNoCsv'));
      return;
    }
    var headers = ['Rank', 'Title', 'AppId', 'Developer', 'Category', 'InstallsLabel', 'EstExactInstalls', 'EstDailyInstalls', 'Rating', 'RatingsCount', 'Free', 'Price', 'OffersIAP', 'AdSupported', 'Released', 'AgeDays', 'GooglePlayURL'];
    var rows = [headers.join(',')];
    state.filteredItems.forEach(function (a, idx) {
      var cols = [
        idx + 1,
        a.title,
        a.appId,
        a.developer,
        a.genre,
        a.installs,
        a.maxInstalls || a.minInstalls,
        a.estDailyInstalls,
        a.scoreText,
        a.ratings,
        a.free,
        a.priceText,
        a.offersIAP,
        a.adSupported,
        a.released || '',
        a.ageDays || '',
        a.url,
      ].map(function (v) {
        return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
      });
      rows.push(cols.join(','));
    });
    var blob = new Blob(['\uFEFF' + rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'appspy-' + state.country + '-' + (state.niche !== 'none' ? state.niche : state.category.toLowerCase()) + '.csv';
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
          if (state.subTab === 'charts' && !state.loadedOnce && !state.loading) {
            fetchCharts();
          }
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
    // If page opened directly on ?tab=aso
    var tabEl = document.getElementById('tabContent-aso');
    if (tabEl && !tabEl.classList.contains('hidden') && !state.loadedOnce) {
      fetchCharts();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      setTimeout(boot, 40);
    });
  } else {
    setTimeout(boot, 40);
  }
})();
