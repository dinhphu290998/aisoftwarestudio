import type { UaLocale } from './uaCourseConfig';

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

export const KB_CATEGORIES: Record<KbCategory, { en: string; vi: string }> = {
  'google-ads': { en: 'Google App Campaigns', vi: 'Google App Campaigns' },
  'meta-tiktok': { en: 'Meta AAA & TikTok Ads', vi: 'Meta AAA & TikTok Ads' },
  'mmp-skan': { en: 'MMP, Firebase & SKAN 4.0', vi: 'MMP, Firebase & SKAN 4.0' },
  'creative-aso': { en: 'Creative Testing & ASO', vi: 'Creative & ASO Store' },
  'monetization-pnl': { en: 'Mediation, SDK & P&L', vi: 'Mediation, SDK & P&L' },
};

export const UA_KB_ARTICLES: UaKbArticle[] = [
  {
    slug: 'google-ads-app-campaign-0-spend-after-24h',
    category: 'google-ads',
    level: 'fresher',
    votes: 184,
    viewsLabel: '14.2k',
    updatedAt: '2026-11-28',
    tags: ['google-ads', 'ac-1.0', 'zero-impressions', 'tcpi-bid', 'troubleshooting'],
    relatedLessonId: '3.1',
    relatedTab: 'gads-sim',
    en: {
      title: 'Why does my Google App Campaign have 0 impressions and $0 spend after 24 hours?',
      summary: 'Diagnose auction-floor tCPI blocks, low daily budget ratios, silent asset disapprovals, and Firebase link issues in Google App Campaigns.',
      questionDetail: 'I launched a Google App Campaign (tCPI) targeting US and Tier 2 countries with a $50/day budget. Status shows "Eligible" in green, but after 24 hours Impressions = 0 and Spend = $0. What is blocking delivery?',
      rootCauseTitle: '4 Most Common Root Causes',
      rootCausePoints: [
        'Target CPI (tCPI) bid is 30–60% below the auction clearing floor for the chosen GEO (e.g., bidding $0.30 in the US when market CPI is $1.50+).',
        'Daily budget violates Google ML minimum threshold (< 50x tCPI for Install campaigns or < 10x tCPA for event campaigns).',
        'Text headlines, 9:16 videos, or Play Store assets hit Limited Policy / Under Review status or target an unlinked app package.',
        'Conversion tracking action selected in the campaign has never fired a postback yet (especially on AC 2.0 / tROAS).',
      ],
      acceptedAnswerIntro: 'Do not immediately recreate the campaign and reset learning. Follow this 4-step diagnostic sequence from highest probability to lowest:',
      steps: [
        {
          title: 'Raise tCPI by +25% to +35% temporarily to break the auction floor',
          detail: 'If your bid is far below clearing price, Google never enters auctions. Push tCPI up temporarily to unlock the first 1,000–3,000 impressions, then step it back down by 10% every 48h once IPM stabilizes.',
          formulaOrCode: 'Minimum Daily Budget (AC 1.0) >= 50 x tCPI\nMinimum Daily Budget (AC 2.0) >= 10 x tCPA',
        },
        {
          title: 'Audit Policy Manager & Asset Groups for silent disapprovals',
          detail: 'Open Asset Groups -> View Asset Details -> Status. Often 1 video containing a third-party brand logo or exaggerated battery/security claim stalls the entire ad group delivery.',
        },
        {
          title: 'Separate Tier 1 and Tier 3 GEOs into distinct campaigns',
          detail: 'Mixing US ($2.00 CPI) with India/Brazil ($0.10 CPI) in one tCPI campaign forces the algorithm either to spend 100% in Tier 3 or fail US auctions.',
        },
        {
          title: 'Verify Google Play & Firebase Link Status',
          detail: 'Check Tools -> Linked Accounts -> Firebase / Google Play. Ensure the exact `first_open` or MMP install conversion is imported and marked as Primary.',
        },
      ],
      avoidMistakes: [
        'Editing tCPI more than twice in the same 24-hour window.',
        'Uploading only horizontal 16:9 videos without 9:16 vertical Shorts/Reels inventory or square 1:1 assets.',
      ],
    },
    vi: {
      title: 'Tại sao chiến dịch Google App Campaign bật xanh nhưng sau 24h vẫn 0 lượt hiển thị và $0 chi tiêu?',
      summary: 'Chẩn đoán 4 nguyên nhân phổ biến khiến Google AC bị tắc phân phối: tụt sàn giá thầu tCPI, sai tỷ lệ ngân sách 50x, lỗi duyệt ngầm Creative và chưa đồng bộ sự kiện chuyển đổi.',
      questionDetail: 'Mình vừa lên chiến dịch Google App Campaigns (tCPI) cho app Android với ngân sách $50/ngày. Trạng thái hiển thị "Đủ điều kiện" (Eligible) màu xanh nhưng chờ qua 24 tiếng vẫn Impressions = 0, Cost = $0. Cách xử lý chuẩn Studio là gì?',
      rootCauseTitle: '4 Nguyên Nhân Gây Tắc Phân Phối Phổ Biến Nhất',
      rootCausePoints: [
        'Đặt giá thầu tCPI quá thấp so với sàn đấu giá thực tế của quốc gia đó (VD: chạy US nhưng đặt tCPI $0.30 trong khi thị trường đang ở mức $1.50+).',
        'Ngân sách ngày (Daily Budget) không đạt ngưỡng tối thiểu của máy học (< 50x tCPI đối với AC 1.0 hoặc < 10x tCPA đối với AC 2.0).',
        'Một số Headline, Video 9:16 hoặc nội dung Store dính cảnh báo "Approved Limited" hoặc đang chờ duyệt ngầm.',
        'Mục tiêu sự kiện (AC 2.0 / tROAS) chưa từng bắn tín hiệu thành công qua Firebase hoặc MMP Adjust/AppsFlyer.',
      ],
      acceptedAnswerIntro: 'Đừng vội xóa campaign làm lại khiến tài khoản mất lịch sử. Hãy kiểm tra lần lượt đúng 4 bước dưới đây:',
      steps: [
        {
          title: 'Tăng tạm tCPI lên +25% đến +35% để mở khóa phiên đấu giá đầu tiên',
          detail: 'Khi giá thầu dưới sàn, máy học sẽ đứng ngoài cuộc chơi. Hãy nâng tCPI đủ sức cạnh tranh trong 24h đầu để lấy 1,000–3,000 impressions đầu, sau khi có IPM ổn định mới hạ dần 10% mỗi 48h.',
          formulaOrCode: 'Daily Budget tối thiểu (AC 1.0) >= 50 x tCPI\nDaily Budget tối thiểu (AC 2.0) >= 10 x tCPA',
        },
        {
          title: 'Soát lại cột Status trong Asset Group xem có asset bị hạn chế không',
          detail: 'Vào Asset Group -> View Details. Các từ khóa nhạy cảm, hình ảnh mô phỏng giao diện hệ thống quá đà hoặc logo bên thứ ba thường khiến nhóm quảng cáo bị bóp hiển thị.',
        },
        {
          title: 'Tách riêng Tier 1 và Tier 3 thành chiến dịch độc lập',
          detail: 'Gộp chung Mỹ và Ấn Độ/Brazil trong cùng 1 tCPI sẽ làm thuật toán rối loạn định giá.',
        },
        {
          title: 'Kiểm tra đồng bộ sự kiện từ Google Play / Firebase / MMP',
          detail: 'Đảm bảo tài khoản Google Ads đã link đúng Project Firebase hoặc Adjust Link Token và sự kiện mục tiêu đã ở trạng thái Primary.',
        },
      ],
      avoidMistakes: [
        'Chỉnh sửa giá thầu tCPI liên tục nhiều lần trong cùng 1 ngày.',
        'Thiếu video dọc 9:16 và ảnh vuông 1:1 khiến hệ thống mất phần lớn kho hiển thị trên YouTube Shorts và AdMob.',
      ],
    },
  },
  {
    slug: 'high-ctr-high-cpi-diagnosis-formula',
    category: 'creative-aso',
    level: 'fresher',
    votes: 162,
    viewsLabel: '11.8k',
    updatedAt: '2026-11-25',
    tags: ['ipm', 'ctr', 'cvr', 'store-listing', 'cpi-formula'],
    relatedLessonId: '0.3',
    relatedTab: 'ua-academy',
    en: {
      title: 'High CTR (4.8%) but CPI is still expensive ($1.40+) — is the problem Creative or Store Listing?',
      summary: 'Break CPI down mathematically into CPM, CTR, and Store CVR to isolate misleading ads vs weak Play Store / App Store conversion.',
      questionDetail: 'My video ad gets a 4.8% CTR (well above the 2% benchmark), and CPM is stable at $7.00, yet CPI is $1.40+. Most people assume high CTR means a winning ad, so why is CPI unprofitable?',
      rootCauseTitle: 'Why High CTR Can Still Produce Bad CPI',
      rootCausePoints: [
        'In mobile UA, CPI depends on IPM (Installs Per Mille), not CTR alone: CPI = CPM / (CTR * CVR * 1000).',
        'With CPM = $7.00 and CPI = $1.40, your IPM is only 5.0. Given CTR = 4.8% (0.048), your Store CVR works out to 5.0 / (0.048 * 1000) = 10.4% — far below the 25–35% benchmark.',
        'Typical causes: clickbait hook promising features not visible on screenshots, heavy app APK (>150MB), low star rating (<4.0), or broken visual consistency.',
      ],
      acceptedAnswerIntro: 'Use the exact funnel decomposition before turning off the creative:',
      steps: [
        {
          title: 'Compute Store CVR separately from Ad CTR',
          detail: 'A 4.8% CTR proves the 3-second hook stops scrolling. A 10.4% Store CVR proves users abandon at Google Play / App Store.',
          formulaOrCode: 'IPM = CPM / CPI = 7.00 / 1.40 = 5.0\nStore CVR = IPM / (CTR * 1000) = 5.0 / 48 = 10.4%',
        },
        {
          title: 'Fix Ad-to-Store Visual & Promise Alignment',
          detail: 'Match the hero screenshot caption and app UI visual directly to the main promise shown in the winning video ad. Even a +15% Store CVR lift halves CPI from $1.40 to ~$0.70 without changing media bids.',
        },
        {
          title: 'Audit Click Quality & Placements',
          detail: 'Check Placement breakdown: accidental clicks on tiny gaming banners can inflate CTR while dropping Store CVR below 8%. Exclude noisy mobile web/kids banner placements if testing on Meta/Display.',
        },
      ],
      avoidMistakes: [
        'Killing a high-CTR video without checking Store Listing CVR first.',
        'Optimizing the icon/screenshots while running mismatched clickbait ad copy.',
      ],
    },
    vi: {
      title: 'CTR rất cao (4.8%) nhưng giá CPI vẫn đắt ($1.40+) — lỗi nằm ở Creative hay trang Store?',
      summary: 'Tách công thức CPI = CPM / (CTR × CVR × 1000) để chứng minh chính xác lỗi đứt gãy nằm ở tỷ lệ chuyển đổi Google Play / App Store hay chất lượng click.',
      questionDetail: 'Quảng cáo của mình đạt CTR tận 4.8% (cao hơn hẳn chuẩn 2%), CPM giữ ổn định $7.00 nhưng CPI vẫn bị đắt tới $1.40. Video rõ ràng thu hút click, vậy tại sao vẫn lỗ?',
      rootCauseTitle: 'Giải Mã Phễu Bằng Toán Học UA',
      rootCausePoints: [
        'Giá CPI phụ thuộc vào IPM (số lượt cài trên 1,000 hiển thị), không chỉ riêng CTR: CPI = CPM / IPM.',
        'Với CPM = $7.00 và CPI = $1.40 → IPM thực tế chỉ đạt 5.0. Từ CTR = 4.8% (0.048), suy ra Store CVR = 5.0 / (0.048 × 1000) = 10.4% (rất thấp so với chuẩn 25%–35%).',
        'Người dùng bấm quảng cáo nhưng vào đến Store lại thoát ra vì: nội dung Store lệch kỳ vọng so với video (clickbait), dung lượng app quá nặng, điểm sao dưới 4.0 hoặc Screenshot thiếu trực quan.',
      ],
      acceptedAnswerIntro: 'Đừng vội tắt video có CTR cao — hãy xử lý ngay 3 điểm tắc tại trang Store và vị trí hiển thị:',
      steps: [
        {
          title: 'Tính tách rời CTR quảng cáo và CVR Store trước khi kết luận',
          detail: 'Xác định rõ khâu đứt gãy nằm ở trang cửa hàng hay click rác.',
          formulaOrCode: 'IPM = CPM / CPI = 7.00 / 1.40 = 5.0\nStore CVR = IPM / (CTR_decimal * 1000) = 5.0 / (0.048 * 1000) = 10.4%',
        },
        {
          title: 'Đồng bộ hóa thông điệp Video và 3 Screenshot đầu tiên trên Store',
          detail: 'Đưa đúng tính năng / giao diện gây ấn tượng trong 3 giây đầu video lên Screenshot 1 & 2 kèm headline cỡ lớn. Chỉ cần kéo Store CVR từ 10.4% lên 25%, CPI tự động giảm hơn một nửa dù CPM không đổi.',
        },
        {
          title: 'Kiểm tra chất lượng Placement tránh click nhầm (Accidental Clicks)',
          detail: 'Nếu chạy GDN/AdMob Banner trong game trẻ em, CTR thường bị đẩy ảo nhưng user bấm nút "X" tắt trang Store ngay lập tức.',
        },
      ],
      avoidMistakes: [
        'Vứt bỏ góc tiếp cận (Angle) có CTR 4.8% thay vì sửa trang Store Listing.',
        'Để video quảng cáo hứa một tính năng mà Screenshot Store lại giới thiệu tính năng khác.',
      ],
    },
  },
  {
    slug: 'google-ac-cpi-spike-morning-budget-drain',
    category: 'google-ads',
    level: 'fresher',
    votes: 139,
    viewsLabel: '9.4k',
    updatedAt: '2026-11-20',
    tags: ['google-ads', 'budget-drain', 'learning-reset', 'pacing', 'cpi-spike'],
    relatedLessonId: '4.1',
    relatedTab: 'gads-sim',
    en: {
      title: 'Campaign burns 80% of daily budget before 9 AM with a 3x CPI spike — should I pause it immediately?',
      summary: 'How dynamic machine learning pacing reacts after bid/budget resets and the safe 10-15% stabilization protocol.',
      questionDetail: 'It is 8:30 AM and my Google App Campaign already spent $80 of its $100 budget while CPI jumped from $0.40 to $1.45. Should I hit Pause right now or wait?',
      rootCauseTitle: 'Why Intraday Budget Drain & CPI Spikes Happen',
      rootCausePoints: [
        'After adding new assets, raising budget >30%, or editing conversion goals, ML resets exploration and bids aggressively during high-CPM morning inventory.',
        'Hourly delayed install attribution makes CPI look artificially higher before postbacks reconcile later in the afternoon.',
        'Wait vs Act: Pausing mid-day often hurts ML pacing even worse on subsequent days.',
      ],
      acceptedAnswerIntro: 'Follow the Studio Triage SOP instead of panicking with a Pause toggle:',
      steps: [
        {
          title: 'Do NOT pause immediately unless ROAS/spend is catastrophically broken over 48h',
          detail: 'Frequent On/Off toggling traps the campaign in endless exploration spikes.',
        },
        {
          title: 'Apply a measured -10% to -15% tCPI reduction',
          detail: 'Leave daily budget flat for 24h while lowering tCPI by 10–15% so ML throttles high-CPM impressions automatically under dynamic 24-hour pacing.',
        },
        {
          title: 'Audit Change History for yesterday afternoon edits',
          detail: 'Check if any teammate swapped 5 videos at once or doubled budget outside the 00:00 pacing window.',
        },
      ],
      avoidMistakes: [
        'Slashing tCPI by -50% all at once (causes immediate zero-spend stall).',
        'Judging early-morning CPI without waiting 12–24 hours for delayed click-to-install attribution.',
      ],
    },
    vi: {
      title: 'Chiến dịch ngốn 80% ngân sách ngay 8h sáng và CPI vọt x3 — có nên tắt ngay lập tức không?',
      summary: 'Cách xử lý tình huống máy học đốt tiền đầu ngày không làm hỏng thuật toán bằng quy trình hạ nhịp 10-15% thay vì bật/tắt liên tục.',
      questionDetail: 'Mới 8h30 sáng mà Google App Campaign đã tiêu $80/$100 ngân sách ngày, CPI nhảy từ $0.40 lên $1.45. Mình có nên bấm Tạm dừng (Pause) ngay lập tức để cắt lỗ không?',
      rootCauseTitle: 'Nguyên Nhân Khiến Máy Học Đốt Ngân Sách Sáng Sớm',
      rootCausePoints: [
        'Chiến dịch vừa reset pha học (do hôm qua sửa lớn >30% ngân sách, thay hàng loạt video hoặc đổi mục tiêu sự kiện) khiến AI đấu giá hung hãn để thu thập dữ liệu sớm.',
        'Độ trễ ghi nhận Install (Click-to-Install delay) khiến số tiền hiển thị trước còn lượt cài đặt đổ về muộn vào buổi chiều.',
      ],
      acceptedAnswerIntro: 'Thay vì bấm Pause gây sốc thuật toán, hãy thực hiện quy trình hạ nhiệt 3 bước:',
      steps: [
        {
          title: 'Không bấm Tạm dừng vội vàng trong phiên 2–4 giờ đầu tiên',
          detail: 'Việc bật/tắt liên tục khiến thuật toán không bao giờ đi vào quỹ đạo phân phối ổn định.',
        },
        {
          title: 'Hạ tCPI nhẹ từ 10% đến 15% và giữ nguyên Daily Budget',
          detail: 'Google Ads sử dụng phân phối động 24h (Dynamic Pacing — không còn chế độ Standard/Accelerated cũ). Hạ nhẹ tCPI sẽ tự động hãm tốc độ cắn tiền ở những khung CPM quá đắt.',
        },
        {
          title: 'Kiểm tra Change History 24h trước',
          detail: 'Rà lại xem hôm qua có tăng ngân sách vượt +30% hoặc thay asset quá đột ngột ngoài khung 00:00 hay không.',
        },
      ],
      avoidMistakes: [
        'Giảm sốc tCPI xuống -50% khiến chiến dịch chết đứng 0 impression ngày hôm sau.',
        'Đọc CPI lúc 9h sáng khi dữ liệu postback buổi sáng chưa đồng bộ xong.',
      ],
    },
  },
  {
    slug: 'mmp-vs-ad-network-install-discrepancy',
    category: 'mmp-skan',
    level: 'fresher',
    votes: 215,
    viewsLabel: '18.7k',
    updatedAt: '2026-12-01',
    tags: ['mmp', 'adjust', 'appsflyer', 'discrepancy', 'last-touch'],
    relatedLessonId: '1.1',
    relatedTab: 'mmp-sim',
    en: {
      title: 'Why does Adjust / AppsFlyer report 30% fewer installs than Google Ads or Meta Ads Manager?',
      summary: 'Understand Self-Reporting Network (SRN) double counting, View-Through Attribution windows, timezone offsets, and unconfirmed First Opens.',
      questionDetail: 'Google Ads says my campaign drove 1,200 installs yesterday, Meta claims 600, but Adjust MMP only credits 850 to Google and 420 to Meta. Which dashboard is telling the truth?',
      rootCauseTitle: '5 Technical Reasons Why Network & MMP Numbers Diverge',
      rootCausePoints: [
        'Last-Touch Deduplication: Both Meta and Google are Self-Reporting Networks (SRNs). If one user sees a Meta ad then clicks a Google ad before installing, both ad platforms claim 1 install internally, while the MMP awards ONLY 1 install to Google.',
        'Install vs First Open: Google Play counts an "install" as downloading the APK; Adjust/AppsFlyer only triggers an Install when the user actually opens the app (`First Open`) and fires the MMP SDK.',
        'Attribution Window & VTA Mismatch: Meta defaults to 1-day View-Through + 7-day Click, whereas your MMP might enforce stricter 24h View-Through or Click-only rules.',
        'Timezone Mismatch (Ad Account UTC+7 vs MMP UTC+0) & SKAN privacy delays on iOS.',
      ],
      acceptedAnswerIntro: 'For financial P&L and cross-channel budget allocation, ALWAYS treat the MMP as your single source of truth:',
      steps: [
        {
          title: 'Align Attribution Windows & Timezones between MMP and Ad Networks',
          detail: 'Ensure both Adjust/AppsFlyer and Meta/TikTok use the exact same Click-Through (e.g., 7d) and View-Through (e.g., 24h) windows plus matching reporting timezones.',
        },
        {
          title: 'Measure the Install-to-Open Ratio on Google Play',
          detail: 'On low-end Android devices, 8%–15% of Store downloads never open the app. Using MMP `First Open` prevents paying for non-active installs.',
        },
        {
          title: 'Audit Postback Mapping & SDK Initialization Order',
          detail: 'Confirm the MMP SDK initializes in `Application.onCreate()` on the very first millisecond of launch, before splash animations delay network calls.',
        },
      ],
      avoidMistakes: [
        'Summing raw Google + Meta + TikTok dashboard installs in Finance P&L sheets (causes 20–40% double counting).',
        'Blaming SDK bugs before checking View-Through Attribution differences.',
      ],
    },
    vi: {
      title: 'Tại sao Adjust / AppsFlyer báo ít hơn 30% lượt cài đặt so với Google Ads và Meta Ads Manager?',
      summary: 'Giải thích cơ chế Self-Reporting Network (SRN), luật Last-Touch loại trừ trùng lặp, độ lệch tải Store vs First Open và múi giờ.',
      questionDetail: 'Google Ads báo hôm qua mang về 1,200 installs, Meta báo 600 installs, nhưng mở Adjust MMP lên chỉ thấy ghi nhận Google 850 và Meta 420. Vậy số bên nào mới đúng?',
      rootCauseTitle: '5 Lý Do Kỹ Thuật Khiến Số MMP Thấp Hơn Ad Network',
      rootCausePoints: [
        'Chống trùng lặp (Last-Touch Deduplication): Khi 1 người xem quảng cáo Meta rồi bấm tiếp quảng cáo Google để tải, cả Meta và Google đều tự nhận công (Self-Reporting). Chỉ có MMP đứng giữa mới loại trùng và chấm công cho đúng 1 nguồn chạm cuối.',
        'Store Download vs First Open: Google Play tính Install ngay khi tải xong file, trong khi MMP chỉ ghi nhận Install khi người dùng thực sự MỞ APP lần đầu để SDK gửi tín hiệu.',
        'Lệch cửa sổ phân bổ (Attribution Window): VD Meta mặc định tính cả View-Through 1 ngày, trong khi Adjust của công ty có thể đang giới hạn chặt hơn.',
        'Lệch múi giờ (UTC+0 vs UTC+7) và độ trễ SKAN 24–72h trên iOS.',
      ],
      acceptedAnswerIntro: 'Trong báo cáo tài chính P&L và phân bổ ngân sách đa kênh, luôn lấy số liệu của MMP làm chuẩn độc lập:',
      steps: [
        {
          title: 'Đồng bộ Attribution Window & Timezone giữa MMP và Ad Network',
          detail: 'Cài đặt cùng cửa sổ Click-through (VD: 7 ngày) và View-through (VD: 24 giờ) và chuẩn hóa cùng múi giờ báo cáo.',
        },
        {
          title: 'Kiểm tra tỷ lệ Install-to-Open (Khoảng 85–92%)',
          detail: 'Nếu tỷ lệ mở app tụt xuống < 75%, cần xem lại tốc độ tải SDK MMP ngay từ `Application.onCreate()` lúc mở màn hình splash.',
        },
        {
          title: 'Không bao giờ cộng gộp số Install thô từ các Ad Network vào P&L',
          detail: 'Dùng số liệu MMP Cohort D0/D7 để quyết định tăng hay giảm tiền từng kênh.',
        },
      ],
      avoidMistakes: [
        'Cộng ngang lượt cài của Google + Meta + TikTok gây thổi phồng doanh số giả 20–40%.',
        'Kết luận SDK lỗi ngay mà chưa kiểm tra múi giờ và View-Through Window.',
      ],
    },
  },
  {
    slug: 'ios-skan-4-conversion-value-null-fix',
    category: 'mmp-skan',
    level: 'junior',
    votes: 173,
    viewsLabel: '10.9k',
    updatedAt: '2026-11-30',
    tags: ['skan-4', 'ios', 'conversion-value', 'null', 'crowd-anonymity'],
    relatedLessonId: '6.1',
    relatedTab: 'mmp-sim',
    en: {
      title: 'Why are iOS SKAN 4.0 Conversion Values showing "Null" or missing Coarse Values in MMP?',
      summary: 'How Apple Crowd Anonymity Privacy Thresholds work and how campaign consolidation restores Fine (0–63) postbacks.',
      questionDetail: 'We launched iOS UA campaigns on Meta and TikTok with an Adjust SKAN 4.0 schema configured, but 70% of postbacks arrive with `conversion_value: null`. How do we fix this?',
      rootCauseTitle: 'Apple Crowd Anonymity Threshold Not Met',
      rootCausePoints: [
        'Apple protects user anonymity by withholding Fine (0–63) or even Coarse Conversion Values unless each `source_identifier` reaches a minimum daily install volume.',
        'Fragmenting a $150/day iOS budget across 6 ad sets means each ad set averages only 5–10 installs/day—well below Crowd Anonymity Tier 2/3.',
        'Missing `updatePostbackConversionValue` SDK updates within the 0–48h Postback 1 window also leave values unset.',
      ],
      acceptedAnswerIntro: 'Consolidate traffic and audit SKAN timer alignment:',
      steps: [
        {
          title: 'Consolidate iOS campaigns and Ad Sets (< 2 campaigns per product/region)',
          detail: 'Target 50–100+ installs per campaign per day so `source_identifier` consistently clears Crowd Anonymity thresholds.',
        },
        {
          title: 'Configure both Fine (Postback 1) and Coarse (Low/Med/High) in your MMP',
          detail: 'Even when volume temporarily drops to Tier 1/2, proper Coarse mapping preserves directional D0–D2, D3–D7, and D8–D35 quality signals.',
        },
        {
          title: 'Wait 48–72 hours before evaluating iOS cohorts',
          detail: 'Apple adds randomized postback timers on top of the 48-hour Window 1. Day-0 SKAN dashboards are structurally incomplete.',
        },
      ],
      avoidMistakes: [
        'Running 10+ granular iOS ad sets on small test budgets.',
        'Optimizing iOS campaigns on same-day metrics without accounting for SKAN timer lag.',
      ],
    },
    vi: {
      title: 'Tại sao báo cáo iOS SKAN 4.0 bị hiển thị Conversion Value = Null hàng loạt trên MMP?',
      summary: 'Cơ chế Privacy Threshold (Crowd Anonymity) của Apple và cách gộp chiến dịch + cấu hình Coarse/Fine Value chuẩn SKAN 4.0.',
      questionDetail: 'Team mình mới chạy UA cho bản iOS trên Meta & TikTok, đã cài đặt bảng map 64 giá trị SKAN 4.0 trên Adjust nhưng 70% postback trả về đều bị `Null`. Khắc phục thế nào?',
      rootCauseTitle: 'Nguyên Nhân: Chưa Vượt Ngưỡng Ẩn Danh Crowd Anonymity',
      rootCausePoints: [
        'Apple sẽ chủ động xóa hoặc hạ độ chi tiết của Conversion Value về `Null` nếu số lượt cài mỗi ngày trên một Source ID quá ít, tránh việc nhà quảng cáo suy đoán ngược ra danh tính từng người.',
        'Chia nhỏ ngân sách $150/ngày ra 5–6 Ad Set khiến mỗi nhóm chỉ có 5–10 installs/ngày → 100% rơi vào vùng bị cắt tín hiệu.',
        'App gọi cập nhật SKAN SDK muộn sau khi người dùng đã tắt app trước khi kết thúc cửa sổ 48h.',
      ],
      acceptedAnswerIntro: 'Áp dụng 3 chuẩn mực cấu trúc iOS SKAN 4.0 tại Studio:',
      steps: [
        {
          title: 'Gộp cấu trúc chiến dịch iOS (Consolidation)',
          detail: 'Dồn ngân sách vào 1–2 chiến dịch chính (ví dụ Meta AAA / TikTok Smart Performance) đảm bảo đạt tối thiểu 50–100 installs/ngày/campaign để mở khóa Fine Value (0–63).',
        },
        {
          title: 'Thiết lập đầy đủ cả Coarse Value (Low / Medium / High) cho 3 cửa sổ',
          detail: 'Giúp giữ lại tín hiệu doanh thu/retention ở Postback 2 (ngày 3–7) và Postback 3 (ngày 8–35) ngay cả khi lượng cài vừa phải.',
        },
        {
          title: 'Luôn đánh giá dữ liệu SKAN sau tối thiểu 48–72 giờ',
          detail: 'Apple thêm bộ đếm trễ ngẫu nhiên (random timer) nên số trong ngày gần như luôn bị thiếu.',
        },
      ],
      avoidMistakes: [
        'Tách quá nhiều Ad Set nhỏ trên iOS như thói quen chạy Android.',
        'Tắt chiến dịch iOS chỉ sau 12–24h vì thấy số ROAS trên Ads Manager chưa về.',
      ],
    },
  },
  {
    slug: 'scale-daily-budget-without-breaking-roas',
    category: 'google-ads',
    level: 'junior',
    votes: 198,
    viewsLabel: '16.5k',
    updatedAt: '2026-12-02',
    tags: ['scaling', 'roas', '00:00-rule', 'horizontal-scale', 'learning-phase'],
    relatedLessonId: '4.3',
    relatedTab: 'gads-sim',
    en: {
      title: 'How to scale a winning app campaign from $100/day to $1,000/day without crashing ROAS?',
      summary: 'Vertical +20-30% pacing rule at 00:00, horizontal creative-angle scaling, and lookalike GEO expansion.',
      questionDetail: 'My campaign is hitting 130% D7 ROAS at $100/day. Last time I raised budget straight to $500/day, CPI doubled and ROAS dropped below 75%. What is the exact scaling formula?',
      rootCauseTitle: 'Why Sudden Budget Jumps Break Machine Learning',
      rootCausePoints: [
        'Raising daily budget >50% in one shot forces Google/Meta ML out of its calibrated bid-efficiency pocket into lower-intent auctions.',
        'Vertical budget increases on a single ad/angle also accelerate Creative Fatigue against the core audience.',
      ],
      acceptedAnswerIntro: 'Combine controlled Vertical Scaling with Horizontal & GEO Scaling:',
      steps: [
        {
          title: 'Vertical Rule: +20% to +30% max every 48 hours at 00:00 Account Time',
          detail: 'Only increase right when cohort D1/D7 ROAS stays above break-even over 2 consecutive stable days, timed at midnight so pacing spans a full 24h cycle.',
          formulaOrCode: 'Day 1: $100 -> Day 3: $125 -> Day 5: $160 -> Day 7: $205 -> Day 15: $500+',
        },
        {
          title: 'Horizontal Scaling: Launch parallel Asset Groups / Campaigns with distinct Creative Angles',
          detail: 'Duplicate winning structures with fresh pain-point angles or new high-IPM hooks rather than forcing all $1,000/day through 2 aging videos.',
        },
        {
          title: 'Lookalike GEO Expansion',
          detail: 'Once Tier-1 flagship geos hit marginal diminishing returns (Marginal CPA rises >15%), expand into adjacent high-eCPM countries (CA, UK, AU, DE, JP).',
        },
      ],
      avoidMistakes: [
        'Doubling or tripling daily budget in a single morning click.',
        'Scaling budget without feeding 3–5 fresh creative variations per week.',
      ],
    },
    vi: {
      title: 'Cách scale chiến dịch thắng từ $100/ngày lên $1,000/ngày mà không làm vỡ ROAS?',
      summary: 'Quy tắc tăng dọc +20-30% lúc 00:00 kết hợp Scale ngang (tách Angle creative mới) và mở rộng Lookalike GEO.',
      questionDetail: 'Chiến dịch đang chạy $100/ngày đạt D7 ROAS 130% rất ổn. Lần trước mình tăng thẳng lên $500/ngày thì CPI lập tức tăng gấp đôi và ROAS tụt còn 75%. Quy trình scale an toàn chuẩn Studio là gì?',
      rootCauseTitle: 'Vì Sao Bơm Tiền Đột Ngột Làm Vỡ Máy Học',
      rootCausePoints: [
        'Tăng ngân sách >50% một lúc buộc thuật toán thoát khỏi tệp user tối ưu hiện tại để mua vơ vét các phiên hiển thị đắt đỏ hơn.',
        'Dồn 100% tiền tăng thêm vào vài video cũ khiến Creative Fatigue ập đến nhanh gấp 3 lần.',
      ],
      acceptedAnswerIntro: 'Phối hợp đồng thời Scale Dọc (có kiểm soát), Scale Ngang và Mở Rộng Quốc Gia:',
      steps: [
        {
          title: 'Scale Dọc: Tăng tối đa +20% đến +30% mỗi 48 giờ vào lúc 00:00',
          detail: 'Chỉnh ở mốc 00:00 giờ tài khoản giúp thuật toán phân bổ đều suốt 24h ngày mới mà không bị sốc chi tiêu cuối ngày.',
          formulaOrCode: 'Ngày 1: $100 -> Ngày 3: $125 -> Ngày 5: $160 -> Ngày 7: $205 -> Sau 2 tuần: $500+',
        },
        {
          title: 'Scale Ngang: Nhân chiến dịch/nhóm mới theo các góc Creative (Angles) độc lập',
          detail: 'Thay vì ép 1 camp gánh $1,000, hãy mở thêm nhánh test các góc nỗi đau (Angle B, Angle C) song song.',
        },
        {
          title: 'Mở rộng Quốc gia tương đồng (Lookalike GEOs)',
          detail: 'Khi Mỹ có dấu hiệu kịch trần CPI biên, nhân sang Anh, Canada, Úc, Đức, Pháp.',
        },
      ],
      avoidMistakes: [
        'Tăng vọt ngân sách +100% đến +300% chỉ sau 1 đêm thấy ROAS đẹp.',
        'Scale tiền nhưng bỏ quên khâu nạp video mới hàng tuần.',
      ],
    },
  },
  {
    slug: 'google-ac-troas-minimum-conversions',
    category: 'google-ads',
    level: 'junior',
    votes: 147,
    viewsLabel: '8.9k',
    updatedAt: '2026-11-24',
    tags: ['google-ads', 'troas', 'ac-2.0', 'admob', 'learning-phase'],
    relatedLessonId: '3.1',
    relatedTab: 'gads-sim',
    en: {
      title: 'When should I switch Google App Campaigns from Install (tCPI) to In-App Actions (tCPA) or tROAS?',
      summary: 'Exact conversion volume prerequisites (30–50 daily value events), Firebase/AdMob signal readiness, and smooth transition path.',
      questionDetail: 'Everyone says Google AC tROAS prints higher quality users, but when I switched a brand-new app to tROAS on Day 1, it spent $0 for 4 days. When is the right time?',
      rootCauseTitle: 'Why tROAS Fails on Brand-New Campaigns',
      rootCausePoints: [
        'Value bidding (tROAS) needs dense historical conversion values to predict which users watch 10+ ads or subscribe.',
        'Launching tROAS with 0 prior account conversions leaves the ML model blind.',
      ],
      acceptedAnswerIntro: 'Progress through the standard Studio 3-tier Google AC ramp:',
      steps: [
        {
          title: 'Phase 1 — tCPI (AC 1.0): Seed account history (Days 1–7)',
          detail: 'Run Install volume first until your app accumulates 100+ total installs and stable Store CVR >= 20% while validating Firebase `ad_impression` / `in_app_purchase` revenue values.',
        },
        {
          title: 'Phase 2 — tCPA (AC 2.0): Optimize high-frequency proxy events',
          detail: 'Switch to an in-app event that occurs at least 30–50 times per day per campaign (e.g., `tutorial_complete`, `trial_started`, or `ad_watch_3`).',
        },
        {
          title: 'Phase 3 — tROAS (AC 3.0): Bid directly for revenue return',
          detail: 'Once Firebase sends >= 30–50 revenue conversions/day and Daily Budget >= 10x target CPA/value anchor, launch tROAS (typically starting around 80–100% D7 tROAS rather than an unrealistic 250%).',
        },
      ],
      avoidMistakes: [
        'Setting an aggressive 300% D0 tROAS target on day 1 before the model has data.',
        'Optimizing for ultra-rare monthly events (< 5 events/day).',
      ],
    },
    vi: {
      title: 'Khi nào nên chuyển Google App Campaign từ chạy Install (tCPI) sang tCPA hoặc tROAS?',
      summary: 'Điều kiện tối thiểu 30–50 sự kiện giá trị/ngày, lộ trình chuyển đổi AC 1.0 → AC 2.0 → tROAS cho app IAA và IAP.',
      questionDetail: 'Nghe nói chạy tROAS user chất lượng cao hơn hẳn, nhưng khi mình bật tROAS cho app mới ngay ngày đầu thì camp đứng im $0 không cắn tiền. Vậy khi nào mới chuyển sang tROAS được?',
      rootCauseTitle: 'Vì Sao Bật tROAS Quá Sớm Bị Đứng Camp',
      rootCausePoints: [
        'Thuật toán tROAS cần mật độ dữ liệu doanh thu dày đặc hàng ngày để dự đoán xác suất người dùng nạp tiền hoặc xem nhiều quảng cáo AdMob.',
        'Tài khoản trắng chưa có lịch sử sự kiện doanh thu sẽ không đủ tự tin để tham gia đấu giá.',
      ],
      acceptedAnswerIntro: 'Thực hiện đúng lộ trình 3 nấc chuẩn Studio để mở khóa tROAS mượt mà:',
      steps: [
        {
          title: 'Nấc 1 — Google AC 1.0 (tCPI): Nuôi tín hiệu đầu vào (Tuần 1)',
          detail: 'Chạy tCPI lấy ít nhất 100+ installs, kiểm tra Store CVR > 20% và xác nhận sự kiện doanh thu (`ad_impression` / `in_app_purchase`) đã đổ về Firebase đúng currency USD.',
        },
        {
          title: 'Nấc 2 — Google AC 2.0 (tCPA): Tối ưu sự kiện trung gian đủ dày',
          detail: 'Chọn sự kiện phễu sâu xảy ra tối thiểu 30–50 lần/ngày/chiến dịch (VD: hoàn thành tác vụ chính, xem 3 ads, hoặc bắt đầu dùng thử).',
        },
        {
          title: 'Nấc 3 — Google AC 3.0 (tROAS AdMob/IAP): Đặt ngưỡng tROAS thực tế',
          detail: 'Khi dữ liệu giá trị ổn định (≥ 30–50 events có value/ngày), nhân bản sang chiến dịch tROAS mới với mức khởi điểm hợp lý (VD: D7 tROAS 80%–100%) rồi nâng dần.',
        },
      ],
      avoidMistakes: [
        'Đặt mục tiêu tROAS D0 250% ngay từ tuần đầu làm thuật toán không tìm được phiên đấu giá.',
        'Chọn sự kiện quá hiếm (< 5 lần/ngày) để chạy tối ưu.',
      ],
    },
  },
  {
    slug: 'meta-aaa-creative-fatigue-recovery',
    category: 'meta-tiktok',
    level: 'junior',
    votes: 156,
    viewsLabel: '12.1k',
    updatedAt: '2026-11-26',
    tags: ['meta-ads', 'advantage-plus', 'creative-fatigue', 'hook-iteration', 'frequency'],
    relatedLessonId: '6.2',
    relatedTab: 'meta-sim',
    en: {
      title: 'Meta Advantage+ App Campaign CTR dropped 40% in week 3 — how do I beat Creative Fatigue fast?',
      summary: 'Spot Frequency > 3.0 early fatigue and deploy 3x2x2 Modular Hook Iteration without burning production budget.',
      questionDetail: 'Our winning video in Meta Advantage+ App Campaigns dropped from 3.1% CTR to 1.7% CTR after 18 days while Frequency hit 3.7. Do we need to film 10 brand-new ads from scratch?',
      rootCauseTitle: 'Audience Saturation vs Broken Body',
      rootCausePoints: [
        'When 7-day Frequency rises above 3.0 and Thumbstop Rate drops >25%, the target pocket has already scrolled past your opening 3 seconds multiple times.',
        'The core product demo (Body) is usually still effective—only the Visual Hook stopped interrupting feeds.',
      ],
      acceptedAnswerIntro: 'Use Modular Iteration (`3 Hooks x 2 Bodies x 2 CTAs`) instead of full re-shoots:',
      steps: [
        {
          title: 'Isolate whether Thumbstop (3s) or Hold Rate dropped',
          detail: 'If 3s Hook Rate fell from 40% to 22%, ONLY the first 3 seconds need replacement.',
        },
        {
          title: 'Produce 3–5 fresh Hook variations attached to the proven Body',
          detail: 'Test contrasting opening patterns: UGC problem reaction, split-screen before/after, urgent subtitle callout inside the Safe Zone.',
        },
        {
          title: 'Validate new Hooks in an ABO Sandbox, then inject Post IDs into Meta AAA',
          detail: 'Avoid wiping all active assets at once; phase out fatigued creatives gradually as new winners hit >= target IPM.',
        },
      ],
      avoidMistakes: [
        'Duplicating the exact same video under a new file name hoping Meta forgets fatigue.',
        'Reshooting a whole 30-second video when only seconds 0–3 went stale.',
      ],
    },
    vi: {
      title: 'Chiến dịch Meta Advantage+ bị tụt 40% CTR sang tuần thứ 3 — cách dập Creative Fatigue nhanh nhất?',
      summary: 'Nhận diện sớm qua Frequency > 3.0 + Hook Rate tụt và áp dụng kỹ thuật Modular Iteration (thay 3 giây Hook) tiết kiệm chi phí sản xuất.',
      questionDetail: 'Video chủ lực trên Meta Advantage+ App Campaigns chạy rất tốt 2 tuần đầu (CTR 3.1%), nhưng đến ngày 18 Frequency lên 3.7 và CTR rơi còn 1.7%. Có cần quay lại 10 video mới hoàn toàn không?',
      rootCauseTitle: 'Bão Hòa Thị Giác (Ad Fatigue) Ở 3 Giây Đầu',
      rootCausePoints: [
        'Khi Frequency (7 ngày) vượt ngưỡng 3.0 và CTR rơi > 25%, tệp người dùng tiềm năng đã nhận mặt video cũ nên lướt qua ngay.',
        'Phần Demo tính năng (Body) phía sau vẫn chuyển đổi tốt — thứ bị mòn chính là 3 giây Hook mở đầu.',
      ],
      acceptedAnswerIntro: 'Áp dụng kỹ thuật Modular Creative (`3 Hooks × 2 Bodies × 2 CTAs`):',
      steps: [
        {
          title: 'Kiểm tra tỷ lệ xem 3 giây (Thumbstop Rate)',
          detail: 'Nếu 3s Hook Rate giảm sâu từ ~40% xuống ~22% trong khi Hold Rate vẫn giữ nguyên, bạn chỉ cần thay đoạn 0–3s.',
        },
        {
          title: 'Giữ nguyên Body gốc và ghép 3–5 phiên bản Hook 3s mới',
          detail: 'Đổi góc quay mở đầu: UGC phản ứng trực diện, chia đôi màn hình So sánh Trước/Sau, hoặc thay đổi câu chữ nổi bật nằm gọn trong Safe Zone.',
        },
        {
          title: 'Test ở nhóm ABO Sandbox trước khi nạp vào camp Meta AAA chính',
          detail: 'Không xóa hết video cũ cùng lúc; chỉ tắt bớt video cũ khi phiên bản Hook mới chứng minh được IPM tương đương hoặc cao hơn.',
        },
      ],
      avoidMistakes: [
        'Xuất lại cùng một file video y hệt rồi up lại với hy vọng thuật toán reset tệp.',
        'Đốt thời gian quay dựng lại cả video 30 giây từ con số 0.',
      ],
    },
  },
  {
    slug: 'tiktok-app-ads-learning-phase-stuck',
    category: 'meta-tiktok',
    level: 'fresher',
    votes: 118,
    viewsLabel: '7.6k',
    updatedAt: '2026-11-18',
    tags: ['tiktok-ads', 'learning-phase', '50-conversions', 'safe-zone', 'pangle'],
    relatedLessonId: '3.3',
    relatedTab: 'tiktok-sim',
    en: {
      title: 'TikTok App Ads Ad Group stuck at "Learning Limited" or failing to reach 50 conversions — how to fix?',
      summary: 'Broad targeting, >= 20x CPA daily budget, Pangle placement isolation, and 9:16 Safe Zone checks on TikTok Ads Manager.',
      questionDetail: 'My TikTok App Campaign has been running for 5 days with only 18 installs and says it has not passed the Learning Phase. Why does TikTok stall compared to Meta?',
      rootCauseTitle: 'Why TikTok Ad Groups Fail to Exit Learning',
      rootCausePoints: [
        'TikTok algorithm explicitly targets 50 conversions within the first 7 days to calibrate.',
        'Stacking narrow interest/hashtag targeting alongside low daily budgets starves auction exploration.',
        'Accidental Pangle Network mix or cropped overlay captions behind TikTok UI icons crush conversion rates.',
      ],
      acceptedAnswerIntro: 'Reset your TikTok App Ad Group with these 3 rules:',
      steps: [
        {
          title: 'Run Broad Targeting + Separate TikTok Feed from Pangle during testing',
          detail: 'Leave Age/Interest broad for utilities/casual apps and isolate TikTok Placement so Pangle banner traffic does not skew CPI/D1 telemetry.',
        },
        {
          title: 'Set Daily Budget >= 20x Target CPA (or switch to Higher-Funnel Event)',
          detail: 'If targeting `Purchase` gives only 3 events/day, step up one funnel layer (`CompleteTutorial` / `Install`) until hitting 50+ events/week.',
        },
        {
          title: 'Verify Safe Zone (130px Top / 320px Bottom / 120px Right) + Spark/Native hook',
          detail: 'Check that your CTA caption never hides behind TikTok handle text or Like/Comment buttons.',
        },
      ],
      avoidMistakes: [
        'Applying narrow audience interests (< 5M reach) on modern TikTok Smart campaigns.',
        'Cutting/restarting Ad Groups every 12 hours before 50 conversions can accumulate.',
      ],
    },
    vi: {
      title: 'TikTok App Ads kẹt Learning Phase mãi không qua nổi 50 chuyển đổi — cách gỡ kẹt chuẩn xác?',
      summary: 'Mở rộng targeting Broad, đảm bảo ngân sách ≥ 20x CPA, tách Pangle và rà Safe Zone dọc 9:16 trên TikTok Ads Manager.',
      questionDetail: 'Nhóm quảng cáo TikTok App Campaign của mình chạy 5 ngày mới được 18 lượt cài đặt, báo hiệu chưa qua Learning Phase. Cần chỉnh những gì để máy học TikTok thoát kẹt?',
      rootCauseTitle: 'Nguyên Nhân Khiến Nhóm TikTok Bị Kẹt Máy Học',
      rootCausePoints: [
        'TikTok cần tối thiểu 50 chuyển đổi trong 7 ngày đầu để ổn định phân phối.',
        'Nhắm sở thích/hashtag quá hẹp kèm ngân sách ngày thấp khiến thuật toán thiếu mẫu thử.',
        'Bị trộn ngầm vị trí Pangle hoặc video đặt phụ đề bị đè sau cụm icon tim/bình luận làm tụt CVR.',
      ],
      acceptedAnswerIntro: 'Thiết lập lại nhóm quảng cáo TikTok theo 3 quy chuẩn sau:',
      steps: [
        {
          title: 'Mở Broad Targeting và tách riêng Pangle khi test Creative',
          detail: 'Không bóp sở thích quá chật; khi test chất lượng video TikTok, hãy chỉ chọn Placement TikTok để tránh Pangle kéo lệch chỉ số CTR/D1.',
        },
        {
          title: 'Đặt ngân sách ≥ 20x mục tiêu CPA hoặc lùi 1 bước phễu',
          detail: 'Nếu sự kiện Purchase chỉ có 3 lượt/ngày, hãy tối ưu sang sự kiện trung gian (`CompleteRegistration` hoặc `Install`) để đủ 50 events/tuần.',
        },
        {
          title: 'Kiểm tra Safe Zone 130px trên / 320px dưới / 120px mép phải',
          detail: 'Đảm bảo chữ Hook và lời kêu gọi tải app hiển thị trọn vẹn, không bị giao diện TikTok che khuất.',
        },
      ],
      avoidMistakes: [
        'Sửa targeting liên tục hoặc chia nhóm quá nhỏ khi ngân sách dưới $50/ngày.',
      ],
    },
  },
  {
    slug: 'admob-mediation-low-show-rate-fix',
    category: 'monetization-pnl',
    level: 'junior',
    votes: 164,
    viewsLabel: '13.4k',
    updatedAt: '2026-11-29',
    tags: ['admob', 'mediation', 'show-rate', 'ecpm', 'app-open-ads'],
    relatedLessonId: '6.3',
    relatedTab: 'ua-academy',
    en: {
      title: 'AdMob Mediation Match Rate is 92% but Show Rate is under 35% — why are we losing IAA revenue?',
      summary: 'Fix premature ad preloading, long timeout waterfalls, and poor App Open / Interstitial trigger timing killing Show Rate.',
      questionDetail: 'In AdMob Mediation our Match Rate looks healthy (92%), yet Show Rate dropped to 32% and D0 LTV fell sharply. Where are our filled impressions disappearing?',
      rootCauseTitle: 'Preloaded Inventory Never Reaches Screen Triggers',
      rootCausePoints: [
        'Loading heavy Interstitial / App Open ads on background screens or right when a user exits causes Matched ads to expire unused (60-minute cache expiry or aborted session).',
        'Overly long sequential Mediation Waterfalls (> 8–10 instances) finish fetching after the user already left the target screen.',
        'Misplaced frequency caps or SDK adapter version mismatches silently fail `onAdShowedFullScreenContent`.',
      ],
      acceptedAnswerIntro: 'Raising Show Rate from 35% to 75%+ adds direct LTV with zero extra UA spend:',
      steps: [
        {
          title: 'Audit Request-to-Show timing per Ad Placement (Screen Logs)',
          detail: 'Log `ad_request`, `ad_loaded`, and `ad_impression` per placement name in Firebase. Identify which placement requests ads that users exit before viewing.',
          formulaOrCode: 'Effective Revenue / 1000 Requests = Match Rate x Show Rate x eCPM',
        },
        {
          title: 'Consolidate long Waterfalls into In-App Bidding + 2–3 high-impact floors',
          detail: 'Cutting dead low-fill waterfall tiers slashes load latency from 4s+ down to < 800ms.',
        },
        {
          title: 'Cap App Open Ad preload strictly to foreground transitions with 2-second grace logic',
          detail: 'Never fire fresh `AppOpenAd` requests right before users switch away; preload after splash once.',
        },
      ],
      avoidMistakes: [
        'Pre-fetching 3 different Interstitials simultaneously on app boot.',
        'Chasing higher Match Rate without monitoring Show Rate.',
      ],
    },
    vi: {
      title: 'AdMob Mediation có Match Rate 92% nhưng Show Rate dưới 35% — làm sao vá thất thoát doanh thu IAA?',
      summary: 'Khắc phục lỗi preload thừa, thác nước Waterfall quá dài gây trễ hiển thị và đặt sai điểm trigger Interstitial / App Open Ads.',
      questionDetail: 'Trên AdMob báo Match Rate tận 92% nhưng Show Rate chỉ có 32%, làm D0 LTV bị tụt rõ rệt dù số lượng quảng cáo vẫn đủ. Nguyên nhân nằm ở đâu?',
      rootCauseTitle: 'Quảng Cáo Đã Load Xong Nhưng Không Bao Giờ Hiện Lên Màn Hình',
      rootCausePoints: [
        'Gọi load trước quá nhiều vị trí (Interstitial, App Open) ở những màn hình user ít đi tới hoặc chuẩn bị thoát app.',
        'Cấu hình Waterfall quá nhiều tầng (8–15 nấc giá sàn nối tiếp) khiến khi load xong ad thì user đã qua màn khác mất rồi.',
        'Xung đột Frequency Capping hoặc lỗi bản SDK Adapter làm ad không bật được.',
      ],
      acceptedAnswerIntro: 'Kéo Show Rate từ 35% lên 75% giúp tăng trực tiếp LTV D0 mà không tốn thêm 1 xu chạy Ads:',
      steps: [
        {
          title: 'Đo log `ad_request` → `ad_loaded` → `ad_impression` theo từng tên Placement',
          detail: 'Tìm chính xác màn hình nào đang request nhiều nhất nhưng tỷ lệ Show thấp nhất để dời điểm preload sát lúc trigger hơn.',
          formulaOrCode: 'Doanh thu thực / 1000 Request = Match Rate × Show Rate × eCPM',
        },
        {
          title: 'Rút gọn tầng Waterfall thừa, chuyển trọng tâm sang In-App Bidding',
          detail: 'Cắt bỏ các floor ít fill giúp giảm thời gian chờ tải quảng cáo từ 4 giây xuống dưới 0.8 giây.',
        },
        {
          title: 'Kiểm soát logic App Open Ads chuẩn UX',
          detail: 'Chỉ load sẵn App Open Ads đúng thời điểm hợp lý, tránh load liên tục khi app sắp vào background.',
        },
      ],
      avoidMistakes: [
        'Preload cùng lúc cả 3 vị trí Interstitial ngay giây đầu mở app.',
        'Chỉ nhìn chỉ số Match Rate đẹp mà quên kiểm tra Show Rate.',
      ],
    },
  },
  {
    slug: 'firebase-s2s-postback-not-firing-troas',
    category: 'mmp-skan',
    level: 'fresher',
    votes: 132,
    viewsLabel: '8.1k',
    updatedAt: '2026-11-22',
    tags: ['firebase', 's2s-postback', 'debugview', 'ad_impression', 'troas'],
    relatedLessonId: '1.3',
    relatedTab: 'mmp-sim',
    en: {
      title: 'Google Ads tROAS shows $0 conversion value from Firebase `ad_impression` — S2S & QA checklist',
      summary: 'Step-by-step check from AdMob ILRD callback -> Firebase DebugView -> Google Ads Conversion import.',
      questionDetail: 'We integrated AdMob and Firebase to run Google AC tROAS, but Google Ads reports conversions with `Conversion Value = 0`. What step was missed?',
      rootCauseTitle: 'Missing Impression-Level Ad Revenue (ILRD) Link or Missing Currency Params',
      rootCausePoints: [
        'AdMob Impression-Level Ad Revenue (`onPaidEvent`) was not enabled in AdMob Account Settings or Android client code.',
        'Custom event logged to Firebase is missing mandatory `value` (numeric double) and `currency` (`"USD"`) parameters.',
        'Google Ads imported the conversion as "Count = One" or hardcoded value "Do not use a value for this conversion action".',
      ],
      acceptedAnswerIntro: 'Run this 3-point QA verification before launching any tROAS spend:',
      steps: [
        {
          title: 'Verify `ad_impression` payload in Firebase DebugView via ADB',
          detail: 'Connect a test phone (`adb shell setprop debug.firebase.analytics.app <package>`) and trigger a test ad to confirm `value` and `currency: USD` appear.',
          formulaOrCode: 'adb shell setprop debug.firebase.analytics.app com.example.app',
        },
        {
          title: 'Check Google Ads Conversion Action -> Value Settings',
          detail: 'Inside Google Ads -> Goals -> Conversions, make sure `ad_impression` uses "Use different values for each conversion" and Count = Every.',
        },
        {
          title: 'For Adjust / AppsFlyer S2S Postback, enable Ad Revenue sharing',
          detail: 'Toggle Ad Revenue event mapping ON and pass `revenue` + `currency` macros to the Ad Network partner link.',
        },
      ],
      avoidMistakes: [
        'Launching tROAS using default `first_open` instead of value-carrying revenue events.',
      ],
    },
    vi: {
      title: 'Google Ads tROAS nhận event `ad_impression` từ Firebase nhưng giá trị doanh thu bằng $0 — kiểm tra ở đâu?',
      summary: 'Checklist QA từ AdMob ILRD callback, Firebase DebugView qua ADB đến cấu hình Conversion Value trên Google Ads.',
      questionDetail: 'Team đã tích hợp AdMob + Firebase để chạy Google AC tROAS nhưng cột Conversion Value trên Google Ads cứ báo $0. Làm sao kiểm tra chỗ bị gãy?',
      rootCauseTitle: '3 Lỗi Kinh Điển Làm Mất Giá Trị Doanh Thu S2S',
      rootCausePoints: [
        'Chưa bật Impression-Level Ad Revenue (ILRD / `onPaidEvent`) trong AdMob hoặc trong code client SDK.',
        'Event gửi sang Firebase thiếu một trong hai tham số bắt buộc: `value` (kiểu số) và `currency` (`"USD"`).',
        'Trong Google Ads Conversion Settings lại để nhầm mục "Không sử dụng giá trị" hoặc đếm 1 lần thay vì mọi lần.',
      ],
      acceptedAnswerIntro: 'Chạy đúng 3 bước QA kỹ thuật trước khi đổ ngân sách tROAS:',
      steps: [
        {
          title: 'Bật Firebase DebugView qua ADB kiểm tra log sống trong 30 giây',
          detail: 'Mở một video quảng cáo mẫu trên máy test và kiểm tra event `ad_impression` đã mang kèm cặp `value` & `currency` chưa.',
          formulaOrCode: 'adb shell setprop debug.firebase.analytics.app <ten_package_cua_ban>',
        },
        {
          title: 'Kiểm tra mục Conversion Settings trong Google Ads',
          detail: 'Chọn "Sử dụng giá trị khác nhau cho mỗi lần chuyển đổi" và Count = Mọi lần (Every).',
        },
        {
          title: 'Nếu dùng Adjust / AppsFlyer S2S Postback',
          detail: 'Nhớ bật chia sẻ tham số Revenue cho Ad Revenue Postback tới đối tác Google/Meta/AppLovin.',
        },
      ],
      avoidMistakes: [
        'Dùng nhầm event `first_open` không có biến tiền để train chiến dịch tROAS.',
      ],
    },
  },
  {
    slug: 'android-aso-title-gap-keyword-research',
    category: 'creative-aso',
    level: 'fresher',
    votes: 191,
    viewsLabel: '15.0k',
    updatedAt: '2026-12-03',
    tags: ['aso', 'title-gap', 'google-play', 'keyword-research', 'organic-growth'],
    relatedLessonId: '5.2',
    relatedTab: 'aso',
    en: {
      title: 'How to use Title Exact Match Gap & the 5-Factor Opportunity Score to rank a new Android app?',
      summary: 'Exploit weak SERP competition where Top 5 Google Play competitors fail to place high-intent keywords inside the 30-char App Title.',
      questionDetail: 'Competition on broad keywords like "PDF Scanner" or "Video Downloader" has 100M+ download giants. How can an indie/new studio rank Top 3 organically in 2–4 weeks?',
      rootCauseTitle: 'Google Play Relevance Signal: 30-Char Title Carries Highest Weight',
      rootCausePoints: [
        'Many legacy competitors hold millions of installs from generic brand names without exact-match utility modifiers in their 30-char Title.',
        'When 0 of Top 5 apps have Exact Match in the Title and >= 3 of Top 10 apps have <100k downloads, Google Play rewards new Exact Match listings disproportionately.',
      ],
      acceptedAnswerIntro: 'Use the 5-Factor ASO Sniper workflow built into our Academy:',
      steps: [
        {
          title: 'Filter clean long-tail intent keywords via Google Play Suggest',
          detail: 'Focus on specific mobile utility actions (e.g., "fast charging test", "speaker cleaner water", "passport photo maker") avoiding trademarks and desktop terms.',
          formulaOrCode: 'Opportunity Score = 0.3*D + 0.3*(100 - C) + 0.2*W + 0.1*R + 0.1*B',
        },
        {
          title: 'Apply Jackpot Threshold checks',
          detail: 'Target keywords scoring >= 70–80 with `exact_matches_top5 <= 1` and multiple Top-10 peers under 100k installs.',
        },
        {
          title: 'Optimize all 4 indexed metadata slots cleanly',
          detail: 'Place Exact Match in the 30-char Title + keyword-rich 80-char Short Description + structured package name (`com.utility.<keyword>`) + semantic LSI terms in Long Description.',
        },
      ],
      avoidMistakes: [
        'Putting competitor trademarks ("WhatsApp", "CapCut", "YouTube") in Title — triggers automated Google Play Impersonation suspension.',
      ],
    },
    vi: {
      title: 'Cách khai thác lỗ hổng Title Exact Match Gap để đưa app Android mới lên Top Google Play?',
      summary: 'Áp dụng công thức 5 yếu tố ASO Sniper tìm từ khóa nhu cầu cao nhưng Top 5 đối thủ chưa tối ưu đúng tên tiêu đề 30 ký tự.',
      questionDetail: 'Các từ khóa chung như "Video Downloader" hay "PDF Scanner" toàn ông lớn 50–100 triệu tải. Một app mới ra mắt làm sao có cửa leo Top 3 tìm kiếm tự nhiên nhanh nhất?',
      rootCauseTitle: 'Trọng Số Xếp Hạng Google Play: Tiêu Đề 30 Ký Tự Đứng Số 1',
      rootCausePoints: [
        'Rất nhiều app lớn dùng tên thương hiệu riêng mà bỏ sót cụm từ khóa đuôi dài người dùng gõ tìm thực tế.',
        'Nếu Top 5 kết quả tìm kiếm chưa có app nào đặt Exact Match trong Title và Top 10 có từ 3 app dưới 100K lượt tải trở lên, thuật toán ưu tiên Relevance rất mạnh cho app mới đặt chuẩn.',
      ],
      acceptedAnswerIntro: 'Sử dụng quy trình lọc kèo 5 yếu tố trực tiếp trong tab ASO Từ khóa của Học viện:',
      steps: [
        {
          title: 'Săn từ khóa đuôi dài sạch từ Google Play Suggest',
          detail: 'Tập trung vào từ khóa mô tả đúng hành động tiện ích mobile (`charging speed meter`, `speaker dust remover`, `document camera scanner`).',
          formulaOrCode: 'Opportunity Score = 0.3*D + 0.3*(100 - C) + 0.2*W + 0.1*R + 0.1*B',
        },
        {
          title: 'Kiểm tra bộ lọc "Siêu Kèo" (Jackpot >= 80 điểm & Title Gap = 0/5)',
          detail: 'Ưu tiên ngách có nhiều app nhỏ đang đứng trang 1, chứng minh rào cản thâm nhập thấp.',
        },
        {
          title: 'Chuẩn hóa 4 vị trí Google Play đánh index',
          detail: 'Title (<= 30 ký tự chứa Exact Match), Short Description (<= 80 ký tự chứa từ khóa phụ), Package ID (`com.utility.<slug>`) và Long Description mật độ tự nhiên.',
        },
      ],
      avoidMistakes: [
        'Nhét tên thương hiệu độc quyền (YouTube, TikTok, WhatsApp, CapCut...) vào App Title dẫn tới khóa app vĩnh viễn.',
      ],
    },
  },
  {
    slug: 'soft-launch-geo-tiers-strategy',
    category: 'monetization-pnl',
    level: 'fresher',
    votes: 145,
    viewsLabel: '9.8k',
    updatedAt: '2026-11-15',
    tags: ['soft-launch', 'geo-tiers', 'tier-1', 'budget-allocation', 'retention'],
    relatedLessonId: '5.3',
    relatedTab: 'ua-academy',
    en: {
      title: 'Tier 3 vs Tier 2 vs Tier 1 Soft-Launch Strategy: Why launching directly in the US burns budget',
      summary: 'Scientific 10% Pre-Launch / 30% Soft-Launch / 60% Global Scale allocation across low-CPI telemetry geos and Tier-1 revenue geos.',
      questionDetail: 'Our studio has a $5,000 launch budget for a new casual game/utility app. Why shouldn’t we put all $5,000 directly into United States campaigns on Day 1?',
      rootCauseTitle: 'Sample Size Economics Between US ($2.50 CPI) vs PH/BR ($0.15 CPI)',
      rootCausePoints: [
        'At $2.50 US CPI, $1,500 buys only 600 installs—too tiny to measure D1/D7 retention statistically or spot onboarding crashes.',
        'At $0.15–$0.25 CPI in Tier 2/3 Soft-Launch markets (Philippines, Brazil, Indonesia, Mexico), $1,500 buys 6,000–10,000 real users to stress-test D0 drop rates and creative CTRs.',
      ],
      acceptedAnswerIntro: 'Deploy the 3-stage GEO & Budget Ladder used by top mobile studios:',
      steps: [
        {
          title: 'Stage 1 — Technical & Behavioral Validation (Tier 3 / PH, BR, VN — 15–30% budget)',
          detail: 'Confirm crash-free rate > 99%, FTUE/Onboarding completion > 70%, D1 Retention benchmark met, and top 2 creative concepts identified cheaply.',
        },
        {
          title: 'Stage 2 — Monetization & Purchasing Power Proxy (Tier 2 / Tier 1 English proxies — UK, CA, AU, PL)',
          detail: 'Validate IAA eCPM and IAP/Subscription conversion elasticity in Western markets at 30–50% cheaper CPM than US.',
        },
        {
          title: 'Stage 3 — US & Core Tier-1 Scale (50–60% budget)',
          detail: 'Deploy ONLY battle-tested onboarding + proven winning creatives into the high-CPM United States auction.',
        },
      ],
      avoidMistakes: [
        'Assuming Tier-3 CPI or retention equals US numbers 1:1 without Tier-2 bridge validation.',
        'Mixing Tier 1 and Tier 3 countries inside a single tCPI campaign.',
      ],
    },
    vi: {
      title: 'Chiến lược Soft-Launch theo Tier 1 - Tier 2 - Tier 3: Tại sao không nên dồn tiền chạy thẳng Mỹ ngay ngày đầu?',
      summary: 'Bài toán mẫu thống kê chi phí học máy (Cost of Learning) và công thức chia ngân sách 10% Pre-launch / 30% Soft-launch / 60% Global Scale.',
      questionDetail: 'Studio có $5,000 ngân sách ra mắt app mới. Tại sao Mentor không cho chạy thẳng thị trường Mỹ (US) mà lại bắt chạy thử Philippines, Brazil và Canada trước?',
      rootCauseTitle: 'Kinh Tế Học Kích Thước Mẫu (Sample Size Economics)',
      rootCausePoints: [
        'Ở Mỹ CPI trung bình $2.00–$3.00, tiêu hết $1,500 chỉ mua được 500–750 user — quá ít để đo phễu màn hình, bắt crash hay kiểm chứng độ tin cậy D1/D7.',
        'Ở các nước Soft-Launch ($0.10–$0.25 CPI), cùng $1,500 mua được 6,000–15,000 user thật để test toàn bộ sản phẩm và lọc xong Creative Winner trước.',
      ],
      acceptedAnswerIntro: 'Áp dụng mô hình phân tầng địa lý 3 giai đoạn chuẩn Studio:',
      steps: [
        {
          title: 'Giai đoạn 1 — Kiểm thử Kỹ thuật & Onboarding (Tier 3: BR, PH, ID, VN)',
          detail: 'Mục tiêu: soi phễu rơi từng màn hình (D0 Funnel), đảm bảo tỷ lệ kẹt xin quyền/crash thấp và lọc ra Top 2 kịch bản video có CTR cao nhất.',
        },
        {
          title: 'Giai đoạn 2 — Kiểm thử Sức mua & eCPM Phương Tây (CA, AU, UK, PL)',
          detail: 'Đo độ sẵn sàng trả tiền IAP/Subscription và giá eCPM quảng cáo tại các thị trường tiếng Anh có giá thầu mềm hơn Mỹ.',
        },
        {
          title: 'Giai đoạn 3 — Tổng lực đánh Mỹ (US) & Tier 1 bằng Winning đã chứng minh',
          detail: 'Chỉ mang phiên bản app sạch bug + top creative thắng trận vào đấu trường CPM đắt đỏ tại Mỹ.',
        },
      ],
      avoidMistakes: [
        'Dồn 100% vốn ngày đầu vào Mỹ khi chưa kịp kiểm tra lỗi màn Onboarding.',
      ],
    },
  },
  {
    slug: 'sdk-networks-sub-publisher-fraud-blacklist',
    category: 'monetization-pnl',
    level: 'advanced',
    votes: 127,
    viewsLabel: '6.8k',
    updatedAt: '2026-11-27',
    tags: ['sdk-networks', 'applovin', 'mintegral', 'unity-ads', 'ad-fraud', 'blacklist'],
    relatedLessonId: '6.3',
    relatedTab: 'mmp-sim',
    en: {
      title: 'How to detect click injection / bot traffic on SDK Ad Networks (Mintegral, AppLovin, Unity) & build blacklists?',
      summary: 'Use MMP CTIT distribution curves, abnormally short/long click-to-install latencies, and Sub-publisher Cohort D1 checks.',
      questionDetail: 'We scaled on SDK Ad Networks outside Google/Meta and CPI dropped to $0.12, yet AdMob revenue barely moved. How do we catch low-quality or fraudulent sub-publishers?',
      rootCauseTitle: 'Fake Cheap CPI Hides Zero-Retention Inventory & Click Hijacking',
      rootCausePoints: [
        'Certain rogue source apps fire background click beacons or reward click-farms to steal Organic Attribution (Click Injection / Click Spamming).',
        'CTIT (Click-to-Install Time) histograms reveal fraud spikes: real users take >10–25 seconds to load Store and install, whereas Click Injection clusters under < 5 seconds.',
      ],
      acceptedAnswerIntro: 'Run weekly Source App ID hygiene via MMP Fraud & Cohort reports:',
      steps: [
        {
          title: 'Check CTIT (Click-to-Install Time) distribution per Network & Site ID',
          detail: 'Flag any `site_id` / `source_app_id` where >15% of installs complete in < 5 seconds (Click Injection) or flat-line over 12+ hours (Click Flooding).',
        },
        {
          title: 'Rank Sub-Publishers by D1 Retention & Ad Views per User (Not CPI!)',
          detail: 'Filter `Spend > 3x CPA` and immediately Blacklist sub-publishers with D1 Retention < 10% (when app average is 35%) or near-zero IAA engagement.',
        },
        {
          title: 'Enable Adjust Fraud Prevention / AppsFlyer Protect360 + Install Referrer Verification',
          detail: 'Reject unverified background attribution automatically before Postbacks reward bad placements.',
        },
      ],
      avoidMistakes: [
        'Evaluating SDK networks strictly on raw CPI without auditing sub-publisher ROAS & D1.',
      ],
    },
    vi: {
      title: 'Cách phát hiện traffic ảo / Click Injection trên SDK Networks (AppLovin, Mintegral, Unity) và lập Blacklist?',
      summary: 'Đọc biểu đồ CTIT (Click-to-Install Time), rà D1 Retention theo từng Source App ID trên MMP để chặn app nguồn rác.',
      questionDetail: 'Mình mở rộng sang chạy SDK Ad Networks ngoài bộ Google/Meta thấy CPI rất rẻ ($0.12) nhưng doanh thu AdMob gần như không tăng. Cách phát hiện nguồn traffic rác và chặn sub-publisher là gì?',
      rootCauseTitle: 'Cái Bẫy CPI Siêu Rẻ Từ Click Injection & Bot Farm',
      rootCausePoints: [
        'Một số app nguồn gian lận (Sub-publisher) tự động bắn click ngầm đúng lúc user đang cài app khác trên Store để cướp công Organic (Click Injection).',
        'Biểu đồ CTIT (thời gian từ lúc Click đến khi Install) của traffic thật mất ít nhất 15–45 giây, trong khi Click Injection tập trung bất thường ở dưới < 5 giây.',
      ],
      acceptedAnswerIntro: 'Thực hiện quy trình lọc Source App ID hàng tuần trên Adjust / AppsFlyer:',
      steps: [
        {
          title: 'Kiểm tra phân phối CTIT theo từng Site ID / Sub-publisher',
          detail: 'Đưa vào diện cảnh báo bất kỳ ID app nguồn nào có >15% lượt cài đặt hoàn thành trong dưới 5 giây sau khi click.',
        },
        {
          title: 'Soi bảng Cohort D1 Retention & D0 ROAS theo từng App Nguồn',
          detail: 'Với các ID đã tiêu > 3 lần giá thầu mục tiêu nhưng D1 Retention tụt thê thảm (< 10% khi trung bình app đạt 35%) hoặc user không xem ad nào → Blacklist ngay khỏi chiến dịch.',
        },
        {
          title: 'Bật lớp chống gian lận MMP + Google Play Install Referrer Validation',
          detail: 'Chặn tự động postback trả thưởng cho các nguồn vi phạm trước khi máy học mạng quảng cáo tiếp tục mua nhầm.',
        },
      ],
      avoidMistakes: [
        'Thấy CPI $0.12 rẻ hơn Google nên dồn tiền mà bỏ qua kiểm tra D1 Retention và ROAS D7 theo nguồn.',
      ],
    },
  },
  {
    slug: 'creative-hook-rate-good-but-cvr-low',
    category: 'creative-aso',
    level: 'fresher',
    votes: 112,
    viewsLabel: '6.2k',
    updatedAt: '2026-11-12',
    tags: ['hook-rate', 'hold-rate', 'creative-analytics', 'body-demo', 'cta'],
    relatedLessonId: '2.2',
    relatedTab: 'tiktok-sim',
    en: {
      title: 'Video Thumbstop (Hook Rate) is 52%, so why do Hold Rate and CTR stay terrible?',
      summary: 'Fix clickbait hooks that disconnect from the 3–12s Product Demo Body and add clear Visual CTA bridges.',
      questionDetail: 'People keep stopping for the first 3 seconds of our TikTok/Reels ads (Thumbstop Rate = 52%), but almost nobody reaches 15s or clicks Install (CTR 0.45%). How do we fix this script structure?',
      rootCauseTitle: 'Diagnostic Meaning of High Hook + Low Hold/CTR',
      rootCausePoints: [
        'The opening visual grabs attention (e.g., an absurd stunt or overly dramatic claim), but the transition into the actual app UX feels jarring or irrelevant.',
        'Static screen recordings during seconds 4–12 bore scrolling viewers or omit clear benefit captions.',
      ],
      acceptedAnswerIntro: 'Fix the 3–12 second Body + CTA bridge without discarding the high-performing Hook concept:',
      steps: [
        {
          title: 'Cut dead air between Second 3 and Second 5',
          detail: 'Make the Hook flow natively into the app problem inside frame 1 of the transition (under 0.5s pace cut, zoom motion, clear outcome label).',
        },
        {
          title: 'Show "Magic Moment" Value within 8 Seconds',
          detail: 'Instead of walking through menus or onboarding permissions, demonstrate the magical transformation/result immediately.',
        },
        {
          title: 'Anchor an explicit Call-To-Action Card (Secs 12–15)',
          detail: 'Pair the Store badge visual + clear directive inside Safe Zone rather than fading to black.',
        },
      ],
      avoidMistakes: [
        'Using totally unrelated viral memes as the 3-second hook just to inflate Thumbstop metrics.',
      ],
    },
    vi: {
      title: 'Video đạt Thumbstop Rate 52% nhưng Hold Rate và CTR lại cực thấp (0.45%) — sửa kịch bản thế nào?',
      summary: 'Chữa bệnh "Clickbait Hook" lệch pha giữa 3 giây đầu và phần Demo sản phẩm (3–12s) trong sản xuất Video UAC.',
      questionDetail: 'Video của mình giữ chân người xem 3 giây đầu rất tốt (Hook Rate 52%), nhưng sang giây thứ 6 mọi người lướt đi hết khiến Hold Rate và CTR rơi thảm (0.45%). Mình cần sửa đoạn nào?',
      rootCauseTitle: 'Chẩn Đoán Ý Nghĩa Chỉ Số: Hook Cao + CTR Thấp',
      rootCausePoints: [
        '3 giây đầu tạo sự tò mò tốt nhưng chuyển cảnh vào phần giữa (Body 3–12s) quá hẫng, chậm chạp hoặc không giải quyết đúng vấn đề vừa đặt ra ở Hook.',
        'Video quay màn hình app đơn điệu, chữ nhỏ, thiếu nhịp cắt nhanh và không có lời kêu gọi CTA rõ ràng.',
      ],
      acceptedAnswerIntro: 'Giữ nguyên ý tưởng Hook tốt, tối ưu lại ngay phần nối Body 3–12 giây:',
      steps: [
        {
          title: 'Gắn kết Hook thẳng vào "Magic Moment" của app ngay giây thứ 4',
          detail: 'Không mở app từ màn splash hay menu cài đặt — hãy cho xem ngay kết quả kỳ diệu nhất mà app làm được.',
        },
        {
          title: 'Tăng tốc nhịp cắt (0.8–1.2 giây/cảnh) kèm phụ đề dễ đọc',
          detail: 'Phần lớn người dùng lướt Facebook/TikTok ở chế độ tắt loa nên Text Callout ngắn gọn quyết định tỷ lệ xem hết video.',
        },
        {
          title: 'Thêm End-Card CTA trực quan ở 2 giây cuối',
          detail: 'Hiển thị biểu tượng app + nút chỉ dẫn tải rõ nét nằm trọn trong Safe Zone.',
        },
      ],
      avoidMistakes: [
        'Chèn video hài hước/meme không liên quan vào 3 giây đầu chỉ để kéo ảo Hook Rate.',
      ],
    },
  },
  {
    slug: 'hybrid-app-payback-window-cashflow',
    category: 'monetization-pnl',
    level: 'advanced',
    votes: 168,
    viewsLabel: '11.4k',
    updatedAt: '2026-12-03',
    tags: ['unit-economics', 'pnl', 'blended-roas', 'payback-window', 'cashflow'],
    relatedLessonId: '6.3',
    relatedTab: 'ua-academy',
    en: {
      title: 'How to calculate Paid vs Blended ROAS, Net IAP Revenue, and Cashflow Payback Window for Studio P&L?',
      summary: 'Exact Studio P&L equations separating Paid Cohort ROAS, Store 15–30% fee deductions, Organic Lift K-factor, and working-capital lockup.',
      questionDetail: 'Finance asks why a campaign showing 110% D30 ROAS still creates a cash crunch when scaling from $5k to $30k/month. How do we model true Studio P&L?',
      rootCauseTitle: 'Profitability on D30 != Working Capital Available on Day 1',
      rootCausePoints: [
        'Ad networks (Google/Meta) charge cards daily, whereas AdMob & Apple/Google IAP payouts settle 30–45 days after month-end.',
        'Confusing Gross IAP revenue with Net Revenue (before 15% Google/Apple Small Business Program fee or 30% standard cut) overstates real ROAS.',
      ],
      acceptedAnswerIntro: 'Present these 4 clean metrics in every Executive Weekly P&L Review:',
      steps: [
        {
          title: 'Compute Net Revenue strictly after platform store commissions',
          detail: 'Deduct 15% (Small Business / Subscription Yr2) or 30% on IAP gross revenue; IAA network net revenue is typically reported net already.',
          formulaOrCode: 'Net Revenue = Gross_IAA + Gross_IAP * (1 - StoreFee)\nPaid ROAS(Dn) = Cohort_Net_Rev(Dn) / Ad_Spend\nBlended ROAS = Total_App_Net_Rev / Total_Ad_Spend',
        },
        {
          title: 'Track Payback Day alongside Target ROAS D7',
          detail: 'For rapid cash scaling, require Payback Window <= D14–D21 (meaning D7 ROAS usually needs >= 65%–80% depending on LTV retention curve slope).',
        },
        {
          title: 'Report Paid ROAS & Organic Lift K-Factor side-by-side',
          detail: 'Paid ROAS proves ad viability cleanly; Blended ROAS proves total Studio ROI including Store chart uplift.',
        },
      ],
      avoidMistakes: [
        'Counting Gross Store checkout revenue without deducting Apple/Google 15–30% commission.',
      ],
    },
    vi: {
      title: 'Cách tính Paid ROAS vs Blended ROAS, Net Revenue sau phí Store và Payback Window trong bảng Studio P&L?',
      summary: 'Hệ thống công thức hạch toán P&L chuẩn Giám Đốc: trừ phí Store 15-30%, tách Paid Cohort với Organic Lift và bài toán vòng quay vốn.',
      questionDetail: 'Chiến dịch chạy đạt D30 ROAS 115% (có lãi) nhưng khi Studio tăng ngân sách từ $5k lên $30k/tháng thì Tài chính lại báo thiếu dòng tiền. Cách hạch toán P&L chuẩn để giải trình và scale an toàn là gì?',
      rootCauseTitle: 'Lãi Trên Giấy D30 Khác Với Tốc Độ Thu Tiền Mặt (Payback Window)',
      rootCausePoints: [
        'Thẻ chạy quảng cáo trừ tiền theo ngày, trong khi AdMob/App Store thường đối soát & chuyển tiền chậm 30–45 ngày sau cuối tháng.',
        'Nếu tính nhầm Gross Revenue thay vì Net Revenue (chưa trừ 15%–30% phí cổng thanh toán IAP của Apple/Google), báo cáo ROAS sẽ bị thổi phồng ảo.',
      ],
      acceptedAnswerIntro: 'Trình bày đủ 4 chỉ số sau trong bản P&L hàng tuần gửi Ban Giám Đốc:',
      steps: [
        {
          title: 'Quy đổi toàn bộ IAP về Net Revenue trước khi tính ROAS',
          detail: 'Tính chuẩn tỷ lệ phí Store 15% (chương trình doanh nghiệp nhỏ) hoặc 30% (tiêu chuẩn) trên tổng tiền user nạp.',
          formulaOrCode: 'Net Revenue = Doanh_thu_IAA + Doanh_thu_IAP * (1 - Phi_Store)\nPaid ROAS(Dn) = Doanh_thu_Cohort_Paid(Dn) / Chi_phi_Ads\nBlended ROAS = Tong_Net_Revenue_App / Tong_Chi_phi_Ads',
        },
        {
          title: 'Theo dõi ngày hòa vốn (Payback Window) — chuẩn an toàn D7 đến D21',
          detail: 'Muốn scale vốn nhanh, dòng tiền thực của app thường cần thu hồi trên 65–80% vốn ngay trong D7.',
        },
        {
          title: 'Báo cáo song song Paid ROAS và Hệ số kéo tự nhiên (K-Factor)',
          detail: 'Tách bạch phần lãi thuần do quảng cáo tự gánh và phần hưởng lợi cộng hưởng Organic ASO.',
        },
      ],
      avoidMistakes: [
        'Quên trừ phí hoa hồng Store 15–30% khi tính ROAS cho app IAP/Subscription.',
      ],
    },
  },
  {
    slug: 'google-play-store-listing-ab-test-significance',
    category: 'creative-aso',
    level: 'junior',
    votes: 109,
    viewsLabel: '5.9k',
    updatedAt: '2026-11-10',
    tags: ['cro', 'store-listing', 'ab-testing', 'google-play-console', 'cvr'],
    relatedLessonId: '5.1',
    relatedTab: 'ua-academy',
    en: {
      title: 'How long should a Google Play Store Listing Experiment (Icon / Screenshots) run for valid results?',
      summary: 'Stop calling early winners at Day 2; isolate 1 variable at a time and wait for >= 90% confidence with full weekday/weekend cycles.',
      questionDetail: 'My Google Play Console icon experiment showed +14% Store CVR after 36 hours so I applied the winner—then overall CVR actually dropped the following week. Why?',
      rootCauseTitle: 'Early Novelty Bias & Insufficient Sample Size',
      rootCausePoints: [
        '36 hours captures only small sample slices (under 500–1,000 installers per variant) and misses weekday vs weekend user behavior shifts.',
        'Changing Icon, Feature Graphic, and 5 Screenshots simultaneously makes it impossible to know which asset helped or hurt.',
      ],
      acceptedAnswerIntro: 'Follow the Studio Play Store CRO protocol:',
      steps: [
        {
          title: 'Test ONE visual asset type per experiment',
          detail: 'Highest ROI test priority order: 1) App Icon, 2) First 3 Screenshots + Short Caption, 3) Feature Graphic / Promo Video.',
        },
        {
          title: 'Wait minimum 7–14 days & >= 1,000 retained installers per variant',
          detail: 'Ensure the confidence interval sits fully above 0% (Console shows green "Winner found" rather than inconclusive range).',
        },
        {
          title: 'Keep external Paid UA mix stable during the test window',
          detail: 'Launching a huge burst of cheap Tier-3 traffic mid-test skews conversion baselines cleanly across variants.',
        },
      ],
      avoidMistakes: [
        'Applying a variant while the Google Play Console confidence range still straddles negative-to-positive (`-2% to +12%`).',
      ],
    },
    vi: {
      title: 'Chạy A/B Testing Icon & Screenshot trên Google Play Console bao lâu thì đủ độ tin cậy thống kê?',
      summary: 'Nguyên tắc cô lập 1 biến thử nghiệm mỗi lần, đợi đủ chu kỳ tuần (7–14 ngày) và đọc đúng khoảng tin cậy 90% trên Google Play Console.',
      questionDetail: 'Mình chạy thử nghiệm Icon mới trên Google Play Console mới được 36 tiếng thấy báo thắng +14% CVR nên bấm Apply ngay. Sang tuần sau CVR tổng lại tụt giảm. Tại sao?',
      rootCauseTitle: 'Nhiễu Mẫu Nhỏ (Small Sample Noise) & Thiên Kiến Cuối Tuần',
      rootCausePoints: [
        '36 giờ đầu thường chưa đủ lượng user tối thiểu (dưới 500–1,000 lượt cài/nhánh) và không phản ánh đủ hành vi cả tuần làm việc lẫn cuối tuần.',
        'Đổi cùng lúc Icon + Feature Graphic + toàn bộ Screenshot khiến bạn không biết thành phần nào kéo lên hay kéo xuống.',
      ],
      acceptedAnswerIntro: 'Thực hiện quy chuẩn thử nghiệm Store CRO của Studio:',
      steps: [
        {
          title: 'Chỉ test ĐỘC LẬP 1 yếu tố cho mỗi lần thử nghiệm',
          detail: 'Thứ tự ưu tiên tác động lớn nhất: (1) App Icon → (2) Bộ 3 Screenshot đầu tiên kèm tiêu đề → (3) Promo Video / Feature Graphic.',
        },
        {
          title: 'Chạy tối thiểu 7–14 ngày cho tới khi Console chốt "Winner found"',
          detail: 'Đảm bảo cả biên dưới của khoảng tin cậy 90% đều nằm phía trên 0% chứ không vắt ngang từ âm sang dương.',
        },
        {
          title: 'Giữ cơ cấu nguồn Paid UA ổn định trong suốt thời gian chạy test',
          detail: 'Tránh bơm đột ngột một lượng lớn traffic từ quốc gia mới vào giữa kỳ test làm lệch mẫu so sánh.',
        },
      ],
      avoidMistakes: [
        'Áp dụng biến thể mới khi thanh kết quả vẫn báo dải dao động âm/dương (`-2% đến +12%`).',
      ],
    },
  },
  {
    slug: 'deferred-deep-linking-adjust-appsflyer-setup',
    category: 'mmp-skan',
    level: 'junior',
    votes: 96,
    viewsLabel: '5.1k',
    updatedAt: '2026-11-14',
    tags: ['deep-link', 'deferred-deep-link', 'adjust', 'appsflyer', 'onboarding'],
    relatedLessonId: '1.2',
    relatedTab: 'mmp-sim',
    en: {
      title: 'How to configure Deferred Deep Links in Adjust / AppsFlyer so new users land on the exact advertised screen?',
      summary: 'Technical checklist covering Universal Links, Android App Links, SHA-256 assetlinks verification, and SDK `deferredDeepLinkReceived` callbacks.',
      questionDetail: 'We run a short-drama / utility campaign promoting a specific item/template, but users who install from the Store just land on the generic home screen instead of the promo screen.',
      rootCauseTitle: 'Standard Deep Links Only Work If App Is Already Installed',
      rootCausePoints: [
        'Regular custom URI schemes (`myapp://`) fail on Safari/Play Store pass-through when the app is not yet present on the device.',
        'Missing `apple-app-site-association` (iOS) or `assetlinks.json` SHA-256 fingerprints (Android) break OS-level link interception.',
      ],
      acceptedAnswerIntro: 'Wire the full Deferred Deep Link chain with your Mobile Engineer:',
      steps: [
        {
          title: 'Host verified Universal Links (iOS) & App Links (Android)',
          detail: 'Publish HTTPS `.well-known/apple-app-site-association` and `.well-known/assetlinks.json` (or use Adjust LinkMe / AppsFlyer OneLink branded domain).',
        },
        {
          title: 'Handle the MMP SDK Deferred Callback on First Launch',
          detail: 'Ensure the app client listens to Adjust `OnDeferredDeeplinkResponseListener` or AppsFlyer `onAppOpenAttribution` / `onDeepLinking` and routes using the `deep_link_value` parameter.',
        },
        {
          title: 'Test End-to-End with Sandbox Build BEFORE Launching Paid Spend',
          detail: 'Install test build -> force close -> click OneLink/Adjust link -> wait for Store fallback -> reopen app and confirm instant screen jump.',
        },
      ],
      avoidMistakes: [
        'Leaving broken URL redirects inside Link wrappers that strip query parameters.',
      ],
    },
    vi: {
      title: 'Cách thiết lập Deferred Deep Link trên Adjust / AppsFlyer để user tải app xong vào thẳng màn hình đang quảng cáo?',
      summary: 'Checklist kỹ thuật nối thông từ Universal Links / Android App Links đến callback SDK khi user mở app lần đầu.',
      questionDetail: 'Quảng cáo của mình giới thiệu đúng một bộ lọc/phim ngắn cụ thể, nhưng user bấm qua Store tải app về mở lên toàn bị văng ra trang chủ thay vì vào đúng màn hình đó. Sửa thế nào?',
      rootCauseTitle: 'Deep Link Thường Bị Mất Ngữ Cảnh Khi Đi Qua App Store / Google Play',
      rootCausePoints: [
        'Đường dẫn URI thông thường chỉ mở được khi app đã cài sẵn từ trước.',
        'Thiếu cấu hình chuẩn `assetlinks.json` (Android SHA-256) / `apple-app-site-association` (iOS) hoặc dev chưa bắt hàm callback trong SDK MMP lúc mở app lần đầu.',
      ],
      acceptedAnswerIntro: 'Phối hợp cùng Mobile Developer rà soát đủ 3 khâu kỹ thuật:',
      steps: [
        {
          title: 'Dùng OneLink (AppsFlyer) hoặc Adjust Link có xác thực tên miền HTTPS',
          detail: 'Đảm bảo các file xác thực `.well-known` cho iOS Universal Link và Android App Link trỏ đúng Bundle ID / Signing Key.',
        },
        {
          title: 'Cài đặt hàm Deferred Callback ngay luồng First Open của App',
          detail: 'Yêu cầu Dev đọc giá trị `deep_link_value` trả về từ Adjust/AppsFlyer ngay sau màn Splash để điều hướng thẳng user vào tính năng mục tiêu.',
        },
        {
          title: 'Kiểm thử thực tế trên thiết bị Test trước khi chạy quảng cáo',
          detail: 'Gửi link test cho thiết bị chưa cài app → giả lập quy trình cài → kiểm tra mở lần đầu có nhảy đúng màn hình không.',
        },
      ],
      avoidMistakes: [
        'Gắn link quảng cáo rút gọn bên thứ ba làm rơi mất chuỗi tham số Campaign & Deep Link.',
      ],
    },
  },
  {
    slug: 'apple-search-ads-exact-vs-search-match',
    category: 'creative-aso',
    level: 'junior',
    votes: 121,
    viewsLabel: '7.4k',
    updatedAt: '2026-11-26',
    tags: ['apple-search-ads', 'asa', 'ios', 'exact-match', 'discovery'],
    relatedLessonId: '3.4',
    relatedTab: 'ua-academy',
    en: {
      title: 'How to structure Apple Search Ads (ASA) properly: Brand, Category, Competitor & Discovery campaigns?',
      summary: 'Avoid overlapping keyword self-bidding by isolating Exact Match winners from Search Match Discovery using strict Negative Keywords.',
      questionDetail: 'We turned on Apple Search Ads Search Match across 1 campaign and our CPT jumped above $3.50 with irrelevant searches. What is the industry-standard ASA structure?',
      rootCauseTitle: 'Unfiltered Search Match Mixes High-ROAS Exact Intent With Junk Queries',
      rootCausePoints: [
        'Without Exact Match negative keywords inside your Discovery campaign, Apple bids two campaigns against yourself for the same search term.',
        'Mixing Brand terms (95% CVR, cheap CPT) with Competitor terms blurs ROAS evaluation.',
      ],
      acceptedAnswerIntro: 'Deploy the standard 4-Campaign Apple Search Ads Architecture:',
      steps: [
        {
          title: 'Campaign 1 — Brand (Exact Match): Protect your app name & high-intent traffic',
          detail: 'Keep defensive bids tight to capture users already searching specifically for you.',
        },
        {
          title: 'Campaign 2 — Category / Generic (Exact Match): Core utility or genre winners',
          detail: 'Add proven high-converting search terms under Exact Match only so CPT and ROAS remain predictable.',
        },
        {
          title: 'Campaign 3 — Competitor (Exact Match): Target rival app titles cautiously',
          detail: 'Bid strictly with lower initial CPT caps due to lower Store CVR compared to category queries.',
        },
        {
          title: 'Campaign 4 — Discovery (Broad Match + Search Match ON)',
          detail: 'Add ALL Exact Match keywords from Campaigns 1–3 as NEGATIVE Exact Matches here! Every week, promote profitable Search Terms up to Campaign 2 and negate junk.',
        },
      ],
      avoidMistakes: [
        'Forgetting to copy Exact Match keywords into the Discovery Negative Keyword list.',
      ],
    },
    vi: {
      title: 'Cách chia 4 chiến dịch Apple Search Ads (ASA) chuẩn Studio: Brand, Category, Competitor & Discovery?',
      summary: 'Tránh tự đấu giá chéo và đốt tiền từ khóa rác bằng kiến trúc tách Exact Match với Search Match kèm danh sách Negative Keywords chặt chẽ.',
      questionDetail: 'Mình bật ASA Search Match chung trong 1 chiến dịch thấy giá CPT vọt lên $3.50 toàn ăn vào các từ khóa không liên quan. Cấu trúc ASA chuẩn của các Studio là gì?',
      rootCauseTitle: 'Bật Search Match Mà Không Chặn Phủ Định (Negative Keywords)',
      rootCausePoints: [
        'Chạy lẫn Brand (tên app mình — CVR cực cao) với Generic/Competitor khiến báo cáo ROAS bị méo hoàn toàn.',
        'Không đưa danh sách Exact Match vào mục Negative của chiến dịch Discovery dẫn tới các chiến dịch tự đấu giá lẫn nhau đẩy giá CPT tăng cao.',
      ],
      acceptedAnswerIntro: 'Chia tài khoản ASA thành 4 nhánh chiến dịch rõ ràng như sau:',
      steps: [
        {
          title: 'Chiến dịch 1 — Brand (Exact Match): Bảo vệ từ khóa tên thương hiệu riêng',
          detail: 'Chặn đối thủ cướp traffic của người dùng vốn đã gõ đúng tên app của bạn.',
        },
        {
          title: 'Chiến dịch 2 — Category / Generic (Exact Match): Từ khóa chức năng chủ lực',
          detail: 'Tập trung ngân sách tối đa cho những từ khóa Exact Match đã chứng minh được ROAS D7/D30 dương.',
        },
        {
          title: 'Chiến dịch 3 — Competitor (Exact Match): Từ khóa tên đối thủ',
          detail: 'Đặt giá trần CPT thận trọng vì tỷ lệ chuyển đổi (CVR) khi người dùng tìm app khác thường thấp hơn nhóm Generic.',
        },
        {
          title: 'Chiến dịch 4 — Discovery (Broad + Search Match ON)',
          detail: 'BẮT BUỘC thêm toàn bộ từ khóa của 3 chiến dịch trên vào danh sách **Negative Exact Match** tại đây! Hàng tuần đọc Search Terms tìm từ mới có chuyển đổi ngon để chuyển lên Chiến dịch 2.',
        },
      ],
      avoidMistakes: [
        'Quên cập nhật Negative Exact Match trong nhánh Discovery gây tự cạnh tranh giá thầu.',
      ],
    },
  },
  {
    slug: 'google-ads-app-assets-creative-diversity-mix',
    category: 'google-ads',
    level: 'fresher',
    votes: 104,
    viewsLabel: '5.5k',
    updatedAt: '2026-11-08',
    tags: ['google-ads', 'asset-groups', 'youtube-shorts', 'inventory', 'creative-mix'],
    relatedLessonId: '3.1',
    relatedTab: 'gads-sim',
    en: {
      title: 'Why Google App Campaigns need 9:16, 1:1, and 16:9 ratios + 5 Headlines simultaneously?',
      summary: 'Unlock Google’s full placement inventory across Google Play, YouTube Shorts, In-Stream, Search, and AdMob In-App.',
      questionDetail: 'Can I just upload 2 good 9:16 portrait videos into my Google AC Asset Group and skip horizontal/square assets & extra text?',
      rootCauseTitle: 'Asset Ratios Unlock Specific Auction Inventories',
      rootCausePoints: [
        'Each Google surface enforces strict media formats: YouTube Shorts requires 9:16 portrait; classic YouTube In-Stream prefers 16:9 landscape; AdMob Native/Banner grids use 1:1 / 1200x628 images.',
        'Omitting a ratio physically locks your campaign out of millions of low-CPI impressions on that placement.',
      ],
      acceptedAnswerIntro: 'Fill every Asset Group close to capacity for optimal ML pairing:',
      steps: [
        {
          title: '5 Headlines (<= 30 chars) + 5 Descriptions (<= 90 chars)',
          detail: 'Mix functional benefits, social proof, and urgency angles so Google Search & Play ads combine high-CTR pairs.',
        },
        {
          title: 'Complete 3 Core Video Aspect Ratios (9:16, 16:9, 1:1)',
          detail: 'Prioritize 9:16 for YouTube Shorts & AdMob full-screen Interstitials, plus 16:9 landscape for horizontal mobile games & YouTube In-Stream.',
        },
        {
          title: 'Upload high-contrast 1:1 (1200x1200) & 1.91:1 (1200x628) Banners',
          detail: 'Required to win low-cost AdMob In-App & Discover cards cleanly.',
        },
      ],
      avoidMistakes: [
        'Leaving only 1–2 landscape images and wondering why impressions stagnate on YouTube Shorts.',
      ],
    },
    vi: {
      title: 'Tại sao chạy Google App Campaign cần nạp đủ cả video 9:16, 16:9, 1:1 và đủ 5 Headline?',
      summary: 'Mỗi tỷ lệ định dạng quyết định quyền tiếp cận các kho hiển thị (Inventory) khác nhau từ YouTube Shorts, In-Stream đến AdMob và Google Play.',
      questionDetail: 'Mình chỉ upload 2 video dọc 9:16 vào Google AC Asset Group rồi bỏ trống video ngang 16:9 và ảnh tĩnh được không?',
      rootCauseTitle: 'Tỷ Lệ Asset Quyết Định Kho Vị Trí Hiển Thị Bạn Được Đấu Giá',
      rootCausePoints: [
        'Google AC tự động lắp ghép quảng cáo lên hàng tỷ vị trí khác nhau: YouTube Shorts ăn video 9:16, YouTube thường cần 16:9, còn các khối AdMob Banner/Native cần ảnh 1:1 và 1200x628.',
        'Nếu bỏ trống định dạng nào, chiến dịch tự động mất luôn quyền tham gia đấu giá trên toàn bộ kho hiển thị đó.',
      ],
      acceptedAnswerIntro: 'Lấp đầy Asset Group đúng quy chuẩn đa định dạng của Studio:',
      steps: [
        {
          title: 'Đủ 5 Headlines (<= 30 ký tự) + 5 Descriptions (<= 90 ký tự)',
          detail: 'Đa dạng góc tiếp cận (Tính năng cốt lõi, Giải quyết nỗi đau, Kêu gọi hành động) để Google Search & Play tự chọn tổ hợp CTR cao nhất.',
        },
        {
          title: 'Đủ 3 tỷ lệ Video: 9:16 (Dọc), 16:9 (Ngang), 1:1 (Vuông)',
          detail: 'Video dọc đánh YouTube Shorts & Interstitial toàn màn hình; Video ngang 16:9 đánh game ngang & YouTube In-Stream.',
        },
        {
          title: 'Đính kèm ảnh 1:1 (1200x1200) và 1.91:1 (1200x628) sắc nét',
          detail: 'Giúp hệ thống hốt thêm inventory giá mềm trên Google Discover và AdMob In-App Native.',
        },
      ],
      avoidMistakes: [
        'Chỉ đưa mỗi ảnh tĩnh hoặc thiếu 9:16 khiến chi phí CPI tăng cao vì mất phần lớn traffic Video ngắn.',
      ],
    },
  },
  {
    slug: 'meta-ads-app-event-optimization-vs-install',
    category: 'meta-tiktok',
    level: 'junior',
    votes: 115,
    viewsLabel: '6.4k',
    updatedAt: '2026-11-16',
    tags: ['meta-ads', 'aeo', 'value-optimization', 'app-installs', 'advantage-plus'],
    relatedLessonId: '3.2',
    relatedTab: 'meta-sim',
    en: {
      title: 'Meta App Campaigns: MAI (Mobile App Installs) vs AEO (App Event Optimization) vs Value Optimization (VO)?',
      summary: 'Match Meta bidding optimization modes to your monetization model (IAA utility, Subscription IAP, or Hybrid game).',
      questionDetail: 'When launching Meta Advantage+ App Campaigns, should I optimize for App Installs, App Events, or Maximize Value of Conversions?',
      rootCauseTitle: 'Meta Optimizes Strictly What You Ask It To Buy',
      rootCausePoints: [
        'MAI finds people likely to tap Install cheaply—often curiosity clickers who open once and churn in 2 minutes.',
        'AEO & VO require clean Facebook SDK / MMP Postback mapping for in-app events (`Subscribe`, `Purchase`, `AdImpression`).',
      ],
      acceptedAnswerIntro: 'Choose optimization tier by lifecycle maturity and monetization model:',
      steps: [
        {
          title: 'Use MAI (Installs) for Creative Sandbox Testing & Soft-Launch Telemetry',
          detail: 'Cheapest way to measure creative Thumbstop Rate, CTR, and early Store CVR across 10–15 videos.',
        },
        {
          title: 'Use AEO (App Event Optimization) for Subscriptions & Trial Apps',
          detail: 'Optimize toward `StartTrial` or a deep core usage action triggered >= 50 times/week per campaign.',
        },
        {
          title: 'Use Value Optimization (VO) for Mature Hybrid / IAP / Ad-Revenue Apps',
          detail: 'When feeding continuous dollar values (`fb_mobile_purchase` or aggregated IAA revenue), Meta actively seeks high-LTV whales & frequent ad viewers.',
        },
      ],
      avoidMistakes: [
        'Leaving high-budget Tier-1 US spend on pure MAI Installs for a monetization-heavy subscription app.',
      ],
    },
    vi: {
      title: 'Phân biệt Meta MAI (Cài đặt), AEO (Sự kiện App) và Value Optimization (VO) — nên chọn loại nào khi chạy App?',
      summary: 'Cách chọn chế độ tối ưu đấu giá trên Meta Advantage+ phù hợp từng giai đoạn và mô hình kiếm tiền IAA, IAP hoặc Subscription.',
      questionDetail: 'Khi lên chiến dịch Meta Advantage+ App Campaigns, mình nên chọn mục tiêu App Installs (MAI), App Events (AEO) hay Giá trị chuyển đổi (VO)?',
      rootCauseTitle: 'Meta Chỉ Giao Đúng Loại Người Dùng Bạn Yêu Cầu Thuật Toán Tìm',
      rootCausePoints: [
        'MAI mua người hay có thói quen bấm tải app giá rẻ — nhiều khi tải xong không mở hoặc ít xem quảng cáo/ít nạp tiền.',
        'AEO & VO tìm đúng người có hành vi tạo tiền trong app nhưng bắt buộc phải thông S2S Postback từ MMP hoặc Meta SDK.',
      ],
      acceptedAnswerIntro: 'Chọn mục tiêu chuẩn theo bài toán kinh doanh của từng app:',
      steps: [
        {
          title: 'Dùng MAI (Installs): Khi test Creative Sandbox & Soft-Launch kiểm tra sản phẩm',
          detail: 'Chi phí rẻ nhất để đo CTR, IPM của kịch bản video mới hoặc lấy user test bug.',
        },
        {
          title: 'Dùng AEO (App Event Optimization): Cho app Subscription / Utility có hành động vàng',
          detail: 'Tối ưu thẳng vào các sự kiện sâu như `StartTrial`, `Subscribe`, hoặc hoàn tất bước cốt lõi (miễn đạt ≥ 50 lần/tuần).',
        },
        {
          title: 'Dùng Value Optimization (VO): Cho app có dữ liệu giá trị tiền (`Purchase` / `Ad Revenue`) dày',
          detail: 'Meta sẽ tự động trả giá cao cho các nhóm user có lịch sử chi tiêu mạnh hoặc xem nhiều ads giúp đẩy ROAS vượt điểm hòa vốn.',
        },
      ],
      avoidMistakes: [
        'Chạy mãi MAI Install ở thị trường Mỹ cho app kiếm tiền từ gói thuê bao IAP đắt đỏ.',
      ],
    },
  },
  {
    slug: 'd0-funnel-drop-rate-pre-permission-primer',
    category: 'monetization-pnl',
    level: 'fresher',
    votes: 138,
    viewsLabel: '7.9k',
    updatedAt: '2026-11-11',
    tags: ['d0-funnel', 'onboarding', 'retention', 'firebase-funnel', 'permissions'],
    relatedLessonId: '4.2',
    relatedTab: 'ua-academy',
    en: {
      title: 'How to read the D0 Screen-by-Screen Funnel and fix a >40% drop at Android/iOS Permission prompts?',
      summary: 'Use Firebase Funnel Exploration + Pre-Permission Primer screens to lift First Open-to-Core-Action completion above 65%.',
      questionDetail: 'Paid ads bring plenty of installs at a good CPI, yet D1 Retention sits at 18% and AdMob impressions per user are way too low. How do we diagnose where users drop on Day 0?',
      rootCauseTitle: 'Cold Users Reject Aggressive System Popups Before Seeing Value',
      rootCausePoints: [
        'Throwing OS system permissions (Location, Notifications, File Access, ATT) immediately at launch causes 40–60% immediate churn.',
        'Once denied at the OS level, Android/iOS blocks the prompt permanently unless users dig into Settings.',
      ],
      acceptedAnswerIntro: 'Instrument the D0 Funnel step-by-step and redesign permission timing:',
      steps: [
        {
          title: 'Track 5 Core D0 Funnel Steps in Firebase',
          detail: '`first_open` -> `onboarding_start` -> `permission_prompt_accepted` -> `core_action_completed` -> `ad_impression_1`. Spot any gap > 35% between consecutive steps.',
        },
        {
          title: 'Insert a Custom "Pre-Permission Primer" Before Every System Dialog',
          detail: 'Explain WHY the permission unlocks the promised feature in plain visuals BEFORE triggering the native Android/iOS OS popup.',
        },
        {
          title: 'Delay Non-Critical Ads Until After the First Success Moment',
          detail: 'Firing a blocking Interstitial before the user experiences their first successful task crushes D1 Retention.',
        },
      ],
      avoidMistakes: [
        'Lowering UA CPI target to chase broken product retention instead of fixing the D0 onboarding leak.',
      ],
    },
    vi: {
      title: 'Cách đọc phễu D0 theo từng màn hình & xử lý tỷ lệ rớt > 40% tại màn hình Xin Quyền?',
      summary: 'Dùng Firebase Funnel Analytics định vị điểm gãy trong 5 phút đầu dùng app và bổ sung Pre-Permission Primer kéo mạnh D1 Retention.',
      questionDetail: 'Chạy quảng cáo kéo cài đặt về giá rất đẹp nhưng D1 Retention chỉ đạt 18% và số lượt xem quảng cáo trên mỗi user cực thấp. Cách soi nguyên nhân gãy trong Ngày 0 (D0) là gì?',
      rootCauseTitle: 'Bẫy Xin Quyền Quá Sớm Khi User Chưa Hiểu Giá Trị App',
      rootCausePoints: [
        'Vừa mở app lên đã đập ngay 3 hộp thoại hệ thống (Thông báo, Vị trí, Đọc bộ nhớ, ATT) khiến 40–60% user mới từ chối hoặc thoát app ngay lập tức.',
        'Nếu user bấm "Từ chối" hộp thoại gốc, app rất khó mở lại quyền khiến tính năng cốt lõi bị tê liệt.',
      ],
      acceptedAnswerIntro: 'Soi phễu D0 qua Firebase và tối ưu lại trình tự trải nghiệm người dùng mới (FTUE):',
      steps: [
        {
          title: 'Gắn đủ 5 bước phễu D0 trong Firebase Funnel Exploration',
          detail: '`first_open` → `onboarding_start` → `permission_granted` → `core_feature_used` → `first_ad_impression`. Bước nào tụt > 35% là điểm gãy cần Product sửa ngay.',
        },
        {
          title: 'Bổ sung màn hình Pre-Permission Primer trước hộp thoại gốc',
          detail: 'Tự thiết kế 1 màn hình minh họa giải thích quyền này giúp app làm gì cho user → Khi user bấm "Tiếp tục" mới gọi popup hệ điều hành.',
        },
        {
          title: 'Không chèn Interstitial Ads chặn đường trước khi user trải nghiệm xong tác vụ đầu',
          detail: 'Để user hoàn thành ít nhất 1 trải nghiệm "Aha Moment" trước khi xuất hiện quảng cáo toàn màn hình.',
        },
      ],
      avoidMistakes: [
        'Ép UA cố hạ CPI thêm nữa thay vì báo Product vá lỗ hổng rớt user ngay màn xin quyền D0.',
      ],
    },
  },
  {
    slug: 'k-factor-paid-ua-organic-aso-synergy',
    category: 'creative-aso',
    level: 'junior',
    votes: 129,
    viewsLabel: '7.1k',
    updatedAt: '2026-11-21',
    tags: ['k-factor', 'organic-uplift', 'aso', 'paid-ua', 'blended-cpi'],
    relatedLessonId: '5.2',
    relatedTab: 'ua-academy',
    en: {
      title: 'How does Paid UA drive free Organic Installs (K-Factor Uplift) and lower Blended eCPI?',
      summary: 'Store Chart velocity algorithms boost keyword rankings and Browse ("Similar Apps") placements when paid install velocity climbs.',
      questionDetail: 'Our Paid CPI in the US is $1.10 while Paid D30 LTV is $1.05 (95% Paid ROAS), yet management still approved scaling. How can a 95% Paid ROAS campaign be profitable?',
      rootCauseTitle: 'Store Algorithmic Velocity Multiplier',
      rootCausePoints: [
        'Both Google Play and Apple App Store reward surging install velocity + solid ratings by pushing the app higher in Category Charts and "Similar Apps" recommendations.',
        'If 1,000 Paid Installs generate 350 incremental Organic Installs (`K-factor = 0.35`), your Blended eCPI drops from $1.10 to `$1,100 / 1,350 = $0.81` — turning 95% Paid ROAS into ~129% Blended ROAS.',
      ],
      acceptedAnswerIntro: 'Measure and maximize the Paid-to-Organic multiplier intentionally:',
      steps: [
        {
          title: 'Track Organic Uplift alongside Paid Spend Changes',
          detail: 'Compare 14-day Organic baseline before scaling vs daily Organic installs during a 2x–3x Paid push in the same target country.',
          formulaOrCode: 'eCPI (Blended) = Total Paid Spend / (Paid Installs + Organic Installs)\nK-Factor (Uplift) = Incremental Organic Installs / Paid Installs',
        },
        {
          title: 'Polish ASO Keywords BEFORE Launching Heavy Paid Scale',
          detail: 'Ranking velocity amplifies whatever keywords sit in your Title & Short Description—if metadata is empty, you waste free chart momentum.',
        },
        {
          title: 'Maintain Store Rating >= 4.3★',
          detail: 'Prompt happy users for ratings cleanly right after a successful core action so surging traffic improves rather than tanks conversion rate.',
        },
      ],
      avoidMistakes: [
        'Assuming 100% of Organic installs are uplift if viral PR or seasonal holidays hit at the exact same week.',
      ],
    },
    vi: {
      title: 'Cộng hưởng Paid UA kéo Organic Installs (Hệ số K-Factor) giảm Blended eCPI thực tế như thế nào?',
      summary: 'Cơ chế thuật toán Store đẩy Top BXH & Đề xuất (Similar Apps) khi tốc độ cài đặt trả phí tăng cao giúp hạ giá thành bình quân.',
      questionDetail: 'Paid CPI tại Mỹ của app mình là $1.10, LTV D30 khoảng $1.05 (Paid ROAS 95%), nhưng sếp vẫn cho scale tiếp. Làm sao chiến dịch 95% Paid ROAS lại có lãi thực sự cho Studio?',
      rootCauseTitle: 'Hiệu Ứng Đòn Bẩy Thuật Toán Store (Velocity Multiplier)',
      rootCausePoints: [
        'Khi Paid UA đổ lượng cài lớn liên tục, Google Play / App Store đánh giá app đang thịnh hành và tự đẩy app vào mục Đề xuất (Similar Apps) & Top Free Charts.',
        'Nếu 1,000 Paid Installs kéo thêm 350 Organic Installs miễn phí (`K-Factor = 0.35`), Blended eCPI thực tế rớt từ $1.10 xuống còn `$1,100 / 1,350 = $0.81` → Blended ROAS vọt lên ~129%.',
      ],
      acceptedAnswerIntro: 'Cách đo và tận dụng tối đa sức kéo cộng hưởng giữa Paid UA và ASO:',
      steps: [
        {
          title: 'Đo K-Factor theo từng quốc gia khi tăng giảm ngân sách',
          detail: 'So sánh đường Organic nền trước khi chạy Ads và mức Organic tăng thêm tương ứng theo từng nhịp tăng Paid Spend.',
          formulaOrCode: 'Blended eCPI = Tong_Spend / (Paid_Installs + Organic_Installs)\nK-Factor = Organic_tang_them / Paid_Installs',
        },
        {
          title: 'Chuẩn bị xong bộ từ khóa ASO trước khi đổ tiền scale lớn',
          detail: 'Sức đẩy của lượng tải chỉ giúp leo Top nhanh trên các từ khóa đã tối ưu sẵn trong App Title và Short Description.',
        },
        {
          title: 'Giữ điểm đánh giá Store >= 4.3 sao bằng Rate Popup đúng thời điểm',
          detail: 'Mời người dùng đánh giá ngay sau khi họ hoàn thành xong kết quả tốt đẹp trong app.',
        },
      ],
      avoidMistakes: [
        'Lấy lý do "kéo Organic" để bào chữa cho các chiến dịch có Paid ROAS quá thấp (< 50–60%).',
      ],
    },
  },
  {
    slug: 'ua-fresher-portfolio-interview-checklist',
    category: 'monetization-pnl',
    level: 'fresher',
    votes: 224,
    viewsLabel: '21.3k',
    updatedAt: '2026-12-04',
    tags: ['interview-prep', 'fresher-ua', 'junior-ua', 'portfolio', 'metrics-cheat-sheet'],
    relatedLessonId: 'M5.EXAM',
    relatedTab: 'ua-academy',
    en: {
      title: 'UA Marketing Technical Interview Prep: 10 real metrics & troubleshooting scenarios recruiters test most',
      summary: 'Complete cheat sheet of formulas (IPM, CPI, ROAS, ARPDAU, eCPM) plus exact reasoning recruiters look for in Fresher & Junior UA interviews.',
      questionDetail: 'I have an interview next week for a Fresher / Junior User Acquisition position at a mobile app & game studio. What exact math questions and live campaign scenarios do Lead UAs test?',
      rootCauseTitle: 'What Studio Leads Actually Grade in Interviews',
      rootCausePoints: [
        'Fluency connecting Funnel Math (`CPI = CPM / (CTR * CVR * 1000)`) — memorizing definitions without calculating fast fails technical rounds.',
        'Structured root-cause diagnosis: separating Creative failure (CTR) vs Store failure (CVR) vs Product failure (D1/Show Rate) vs Auction price (CPM/tCPI).',
      ],
      acceptedAnswerIntro: 'Master these 4 core pillars before stepping into your Studio technical test:',
      steps: [
        {
          title: 'Pillar 1 — Memorize the 6 Non-Negotiable Equations',
          detail: 'Drill mental math on Impressions, Clicks, Installs, Spend, and Revenue tables.',
          formulaOrCode: 'CTR = Clicks / Impr | Store CVR = Installs / Clicks\nIPM = (Installs / Impr) * 1000 = CTR * CVR * 1000\nCPI = Spend / Installs = CPM / IPM\nROAS(Dn) = LTV(Dn) / CPI',
        },
        {
          title: 'Pillar 2 — Know Monetization & AdMob Formats Cold',
          detail: 'Explain Banner, Native, Interstitial, Rewarded Video, Rewarded Interstitial, App Open + Match Rate vs Show Rate vs eCPM.',
        },
        {
          title: 'Pillar 3 — Explain MMP Attribution & iOS SKAN Clearly',
          detail: 'Why Google Ads & Meta overcount without Adjust/AppsFlyer Last-Touch deduplication, and why iOS SKAN has 24–72h lag.',
        },
        {
          title: 'Pillar 4 — Bring 2 Practice Deliverables in Your Portfolio',
          detail: 'Use our 1:1 Simulators & Lesson Deliverable Templates to show: (1) a Google AC/Meta Launch Plan + Creative Brief, and (2) an ASO Keyword Opportunity Sheet.',
        },
      ],
      avoidMistakes: [
        'Confusing CPM (media cost paid to buy 1,000 ad views) with eCPM (ad revenue earned inside your app per 1,000 views).',
        'Claiming you would double budget overnight when a test campaign hits good ROAS.',
      ],
    },
    vi: {
      title: 'Tổng ôn phỏng vấn UA Marketing (Fresher & Junior): 10 câu hỏi toán học & tình huống bắt bệnh kinh điển',
      summary: 'Bộ công thức xương sống (IPM, CPI, ROAS, ARPDAU, eCPM) cùng tư duy bóc tách phễu giúp ghi điểm tuyệt đối trước Lead UA & Giám đốc Studio.',
      questionDetail: 'Tuần sau mình đi phỏng vấn vị trí Fresher / Junior User Acquisition tại một Mobile App Studio. Nhà tuyển dụng thường hỏi sâu những câu tính toán và xử lý sự cố nào nhất?',
      rootCauseTitle: 'Tiêu Chí Sát Hạch Thực Tế Của UA Lead / Hiring Manager',
      rootCausePoints: [
        'Khả năng tính nhanh & liên kết công thức (`CPI = CPM / IPM`) — đọc vẹt khái niệm mà không giải được bảng số thực tế thường bị loại ở vòng chuyên môn.',
        'Tư duy bóc tách gốc rễ vấn đề: lỗi ở Video (CTR) khác lỗi Store (CVR) khác lỗi Sản phẩm (D1 / Show Rate) và khác lỗi Đấu giá (CPM / tCPI).',
      ],
      acceptedAnswerIntro: 'Ôn chắc 4 trụ cột dưới đây trước buổi phỏng vấn chuyên môn:',
      steps: [
        {
          title: 'Trụ cột 1 — Nắm lòng 6 công thức toán học UA bất di bất dịch',
          detail: 'Luyện tính nhẩm nhanh trên các bảng số 5–10 cột để tính ra ngay chỉ số còn thiếu.',
          formulaOrCode: 'CTR = Clicks / Impr | Store CVR = Installs / Clicks\nIPM = (Installs / Impr) * 1000 = CTR_dec * CVR_dec * 1000\nCPI = Spend / Installs = CPM / IPM\nROAS(Dn) = LTV(Dn) / CPI',
        },
        {
          title: 'Trụ cột 2 — Phân biệt rành mạch 6 format AdMob & Match Rate vs Show Rate',
          detail: 'Không bao giờ nhầm lẫn giữa CPM (tiền bỏ ra mua hiển thị quảng cáo ngoài app) và eCPM (tiền kiếm được từ 1,000 lượt hiện quảng cáo trong app).',
        },
        {
          title: 'Trụ cột 3 — Hiểu rõ MMP (Adjust/AppsFlyer) & iOS SKAN 4.0',
          detail: 'Giải thích được luật Last-Touch chống trùng lặp đa kênh và độ trễ 24–72h của báo cáo SKAN.',
        },
        {
          title: 'Trụ cột 4 — Mang theo ấn phẩm thực hành (Portfolio) làm đòn bẩy',
          detail: 'Sử dụng các mẫu Deliverable ngay trong Học viện: (1) Bảng kế hoạch chạy Google AC + Brief Video 15s Hook 3s, (2) Bảng nghiên cứu ASO Title Gap.',
        },
      ],
      avoidMistakes: [
        'Nhầm IPM (Installs Per Mille) là số lượt hiển thị Impressions.',
        'Trả lời sẽ nhân 2–3 lần ngân sách ngay lập tức khi thấy camp ngày đầu có lãi.',
      ],
    },
  },
  {
    slug: 'google-play-pre-registration-campaign-launch',
    category: 'google-ads',
    level: 'junior',
    votes: 98,
    viewsLabel: '5.3k',
    updatedAt: '2026-11-19',
    tags: ['pre-registration', 'google-play', 'launch-plan', 'aso', 'day-1-spike'],
    relatedLessonId: '5.3',
    relatedTab: 'gads-sim',
    en: {
      title: 'How to run Google App Pre-Registration campaigns to trigger a massive Day-1 Store Chart spike?',
      summary: 'Reserve 10% launch budget up to 30–60 days before release, add Pre-registration reward incentives, and capture auto-install momentum at launch.',
      questionDetail: 'When should we turn on Google Play Console Pre-registration and Google AC for Pre-Registration, and what conversion rate from pre-register to Day-1 install is normal?',
      rootCauseTitle: 'Cold Launch Without Pre-Reg Loses Initial Store Algorithmic Boost',
      rootCausePoints: [
        'Pre-registered Android users automatically receive store installation prompts (or auto-install if enabled) within the first 24 hours of public launch.',
        'Running Pre-reg 14–45 days ahead stacks day-one download velocity to climb Top New Free charts organically.',
      ],
      acceptedAnswerIntro: 'Follow the 3-step Google Play Pre-Registration blueprint:',
      steps: [
        {
          title: 'Enable Google Play Pre-registration + In-App Launch Reward',
          detail: 'Configuring a free Day-1 starter reward / VIP unlock boosts pre-registration Store CVR by 25–40%.',
        },
        {
          title: 'Allocate ~10% of Launch Marketing Budget via Google AC Pre-Registration',
          detail: 'Focus heavily on cost-efficient Tier 2/3 or high-affinity core markets first; typical Pre-reg-to-Install conversion lands around 20–45% depending on wait duration.',
        },
        {
          title: 'Keep pre-registration window under 30–45 days',
          detail: 'Wait times exceeding 90 days cause user intent decay and lower Day-1 install realization.',
        },
      ],
      avoidMistakes: [
        'Leaving Pre-registration open for 6+ months with zero store updates.',
      ],
    },
    vi: {
      title: 'Cách chạy chiến dịch Đăng ký trước (Google Play Pre-Registration) tạo cú nổ Top BXH ngay ngày đầu ra mắt?',
      summary: 'Dành 10% ngân sách Pre-launch trước 2–6 tuần, tặng thưởng độc quyền Day-1 và kích hoạt tự động cài đặt tạo xung lực Organic.',
      questionDetail: 'Khi nào nên mở chiến dịch Google App Pre-Registration và tỷ lệ chuyển đổi từ người đăng ký trước sang lượt cài đặt thật ngày ra mắt khoảng bao nhiêu?',
      rootCauseTitle: 'Lợi Thế Thuật Toán Khi Tạo Đột Biến Tải Trong 24 Giờ Đầu',
      rootCausePoints: [
        'Khi ấn nút Release chính thức, Google Play gửi thông báo hoặc tự động tải app cho hàng chục nghìn người đã đăng ký trước cùng lúc.',
        'Lượng cài dồn trong 24h đầu kích hoạt thuật toán New & Trending đẩy thứ hạng tự nhiên ngay tức khắc.',
      ],
      acceptedAnswerIntro: 'Áp dụng công thức Pre-Registration 3 bước chuẩn Studio:',
      steps: [
        {
          title: 'Bật Pre-Registration Reward trên Google Play Console',
          detail: 'Tặng gói quà mở đầu miễn phí (tính năng Pro thử / vật phẩm game) giúp tăng 25–40% tỷ lệ bấm Đăng ký trước.',
        },
        {
          title: 'Trích 10% ngân sách tổng để chạy Google AC Pre-Registration trước 2–5 tuần',
          detail: 'Tỷ lệ thực tế từ người đăng ký sang tải app ngày đầu thường đạt 20–45%.',
        },
        {
          title: 'Không ngâm Pre-registration quá 60–90 ngày',
          detail: 'Thời gian chờ quá dài khiến người dùng quên mất app và tỷ lệ hủy/bỏ qua thông báo tăng cao.',
        },
      ],
      avoidMistakes: [
        'Mở Pre-registration sớm nửa năm làm nguội hết tệp khách hàng quan tâm.',
      ],
    },
  },
  {
    slug: 'mintegral-applovin-roas-campaign-optimization',
    category: 'monetization-pnl',
    level: 'advanced',
    votes: 134,
    viewsLabel: '7.2k',
    updatedAt: '2026-12-01',
    tags: ['applovin', 'mintegral', 'target-roas', 'playable-ads', 'sdk-ua'],
    relatedLessonId: '6.3',
    relatedTab: 'mmp-sim',
    en: {
      title: 'Scaling beyond Google & Meta: How to win on AppLovin & Mintegral Target ROAS campaigns?',
      summary: 'Combine high-CPM Video + Playable End-Card formats with full Ad Revenue postbacks and D7 ROAS bid targets.',
      questionDetail: 'Google Ads and Meta capped out on our utility/casual app at $1k/day. We opened AppLovin and Mintegral, but regular CPI campaigns lose money. What setup works on SDK networks?',
      rootCauseTitle: 'SDK Inventory Auction Requires D7/D0 ROAS Bidding + Playable/Interactive Assets',
      rootCausePoints: [
        'Flat-bid CPI campaigns on SDK networks buy the cheapest low-LTV interstitial impressions unless steered by Revenue/ROAS postbacks.',
        'Static banners fail on SDK full-screen Rewarded & Interstitial placements where playable/interactive end-cards dominate IPM.',
      ],
      acceptedAnswerIntro: 'Configure SDK UA like high-volume mobile publishers:',
      steps: [
        {
          title: 'Send All-Source Ad Revenue Postbacks (Not just attributed ones!)',
          detail: 'Configure Adjust / AppsFlyer to forward Impression-Level Revenue for ALL users so AppLovin/Mintegral Target ROAS models train cleanly across cohorts.',
        },
        {
          title: 'Pair 15s–30s Vertical/Landscape Video + Interactive End-Card / Playable',
          detail: 'Interactive end-cards typically boost SDK Network IPM by 30–60% over raw video alone.',
        },
        {
          title: 'Monitor Sub-publisher & Ad Type breakdown every 72h',
          detail: 'Adjust per-source bid multipliers (or blacklist low-D1 IDs) aggressively.',
        },
      ],
      avoidMistakes: [
        'Running unmonitored flat CPI campaigns with Target ROAS features disabled.',
      ],
    },
    vi: {
      title: 'Mở rộng ngoài Google & Meta: Cách chạy Target ROAS hiệu quả trên AppLovin và Mintegral?',
      summary: 'Kết hợp S2S Postback doanh thu đầy đủ, Video kèm Playable End-card tương tác và tinh chỉnh bid theo D7 ROAS trên SDK Ad Networks.',
      questionDetail: 'App mình chạy Google và Meta đã đụng trần quy mô ở mức $1k/ngày. Chuyển sang mở AppLovin và Mintegral chạy CPI thông thường thì lỗ. Cách setup nào mới có lãi trên mạng SDK?',
      rootCauseTitle: 'Mạng SDK Đấu Giá Toàn Màn Hình Cần Dữ Liệu ROAS & Định Dạng Tương Tác',
      rootCausePoints: [
        'Chạy CPI thuần trên SDK Networks rất dễ mua nhầm kho hiển thị kém chất lượng hoặc ít xem quảng cáo.',
        'Vị trí toàn màn hình Rewarded/Interstitial trên app đối tác đòi hỏi Video + Interactive End-Card hoặc Playable Ads để giữ IPM cạnh tranh.',
      ],
      acceptedAnswerIntro: 'Thiết lập 3 chuẩn mực khi lên chiến dịch AppLovin / Mintegral:',
      steps: [
        {
          title: 'Bật gửi đầy đủ Ad Revenue Postback trên MMP về AppLovin / Mintegral',
          detail: 'Đảm bảo chế độ chia sẻ dữ liệu doanh thu S2S luôn thông suốt để chạy chiến dịch **Target ROAS (D0/D7)** thay cho CPI thuần.',
        },
        {
          title: 'Đầu tư Video 15–30s kèm Interactive End-Card / Playable',
          detail: 'Cho phép người xem chạm thử tính năng/màn chơi ngay trên banner kết thúc giúp tăng IPM thêm 30–60%.',
        },
        {
          title: 'Tối ưu Bid Multiplier & Blacklist theo từng App nguồn mỗi 72h',
          detail: 'Tăng bid cho những game/app mang lại LTV cao và chặn thẳng tay nguồn có ROAS thấp.',
        },
      ],
      avoidMistakes: [
        'Chạy CPI giá rẻ không gắn Postback doanh thu hoặc thiếu Interactive End-Card.',
      ],
    },
  },
  {
    slug: 'rewarded-video-vs-interstitial-ecpm-balance',
    category: 'monetization-pnl',
    level: 'junior',
    votes: 119,
    viewsLabel: '6.6k',
    updatedAt: '2026-11-17',
    tags: ['admob', 'rewarded-video', 'interstitial', 'ecpm', 'retention'],
    relatedLessonId: '1.3',
    relatedTab: 'ua-academy',
    en: {
      title: 'Interstitial vs Rewarded Video vs App Open Ads: How to balance eCPM maximization without hurting D1/D7 Retention?',
      summary: 'Coordinated UA + Monetization placement architecture balancing early user delight, AdMob cooldown timers, and Tier-1 eCPM yields.',
      questionDetail: 'Our studio added more Interstitial triggers and ARPDAU rose 22%, but D1 Retention fell from 38% to 26%, breaking our Paid ROAS D7. What is the right balance?',
      rootCauseTitle: 'Over-Monetizing Cold D0 Sessions Kills Long-Term LTV',
      rootCausePoints: [
        'Interstitials are interruptive; aggressive triggers within the first 2 minutes drive 1-star reviews and instant uninstalls.',
        'Cutting D1 Retention from 38% to 26% shrinks cumulative D7/D30 sessions—lowering total LTV despite higher D0 ARPDAU.',
      ],
      acceptedAnswerIntro: 'Run controlled Retention-Adjusted LTV A/B experiments across placements:',
      steps: [
        {
          title: 'Use a "First-Session Grace Period" before showing heavy Interstitials',
          detail: 'Let new installs finish core onboarding and their 1st value moment smoothly before normal Interstitial cooldowns begin.',
        },
        {
          title: 'Shift heavy value behind Opt-In Rewarded Video',
          detail: 'Rewarded Video earns 1.5x–2.5x higher eCPM than Interstitials AND often improves session length because users choose to watch for extra perks/unlocks.',
        },
        {
          title: 'Measure LTV(D14) — not just ARPDAU(D0)!',
          detail: 'Only keep a stricter Interstitial timer if Cumulative D14 Ad Revenue per Cohort Install goes UP.',
        },
      ],
      avoidMistakes: [
        'Optimizing purely for D0 ARPDAU while ignoring D1/D7 cohort churn.',
      ],
    },
    vi: {
      title: 'Cân bằng Interstitial vs Rewarded Video vs App Open Ads để tăng eCPM mà không làm tụt D1/D7 Retention?',
      summary: 'Thiết kế khoảng nghỉ (Grace Period) cho phiên đầu D0, đẩy mạnh Rewarded tự nguyện (eCPM gấp đôi) và đo trên LTV D14 tích lũy.',
      questionDetail: 'Team Product vừa tăng tần suất Interstitial lên dày hơn, ARPDAU D0 tăng 22% nhưng D1 Retention tụt từ 38% xuống 26%, làm D7 ROAS âm hơn trước. Xử lý thế nào?',
      rootCauseTitle: 'Tối Ưu Quá Mức Ở Phiên Đầu Làm Gãy Vòng Đời LTV Dài Hạn',
      rootCausePoints: [
        'Interstitial là quảng cáo ngắt quãng bắt buộc; nhồi dày ngay 2 phút đầu làm user bực bội gỡ app hàng loạt.',
        'Tụt D1 Retention từ 38% xuống 26% làm mất hàng loạt ngày quay lại D2–D30 nên tổng LTV tích lũy thực ra giảm đi.',
      ],
      acceptedAnswerIntro: 'Đo hiệu quả đặt quảng cáo dựa trên LTV tích lũy (Cohort LTV) chứ không nhìn lẻ D0:',
      steps: [
        {
          title: 'Áp dụng "Khoảng thời gian ân hạn" cho phiên mở app đầu tiên (FTUE Grace Period)',
          detail: 'Hạn chế bật Interstitial ngay khi user mới làm quen app để giữ vững tỷ lệ D1 Retention.',
        },
        {
          title: 'Ưu tiên vị trí Rewarded Video tự nguyện tại các điểm nút giá trị',
          detail: 'Rewarded Video có giá eCPM cao hơn Interstitial gấp 1.5–2.5 lần và giúp giữ chân user lâu hơn vì họ chủ động xem để nhận tính năng VIP/lượt dùng thêm.',
        },
        {
          title: 'Chốt kết quả A/B test bằng Cumulative LTV D7/D14 trên từng Install',
          detail: 'Chỉ giữ cấu hình tăng quảng cáo nếu tổng tiền kiếm được trên 1 user đến D14 thực sự tăng ròng.',
        },
      ],
      avoidMistakes: [
        'Chạy theo mỗi số eCPM hoặc doanh thu Ngày 0 mà đánh đổi tỷ lệ gỡ app cao.',
      ],
    },
  },
  {
    slug: 'google-play-policy-impersonation-aso-audit',
    category: 'creative-aso',
    level: 'fresher',
    votes: 151,
    viewsLabel: '10.1k',
    updatedAt: '2026-11-23',
    tags: ['google-play-policy', 'aso', 'metadata', 'impersonation', 'compliance'],
    relatedLessonId: '5.2',
    relatedTab: 'aso',
    en: {
      title: 'Which ASO keywords trigger Google Play Store suspension for Impersonation or Metadata Violations?',
      summary: 'Safe keyword sanitation checklist: removing rival brand trademarks, deceptive "Best/#1" superlatives, and platform-mismatched terms.',
      questionDetail: 'We want to target high-search utility keywords in Google Play Title & Short Description, but some competitors put popular social platform names in their titles. Is that safe?',
      rootCauseTitle: 'Google Play Automated Review Flags Brand Trademarks & Repetitive Keyword Stuffing',
      rootCausePoints: [
        'Using third-party registered marks ("for YouTube", "WhatsApp", "TikTok", "CapCut") in App Title triggers instant Metadata/Impersonation rejections or strikes.',
        'Repeating a keyword 10–15 times in Long Description ("keyword stuffing") also triggers Metadata Policy blocks.',
      ],
      acceptedAnswerIntro: 'Follow strict Google Play Store compliance rules in every ASO update:',
      steps: [
        {
          title: 'Use descriptive generic utility phrases instead of Brand Names',
          detail: 'Use clean descriptors (`Short Video Saver`, `Document PDF Scanner`, `Charging Speed Meter`) verified free of trademark terms.',
        },
        {
          title: 'Eliminate forbidden Store Listing formatting',
          detail: 'Avoid claims of store performance ("#1 App", "Best in Play"), fake price tags ("Free for Today"), emojis in Title/Icon badges, and repetitive keyword lists.',
        },
        {
          title: 'Run Negative Filter Validation via our ASO Keyword Sniper',
          detail: 'Our built-in ASO Sniper engine automatically rejects Desktop/PC terms, Piracy words (`apk`, `mod`, `hack`), and high-risk Trademarks before you write metadata.',
        },
      ],
      avoidMistakes: [
        'Copying competitor trademark keywords just because an older legacy app temporarily slipped past review.',
      ],
    },
    vi: {
      title: 'Những lỗi từ khóa ASO nào khiến Google Play từ chối hoặc khóa app vì vi phạm Metadata & Impersonation?',
      summary: 'Checklist rà soát chính sách Google Play: loại bỏ thương hiệu bên thứ ba, cấm nhồi nhét từ khóa, cấm từ khóa khẳng định "#1/Best".',
      questionDetail: 'Mình thấy có vài đối thủ chèn tên mạng xã hội lớn vào tên app và mô tả để ăn tìm kiếm. App mới có nên học theo không và cần né những lỗi ASO nào?',
      rootCauseTitle: 'Google Play Quét Tự Động Rất Gắt Với Thương Hiệu Độc Quyền & Spam Từ Khóa',
      rootCausePoints: [
        'Chèn tên thương hiệu lớn (YouTube, TikTok, Instagram, WhatsApp, CapCut, Netflix...) vào Tiêu đề hoặc Icon rất dễ dính gậy Impersonation dẫn tới khóa app và liên đới tài khoản Console.',
        'Liệt kê danh sách từ khóa lặp đi lặp lại vô nghĩa trong Long Description hoặc gắn chữ "Best / #1 / Free Now" sẽ dính lỗi Metadata Policy.',
      ],
      acceptedAnswerIntro: 'Áp dụng quy chuẩn ASO sạch và bền vững cho toàn bộ hệ thống app Studio:',
      steps: [
        {
          title: 'Thay tên thương hiệu bằng cụm từ miêu tả hành động sạch',
          detail: 'Dùng từ khóa mô tả công dụng trực tiếp (`Short Video Saver`, `Charging Speed Meter`, `PDF Document Scanner`) có điểm Gap cao mà vẫn an toàn tuyệt đối.',
        },
        {
          title: 'Tuân thủ giới hạn Metadata: Title <= 30 ký tự, Short Description <= 80 ký tự',
          detail: 'Không chèn emoji, không viết hoa toàn bộ câu vô lý, không ghi giá khuyến mãi ảo hoặc huy hiệu "Top #1".',
        },
        {
          title: 'Dùng bộ lọc Negative Filter có sẵn trong công cụ ASO Sniper',
          detail: 'Hệ thống tự động loại bỏ toàn bộ từ khóa máy tính (PC/Windows), từ khóa tải lậu (APK/Mod) và danh sách thương hiệu nhạy cảm trước khi xuất Title.',
        },
      ],
      avoidMistakes: [
        'Bắt chước các app cũ lách luật nhét thương hiệu lớn dẫn tới bay màu toàn bộ tài khoản Developer.',
      ],
    },
  },
];

export function getKbArticleBySlug(slug: string): UaKbArticle | undefined {
  return UA_KB_ARTICLES.find((a) => a.slug === slug);
}

