import type { UaKbArticle } from './uaKnowledgeBaseTypes';

export const UA_KB_ARTICLES_PART3: UaKbArticle[] = [
  {
    slug: 'aso-localization-20-languages-metadata-trap',
    category: 'creative-aso',
    level: 'fresher',
    votes: 134,
    viewsLabel: '9.1k',
    updatedAt: '2026-12-08',
    tags: ['aso', 'localization', 'google-play', 'app-store', 'cvr'],
    relatedLessonId: '6.1',
    relatedTab: 'aso',
    en: {
      title: 'Does machine-translating my store listing into 20 languages help organic ASO or hurt CVR?',
      summary: 'Why literal Google Translate ruins keyword indexing and screenshot CVR in Japan, Korea, Germany, and Brazil—and how to localize properly.',
      questionDetail: 'Should I auto-translate my Google Play & App Store title, description, and screenshots into 20+ languages on Day 1 to capture worldwide organic installs?',
      rootCauseTitle: 'The Hidden Trap of Literal Machine Translation in ASO',
      rootCausePoints: [
        'Direct word-for-word translation misses the actual search slang users type (e.g., translating "PDF Scanner" literally instead of how Japanese/Korean users actually search).',
        'Awkward grammar on Screenshot #1 signals "low-quality spam app" to Tier 1 non-English users (DE, JP, KR, FR), dropping Store CVR by 15–30%.',
        'On iOS, cross-localization slots (e.g., Spanish MX indexing inside US) are wasted if filled with duplicate English keywords.',
      ],
      acceptedAnswerIntro: 'Localize by Revenue Tier rather than blindly translating 30 languages at once:',
      steps: [
        {
          title: 'Tier-1 Priority Localization (Cultural + Keyword Research): EN-US, JP, KR, DE, FR, ES, PT-BR',
          detail: 'Run native keyword research in AppStore Spy / SensorTower per country first, then localize Title + Short Desc + First 3 Screenshots using native phrasing.',
        },
        {
          title: 'Exploit iOS Cross-Localization Free Keyword Slots',
          detail: 'In the US App Store, Apple indexes BOTH `English (US)` AND `Spanish (Mexico)` metadata—giving you 2x free title/subtitle/keyword slots for US traffic!',
        },
        {
          title: 'Keep Remaining Languages Clean (Metadata Only First)',
          detail: 'For Tier 3 markets (ID, VN, TH, TR, HI), localize metadata cleanly with verified top search terms and check Store Listing Conversion Rate by country in Play Console after 14 days.',
        },
      ],
      avoidMistakes: [
        'Repeating the exact same English keywords inside Spanish (MX) iOS keyword fields (zero extra indexing value).',
        'Leaving English UI screenshots with broken overflow machine-translated captions in German or Japanese.',
      ],
    },
    vi: {
      title: 'Dịch trang Store sang 20 ngôn ngữ bằng công cụ dịch máy có tăng Organic ASO hay làm tụt CVR?',
      summary: 'Tại sao dịch từng chữ làm hỏng từ khóa tìm kiếm tại Nhật, Hàn, Đức, Brazil và chiến lược bản địa hóa theo nhóm thị trường chuẩn Studio.',
      questionDetail: 'Mình có nên dùng dịch tự động dịch Tiêu đề, Mô tả và ảnh chụp Google Play / App Store sang 20+ ngôn ngữ ngay ngày đầu để ăn thêm lượt tải tự nhiên không?',
      rootCauseTitle: 'Cái Bẫy Của Dịch Máy Ngây Ngô Trong ASO',
      rootCausePoints: [
        'Dịch sát nghĩa bỏ lỡ hoàn toàn từ khóa người bản địa thực sự gõ tìm (đặc biệt tại Nhật, Hàn, Trung, Đức).',
        'Câu chữ ngô nghê ngay trên Screenshot #1 khiến người dùng Tier 1 đánh giá là "app rác", làm tụt CVR trang Store 15–30%.',
        'Trên iOS, nhiều người bỏ phí các ô ngôn ngữ hỗ trợ chéo (Cross-localization) như `Spanish (Mexico)` để nhân đôi từ khóa cho thị trường Mỹ.',
      ],
      acceptedAnswerIntro: 'Hãy bản địa hóa theo thứ tự doanh thu thay vì dịch đại trà 30 thứ tiếng:',
      steps: [
        {
          title: 'Ưu tiên bản địa hóa kỹ (Keyword + Ảnh): EN-US, JP, KR, DE, FR, ES, PT-BR',
          detail: 'Nghiên cứu đúng bộ từ khóa người bản địa hay gõ trên AppStore Spy trước, sau đó mới viết Tiêu đề, Mô tả ngắn và 3 ảnh chụp đầu tiên tự nhiên.',
        },
        {
          title: 'Tận dụng ô Cross-Localization miễn phí trên App Store iOS',
          detail: 'Tại Mỹ, Apple lập chỉ mục đồng thời cả `English (US)` và `Spanish (Mexico)` — giúp bạn có thêm gấp đôi dung lượng từ khóa cho thị trường Mỹ.',
        },
        {
          title: 'Đo lường Store CVR theo từng quốc gia sau 14 ngày trong Play Console',
          detail: 'Nếu quốc gia nào dịch xong bị tụt CVR so với bản tiếng Anh gốc, hãy sửa ngay câu chữ trên 2 ảnh chụp đầu tiên.',
        },
      ],
      avoidMistakes: [
        'Lặp lại y hệt từ khóa tiếng Anh đã có ở US vào ô `Spanish (Mexico)` (không tăng thêm chỉ mục).',
        'Để chữ dịch tiếng Đức/Nga bị tràn khung, cắt chữ trên ảnh chụp màn hình.',
      ],
    },
  },
  {
    slug: 'ios-app-store-custom-product-pages-asa-setup',
    category: 'creative-aso',
    level: 'junior',
    votes: 126,
    viewsLabel: '7.4k',
    updatedAt: '2026-12-08',
    tags: ['apple-search-ads', 'cpp', 'ios-aso', 'cvr-optimization', 'competitor-keywords'],
    relatedLessonId: '6.2',
    relatedTab: 'aso',
    en: {
      title: 'How do I pair iOS Custom Product Pages (CPP) with Apple Search Ads competitor keywords to lift CVR?',
      summary: 'Align App Store Connect CPPs with exact-match ASA ad groups to raise Tap-to-Install CVR from 35% to 55%+ and cut Cost Per Acquisition.',
      questionDetail: 'Our Apple Search Ads Competitor campaign gets good Tap-Through Rate (TTR) but low Install Conversion Rate (~28%), making CPA too expensive. How can Custom Product Pages fix this?',
      rootCauseTitle: 'Why Competitor Keywords Convert Poorly on Default Product Pages',
      rootCausePoints: [
        'Users searching for a rival brand want confirmation that your app solves the exact same job faster, cleaner, or without a steep paywall.',
        'Sending competitor searchers to a generic default listing creates instant cognitive mismatch.',
      ],
      acceptedAnswerIntro: 'Build keyword-themed CPPs inside App Store Connect and bind them directly to ASA Ad Groups:',
      steps: [
        {
          title: 'Create 3–4 Thematic CPPs in App Store Connect (No New Binary Needed)',
          detail: 'Customize Screenshots #1–#3 for each core intent cluster (e.g., Feature A, Feature B, Fast/Free Alternative). Apple reviews CPPs independently without requiring a new app build.',
        },
        {
          title: 'Split ASA Campaigns by Exact Intent Cluster & Attach Matching CPP',
          detail: 'Inside Apple Search Ads -> Ad Group -> Creative -> Select the approved CPP matching those exact keywords.',
          formulaOrCode: 'ASA CPA = CPT / Store_CVR\nLifting CVR from 28% -> 40% via CPP cuts ASA CPA by 30% automatically!',
        },
        {
          title: 'Review CPP Performance in App Analytics -> Acquisition -> Custom Product Pages',
          detail: 'Check Conversion Rate AND Proceeds per Paying User per CPP after 500+ taps to keep only the highest-LTV visual variants.',
        },
      ],
      avoidMistakes: [
        'Mentioning a competitor’s trademarked brand name inside your CPP screenshot text (Apple will reject under Guideline 4.1 / IP policy).',
        'Attaching 1 CPP to a mixed Broad Match ad group with 50 unrelated keywords.',
      ],
    },
    vi: {
      title: 'Cách gắn Custom Product Pages (CPP) vào Apple Search Ads theo từng nhóm từ khóa để tăng CVR?',
      summary: 'Ghép đúng trang sản phẩm tùy chỉnh iOS với từng nhóm từ khóa Exact Match trên ASA để nâng CVR từ 28% lên 45%+ và kéo giảm CPA.',
      questionDetail: 'Chiến dịch Apple Search Ads đánh nhóm từ khóa đối thủ có tỷ lệ bấm (TTR) tốt nhưng tỷ lệ cài đặt (CVR) chỉ đạt ~28% khiến CPA quá đắt. Gắn Custom Product Pages xử lý thế nào?',
      rootCauseTitle: 'Tại Sao Từ Khóa Đối Thủ Có CVR Thấp Khi Đổ Về Trang Store Mặc Định',
      rootCausePoints: [
        'Người đang tìm tên đối thủ cần thấy ngay bằng chứng app của bạn giải quyết đúng nhu cầu đó nhanh hơn, gọn hơn hoặc dễ dùng hơn.',
        'Đẩy họ vào trang sản phẩm chung chung tạo độ vênh tâm lý và làm khách quay ra ngay.',
      ],
      acceptedAnswerIntro: 'Tạo CPP theo từng nhóm ý định tìm kiếm ngay trong App Store Connect (không cần nộp bản build app mới):',
      steps: [
        {
          title: 'Tạo 3–4 trang CPP chuyên đề trong App Store Connect',
          detail: 'Thiết kế riêng 3 ảnh Screenshot đầu tiên bám sát từng nhu cầu mũi nhọn (Tính năng A, Tính năng B, Giải pháp nhanh/nhẹ hơn). Apple duyệt CPP riêng không cần build lại app.',
        },
        {
          title: 'Tách nhóm quảng cáo ASA theo Exact Match và gắn đúng CPP tương ứng',
          detail: 'Trong Apple Search Ads -> Ad Group -> Creative -> chọn đúng trang CPP đã duyệt cho nhóm từ khóa đó.',
          formulaOrCode: 'ASA CPA = CPT / Store_CVR\nTăng CVR từ 28% -> 40% nhờ CPP sẽ giảm ngay 30% giá CPA!',
        },
        {
          title: 'Đo lường hiệu quả trong App Analytics -> Custom Product Pages',
          detail: 'Theo dõi đồng thời cả CVR và Doanh thu/User của từng trang CPP sau khi đạt trên 500 lượt chạm.',
        },
      ],
      avoidMistakes: [
        'Ghi trực tiếp tên thương hiệu đối thủ lên chữ ảnh Screenshot CPP (Apple từ chối vì vi phạm bản quyền nhãn hiệu).',
        'Gắn 1 trang CPP chuyên sâu cho nhóm Broad Match chứa 50 từ khóa thập cẩm.',
      ],
    },
  },
  {
    slug: 'google-play-rating-drop-after-update-recovery',
    category: 'creative-aso',
    level: 'fresher',
    votes: 145,
    viewsLabel: '10.1k',
    updatedAt: '2026-12-08',
    tags: ['google-play', 'star-rating', '1-star-recovery', 'in-app-review', 'cpi-spike'],
    relatedLessonId: '6.3',
    relatedTab: 'aso',
    en: {
      title: 'Our app dropped from 4.6★ to 3.9★ after a buggy update and Paid CPI jumped 30% — 7-day recovery SOP?',
      summary: 'Execute a rapid hotfix, staged rollout rollback, support reply blitz, and clean In-App Review velocity recovery to rebound above 4.5★.',
      questionDetail: 'Version 3.1 introduced a login/crash bug on Android 14 devices. Even though we fixed it 24 hours later, our store rating sank from 4.6★ to 3.9★ and Meta/Google CPI spiked +30%. How fast can we recover?',
      rootCauseTitle: 'Why Recent Ratings Hit Google Play Scores So Hard',
      rootCausePoints: [
        'Google Play weights recent ratings (especially from the past 30 days and the user’s device type) heavily over lifetime averages.',
        'Visible 1-star reviews pinned under "Most Relevant" destroy paid traffic trust on the store page.',
      ],
      acceptedAnswerIntro: 'Run this 7-day Emergency Rating Recovery SOP immediately:',
      steps: [
        {
          title: 'Day 1: Ship the verified hotfix (v3.1.1) and halt bad rollout tracks',
          detail: 'Use Staged Rollouts (5% -> 20% -> 50% -> 100%) on every future release so bugs never hit 100% of users simultaneously.',
        },
        {
          title: 'Day 1–3: Reply personally to EVERY recent 1–2 star review',
          detail: 'Notify each affected user directly: "Fixed in v3.1.1—please update and let us know!" Google emails the user your reply, and 15–25% update their review to 4–5★.',
        },
        {
          title: 'Day 2–7: Trigger native ReviewManager right after core success on v3.1.1',
          detail: 'Reset your In-App Review prompt cooldown for users who upgraded to the clean v3.1.1 build and just completed a core feature cleanly—fresh 5★ ratings quickly push old 1★ bugs down.',
        },
      ],
      avoidMistakes: [
        'Buying fake 5-star reviews to mask the drop (risks Google Play account termination).',
        'Scaling Paid UA aggressively while the store page still displays 3.8★ and angry top reviews.',
      ],
    },
    vi: {
      title: 'App tụt từ 4.6★ xuống 3.9★ sau bản update lỗi khiến CPI tăng 30% — SOP cứu điểm trong 7 ngày?',
      summary: 'Quy trình xử lý khủng hoảng điểm sao khẩn cấp: tung hotfix, phản hồi 100% đánh giá 1 sao và kéo lại review 5 sao tự nhiên đúng luật.',
      questionDetail: 'Bản cập nhật 3.1 bị lỗi crash trên máy Android 14. Dù đã sửa sau 24h nhưng điểm trên Google Play tụt từ 4.6★ xuống 3.9★ làm CPI Meta/Google tăng vọt 30%. Làm sao kéo lại điểm nhanh nhất?',
      rootCauseTitle: 'Tại Sao Vài Chục Đánh Giá 1 Sao Mới Lại Kéo Tụt Điểm Nhanh Như Vậy',
      rootCausePoints: [
        'Google Play tính điểm hiển thị ưu tiên rất nặng các đánh giá mới nhất trong 30 ngày gần đây và theo từng dòng máy.',
        'Các bình luận 1 sao nổi lên ngay đầu mục "Liên quan nhất" làm người dùng từ quảng cáo thoát ngay trang Store.',
      ],
      acceptedAnswerIntro: 'Triển khai ngay quy trình cứu điểm 7 ngày chuẩn Studio:',
      steps: [
        {
          title: 'Ngày 1: Tung bản vá sạch lỗi (v3.1.1) và luôn dùng Staged Rollout về sau',
          detail: 'Từ lần sau luôn phát hành theo từng nấc 5% → 20% → 50% → 100% để chặn lỗi trước khi lan rộng.',
        },
        {
          title: 'Ngày 1–3: Phản hồi lịch sự 100% các đánh giá 1–2 sao gần nhất',
          detail: 'Báo rõ đã khắc phục triệt để trong bản v3.1.1 và mời họ cập nhật lại. Google sẽ gửi email thông báo phản hồi này, thường kéo được 15–25% người dùng sửa lên 4–5 sao.',
        },
        {
          title: 'Ngày 2–7: Kích hoạt lại In-App Review tự nhiên trên bản v3.1.1 sạch lỗi',
          detail: 'Cho phép hiện lại hộp thoại `ReviewManager` ngay sau khi người dùng trên bản v3.1.1 hoàn thành mượt tác vụ chính để đẩy nhanh lượng đánh giá 5 sao mới đè lên đánh giá cũ.',
        },
      ],
      avoidMistakes: [
        'Thuê dịch vụ buff review 5 sao ảo (cực dễ bị Google Play quét xóa app hoặc khóa tài khoản).',
        'Cố đẩy mạnh ngân sách Paid UA khi điểm sao vẫn đang dưới 4.0★.',
      ],
    },
  },
  {
    slug: 'ai-generated-ugc-ads-policy-rejection-fix',
    category: 'creative-aso',
    level: 'junior',
    votes: 119,
    viewsLabel: '8.2k',
    updatedAt: '2026-12-08',
    tags: ['ai-ugc', 'creative-policy', 'meta-ads', 'tiktok-ads', 'ad-rejection'],
    relatedLessonId: '4.1',
    relatedTab: 'tiktok-sim',
    en: {
      title: 'Why are my AI-generated UGC avatar ads getting rejected or throttled on Meta & TikTok?',
      summary: 'Pass Meta and TikTok AI creative policies cleanly by avoiding celebrity likenesses, robotic lip-sync, and deceptive before/after claims.',
      questionDetail: 'We started producing UGC hook videos using AI avatars and AI voiceovers to test faster, but half of them get flagged for "Misleading Claims", "Low-Quality Creative", or get terrible CPM on TikTok & Meta. What are the safe rules?',
      rootCauseTitle: '3 Policy & Algorithmic Triggers Against Raw AI-UGC Ads',
      rootCausePoints: [
        'Uncanny lip-sync or stiff static avatar framing triggers immediate scroll-past (< 15% Hook Rate) and negative user hides, causing Meta/TikTok to spike CPM.',
        'Using cloned celebrity voices, deepfake faces, or fake news-anchor formats violates Meta & TikTok Impersonation / Synthetic Media policies.',
        'Exaggerated claims (e.g., "Make $500/day playing", "Battery charges 10x faster magically") trigger automated ad rejection.',
      ],
      acceptedAnswerIntro: 'Use this Studio Hybrid AI-UGC formula to stay 100% policy-safe and beat human benchmarks:',
      steps: [
        {
          title: 'Limit AI Avatar Screen Time to the First 3–5 Seconds Only',
          detail: 'Switch rapidly from the AI hook into real, crisp 60fps screen recordings of your actual app UI solving the problem (70%+ real app footage).',
        },
        {
          title: 'Never Clone Real Celebrities, Fake Doctors, or News Anchors',
          detail: 'Use only licensed stock AI presenters or real team voiceovers, and turn on platform AI-content disclosure toggles when required by TikTok/Meta.',
        },
        {
          title: 'Keep Claims 100% Provable Inside the App',
          detail: 'Demonstrate genuine features (real scanning speed, real wattage readout, real flashlight brightness) instead of fabricated UI overlays.',
        },
      ],
      avoidMistakes: [
        'Letting an AI talking head monologue for 30 straight seconds without showing real app footage.',
        'Adding fake system popups ("iOS Virus Detected!") over AI narration.',
      ],
    },
    vi: {
      title: 'Video UGC tạo bằng AI bị Meta / TikTok từ chối duyệt hoặc bóp hiển thị — cách làm chuẩn an toàn?',
      summary: 'Công thức làm AI-UGC lai giao diện app thật vượt duyệt 100% chính sách Meta/TikTok và tránh tụt Hook Rate do khẩu hình giả.',
      questionDetail: 'Team mình dùng AI Avatar và giọng đọc AI làm video UGC để test nhanh hơn, nhưng một nửa bị đánh lỗi "Nội dung gây hiểu lầm" hoặc bị CPM cực đắt trên TikTok/Meta. Cách làm đúng là gì?',
      rootCauseTitle: '3 Nguyên Nhân Khiến Video AI-UGC Bị Phạt Hoặc Bóp Phân Phối',
      rootCausePoints: [
        'Khẩu hình cứng, đơ khiến người xem nhận ra ngay và lướt qua (Hook Rate < 15%) hoặc bấm ẩn quảng cáo, làm thuật toán phạt tăng CPM.',
        'Dùng khuôn mặt/giọng nói giống người nổi tiếng, giả dạng bác sĩ hoặc bản tin thời sự vi phạm chính sách Synthetic Media.',
        'Lời thoại phóng đại sai sự thật (như "Sạc đầy 100% trong 2 phút", "Kiếm $500/ngày") bị AI kiểm duyệt từ chối tự động.',
      ],
      acceptedAnswerIntro: 'Áp dụng công thức AI-UGC lai chuẩn Studio để vừa nhanh vừa an toàn:',
      steps: [
        {
          title: 'Chỉ để nhân vật AI xuất hiện 3–5 giây mở đầu (Hook)',
          detail: 'Chuyển cảnh nhanh sang quay màn hình app thật sắc nét 60fps (chiếm tối thiểu 70% thời lượng video) minh họa đúng tính năng thật.',
        },
        {
          title: 'Tuyệt đối không dùng hình ảnh/giọng người nổi tiếng hoặc giả bản tin',
          detail: 'Chỉ dùng nhân vật có bản quyền hợp lệ hoặc giọng thu âm tự nhiên, bật đánh dấu nội dung AI nếu nền tảng yêu cầu.',
        },
        {
          title: 'Mọi lời thoại và giao diện phải khớp 100% với app thật',
          detail: 'Hiển thị đúng trải nghiệm người dùng sẽ nhận được khi tải về thay vì ghép hiệu ứng giả.',
        },
      ],
      avoidMistakes: [
        'Để đầu nhân vật AI nói liên tục 30 giây mà không cắt cảnh sang giao diện app.',
        'Ghép thông báo cảnh báo lỗi hệ thống giả vào video AI.',
      ],
    },
  },
  {
    slug: 'admob-ad-serving-limit-invalid-traffic-fix',
    category: 'monetization-pnl',
    level: 'junior',
    votes: 192,
    viewsLabel: '16.8k',
    updatedAt: '2026-12-08',
    tags: ['admob', 'ad-serving-limit', 'invalid-traffic', 'ivt', 'mediation'],
    relatedLessonId: '7.1',
    relatedTab: 'ua-academy',
    en: {
      title: 'AdMob flagged "Ad serving has been limited" for Invalid Traffic while running Paid UA — how do we recover fast?',
      summary: 'Identify accidental ad clicks, bad sub-publishers, and missing Test Device IDs to lift Google AdMob ad limits in 2–4 weeks.',
      questionDetail: 'Right after we started scaling Paid UA on Android, AdMob hit our account with "Ad serving has been limited" (Invalid Traffic concerns) and match rate dropped to 5%. What caused this and how do we lift the limit?',
      rootCauseTitle: '4 Top Causes of AdMob Invalid Traffic Limits During Paid UA',
      rootCausePoints: [
        'Sudden traffic spike (5x–10x DAU jump in 48h) from cheap low-quality SDK/Display sources triggers AdMob’s automated IVT review.',
        'Accidental clicks (CTR > 8–12% on Banners/Native or Interstitials popping up right where users tap buttons).',
        'QA/Developer phones viewing or clicking live production Ad Unit IDs without registering Test Device IDs.',
        'Missing `app-ads.txt` on your developer domain (`https://yourdomain.com/app-ads.txt`).',
      ],
      acceptedAnswerIntro: 'You cannot manually appeal an AdMob Ad Limit—Google lifts it automatically once traffic quality cleans up. Execute these 4 fixes immediately:',
      steps: [
        {
          title: 'Audit Ad Unit CTR by Placement & Fix Accidental Click Layouts',
          detail: 'Check AdMob Reports -> Ad Unit CTR. Any Banner/Native with CTR > 5% or Interstitial > 10% has a UX trap. Add clear spacing around Banners and fire Interstitials ONLY at natural screen transitions (never mid-tap!).',
        },
        {
          title: 'Pause Low-Quality Non-SAN Traffic Sources Temporarily',
          detail: 'Keep clean traffic (Organic, Google AC, Meta AAA, Apple Search Ads) running while pausing shady affiliate/click-farm sub-publishers.',
        },
        {
          title: 'Verify app-ads.txt & Register All Studio Test Devices',
          detail: 'Confirm your `app-ads.txt` is crawled cleanly in AdMob, add every QA phone’s Advertising ID under AdMob Test Devices, and route overflow traffic through AppLovin MAX / Meta Audience Network mediation so revenue doesn’t drop to $0 during review.',
        },
      ],
      avoidMistakes: [
        'Creating a brand-new AdMob account to bypass the limit (causes permanent Google ban).',
        'Clicking your own ads to "verify if ads are showing again".',
      ],
    },
    vi: {
      title: 'AdMob báo "Ad serving has been limited" (Giới hạn quảng cáo) vì Invalid Traffic khi chạy Paid UA — cách gỡ nhanh?',
      summary: 'Rà soát ngay vị trí đặt quảng cáo dễ bấm nhầm, tạm dừng nguồn traffic kém chất lượng và dùng Mediation giữ doanh thu trong lúc chờ Google mở lại.',
      questionDetail: 'Ngay sau khi đẩy ngân sách Paid UA cho app Android, tài khoản AdMob dính thông báo "Giới hạn phân phối quảng cáo" (Invalid Traffic) làm Match Rate rơi về 5%. Nguyên nhân là gì và làm sao gỡ nhanh?',
      rootCauseTitle: '4 Nguyên Nhân Chính Gây Giới Hạn AdMob Khi Chạy Paid UA',
      rootCausePoints: [
        'Traffic tăng đột biến gấp 5–10 lần trong 48h từ các nguồn Display/SDK giá rẻ khiến hệ thống IVT của Google tự động bật chế độ kiểm tra.',
        'Tỷ lệ bấm nhầm (Accidental Clicks) quá cao do đặt Banner sát nút bấm hoặc bung Interstitial đột ngột đúng lúc người dùng đang chạm màn hình.',
        'Máy Dev/Tester mở hoặc bấm vào mã quảng cáo thật mà chưa đăng ký Test Device ID.',
        'Thiếu hoặc sai file `app-ads.txt` trên website nhà phát triển.',
      ],
      acceptedAnswerIntro: 'AdMob không có nút kháng cáo tay cho Ad Limit — hệ thống tự mở lại sau 2–4 tuần khi traffic sạch. Hãy xử lý ngay 3 bước:',
      steps: [
        {
          title: 'Soi CTR từng Ad Unit & sửa ngay bố cục dễ bấm nhầm',
          detail: 'Banner/Native có CTR > 5% hoặc Interstitial > 10% là dấu hiệu bấm nhầm nặng. Nới khoảng cách an toàn quanh Banner và chỉ hiện Interstitial ở điểm chuyển màn tự nhiên (không bung giữa lúc bấm).',
        },
        {
          title: 'Tạm tắt các nguồn traffic kém sạch, ưu tiên giữ Organic + Google/Meta',
          detail: 'Duy trì nguồn traffic sạch ổn định để thuật toán IVT xác nhận tỷ lệ tương tác tự nhiên bình thường.',
        },
        {
          title: 'Kiểm tra app-ads.txt, khai báo Test Devices & phân tải sang Mediation',
          detail: 'Đảm bảo file `app-ads.txt` xanh trên AdMob, thêm toàn bộ máy QA vào Test Devices, và chạy đa mạng qua AppLovin MAX (Mintegral, Pangle, Meta, Vungle) để không bị tụt doanh thu về $0 trong thời gian chờ gỡ.',
        },
      ],
      avoidMistakes: [
        'Lập tài khoản AdMob mới để né giới hạn (dễ bị khóa vĩnh viễn cả hệ thống).',
        'Tự bấm vào quảng cáo trên máy cá nhân để kiểm tra xem quảng cáo đã hiện lại chưa.',
      ],
    },
  },
  {
    slug: 'applovin-max-bidding-vs-waterfall-hybrid-setup',
    category: 'monetization-pnl',
    level: 'advanced',
    votes: 131,
    viewsLabel: '7.6k',
    updatedAt: '2026-12-08',
    tags: ['applovin-max', 'in-app-bidding', 'waterfall', 'ecpm', 'ad-mediation'],
    relatedLessonId: '7.1',
    relatedTab: 'ua-academy',
    en: {
      title: 'Should I use 100% In-App Bidding or Hybrid (Bidding + Waterfall) on AppLovin MAX to maximize eCPM?',
      summary: 'Run clean A/B Mediation tests on AppLovin MAX to see when pure bidding wins vs when adding 2–3 high-floor AdMob/Unity waterfall instances lifts ARPDAU.',
      questionDetail: 'Most networks now support In-App Bidding on AppLovin MAX. Is there still any benefit to adding manual Waterfall eCPM floor line items, or should we go 100% Bidding?',
      rootCauseTitle: 'Pure Bidding vs Hybrid Mediation Tradeoffs in 2026',
      rootCausePoints: [
        '100% In-App Bidding minimizes ad load latency, eliminates manual floor maintenance, and gives real-time auction competition.',
        'However, on top-tier GEOs (US, JP, KR) or specific formats (Rewarded/Interstitial), adding 1–2 high-floor traditional instances from AdMob or Unity can occasionally squeeze +3–7% extra eCPM.',
      ],
      acceptedAnswerIntro: 'Start 100% Bidding first, then test Hybrid strictly on your top 3 revenue GEOs:',
      steps: [
        {
          title: 'Connect 6–8 Major Bidders First (AppLovin, AdMob, Meta, Mintegral, Liftoff, Pangle, Unity, DT)',
          detail: 'Having strong bidder density guarantees competitive real-time auctions with near-100% fill rate and minimal latency.',
        },
        {
          title: 'Run a 14-Day Built-In MAX A/B Test Before Keeping Any Manual Waterfall Floors',
          detail: 'Test 50/50 traffic: Pure Bidding vs Bidding + 2 High-Floor AdMob/Unity instances in US/Tier 1. Keep Hybrid ONLY if ARPDAU beats Pure Bidding by >= 3% with no Show Rate drop.',
          formulaOrCode: 'Winner Criterion: Hybrid ARPDAU >= Pure Bidding ARPDAU x 1.03\nAND Ad Load Latency increase < 200ms',
        },
        {
          title: 'Audit Show Rate & Impression Latency After Every Waterfall Change',
          detail: 'Stacking 15 waterfall price calls slows ad loading so badly that users leave the screen before an ad finishes caching—destroying total Impressions/DAU.',
        },
      ],
      avoidMistakes: [
        'Maintaining a bloated 30-line manual waterfall across 50 countries (destroys Show Rate and engineering time).',
        'Judging mediation winners by eCPM alone instead of total ARPDAU (eCPM × Impressions/DAU).',
      ],
    },
    vi: {
      title: 'Nên dùng 100% In-App Bidding hay Hybrid (Bidding + Waterfall) trên AppLovin MAX để tối đa eCPM?',
      summary: 'Chạy A/B Test chuẩn trên MAX Mediation để tối ưu ARPDAU mà không làm tăng độ trễ tải quảng cáo hay tụt Show Rate.',
      questionDetail: 'Hiện đa số mạng quảng cáo đã hỗ trợ In-App Bidding trên AppLovin MAX. Có cần tạo thêm tầng giá sàn Waterfall thủ công nữa không hay chạy 100% Bidding là đủ?',
      rootCauseTitle: 'So Sánh Bidding Thuần Và Hybrid Mediation Năm 2026',
      rootCausePoints: [
        '100% Bidding giúp giảm tối đa độ trễ tải quảng cáo, tăng Show Rate và không tốn công chỉnh giá sàn tay hàng tuần.',
        'Tuy nhiên tại các thị trường doanh thu lớn nhất (Mỹ, Nhật, Hàn), thêm 1–2 tầng giá sàn cao (High-floor) của AdMob hoặc Unity đôi khi vắt thêm được +3–7% eCPM.',
      ],
      acceptedAnswerIntro: 'Hãy khởi đầu với 100% Bidding rồi chỉ A/B Test Hybrid ở Top 3 quốc gia mang về nhiều tiền nhất:',
      steps: [
        {
          title: 'Kết nối đầy đủ 6–8 mạng Bidding mạnh (AppLovin, AdMob, Meta, Mintegral, Liftoff, Pangle, Unity)',
          detail: 'Càng nhiều mạng đấu giá thời gian thực cùng lúc thì giá eCPM tự đẩy lên càng cao và tỷ lệ lấp đầy gần 100%.',
        },
        {
          title: 'Dùng công cụ A/B Test có sẵn trên MAX chạy 14 ngày trước khi giữ Waterfall',
          detail: 'Chia 50/50 traffic tại Mỹ/Tier 1: Bidding thuần vs Hybrid (+2 tầng High-floor). Chỉ giữ Hybrid nếu ARPDAU cao hơn ít nhất +3%.',
          formulaOrCode: 'Điều kiện chọn Hybrid: ARPDAU Hybrid >= ARPDAU Bidding x 1.03\nVÀ Show Rate không giảm',
        },
        {
          title: 'Luôn soi ARPDAU (không chỉ nhìn eCPM)',
          detail: 'Xếp quá nhiều tầng Waterfall (10–20 tầng) làm quảng cáo load chậm, người dùng thoát màn trước khi kịp hiện → eCPM tăng ảo nhưng tổng tiền ARPDAU lại giảm.',
        },
      ],
      avoidMistakes: [
        'Dựng hàng chục tầng Waterfall thủ công cho mọi quốc gia làm chậm app và rớt Show Rate.',
        'Chỉ nhìn chỉ số eCPM tăng mà bỏ qua tổng doanh thu trên mỗi DAU (ARPDAU).',
      ],
    },
  },
  {
    slug: 'ad-ecpm-drop-q1-january-ua-adjustment',
    category: 'monetization-pnl',
    level: 'fresher',
    votes: 152,
    viewsLabel: '10.8k',
    updatedAt: '2026-12-08',
    tags: ['ecpm-drop', 'q1-seasonality', 'roas-adjustment', 'iaa-monetization'],
    relatedLessonId: '7.2',
    relatedTab: 'ua-academy',
    en: {
      title: 'Why does global Ad eCPM drop 30–45% every January (Q1) and how should UA adjust bids?',
      summary: 'Prepare for Q1 post-holiday advertiser budget resets by recalibrating tCPI/tROAS targets early and leaning into lower January CPMs.',
      questionDetail: 'Right after December 26–January 1, our AdMob/MAX eCPM plunged by 38% across the US and Europe even though Retention and Impressions/DAU stayed identical. Is our mediation broken?',
      rootCauseTitle: 'Normal Annual Advertising Seasonality (Q4 Peak -> Q1 Reset)',
      rootCausePoints: [
        'Brand & e-commerce advertisers exhaust annual Q4 holiday budgets by Dec 25 and pause/reset spend in January, collapsing auction CPMs and ad eCPMs by 25–45%.',
        'Because your IAA LTV drops temporarily alongside eCPM, keeping December’s aggressive tCPI bids in January will cause negative ROAS.',
      ],
      acceptedAnswerIntro: 'Mediation is NOT broken—adjust your UA targets proactively for Q1:',
      steps: [
        {
          title: 'Recalculate Q1 Break-Even CPI Immediately Based on January ARPDAU',
          detail: 'Drop tCPI bids by 15–25% (or switch campaigns to tROAS so the algorithm auto-adjusts to lower ad revenue values).',
          formulaOrCode: 'Q1 Safe tCPI = Q4 tCPI x (Jan_ARPDAU / Dec_ARPDAU)\nBonus: Ad-buying CPMs also fall 20–30% in Jan—great time to buy high-LTV Subscription users!',
        },
        {
          title: 'Shift Mix Slightly Toward Subscription / IAP & Long-Tail Cohorts',
          detail: 'While IAA eCPM falls in January, buying CPMs on Meta/TikTok/Google ALSO drop 20–30%—making January one of the most profitable months of the year for Subscription & IAP apps!',
        },
        {
          title: 'Anticipate Recovery Curves in Late February -> Q2',
          detail: 'eCPM typically rebounds +10–15% in March and climbs steadily toward Q4—users acquired cheaply in January generate higher eCPM later in the year.',
        },
      ],
      avoidMistakes: [
        'Tearing apart your mediation waterfall or blaming developers for a normal January global eCPM drop.',
        'Leaving fixed December tCPI caps untouched throughout January on IAA-only apps.',
      ],
    },
    vi: {
      title: 'Tại sao sang Quý 1 (tháng 1–2) eCPM toàn cầu tụt 30–45% và team UA cần chỉnh Bid/ROAS thế nào?',
      summary: 'Hiểu đúng tính mùa vụ Q4 → Q1 của thị trường quảng cáo để hạ tCPI kịp thời cho app IAA và tận dụng CPM rẻ để scale app Subscription.',
      questionDetail: 'Vừa bước qua Tết Dương lịch tháng 1, eCPM trên AdMob/MAX ở Mỹ và Châu Âu giảm tới 38% dù Retention và số quảng cáo/DAU không hề giảm. Hệ thống Mediation có bị lỗi không?',
      rootCauseTitle: 'Chu Kỳ Mùa Vụ Quảng Cáo Toàn Cầu (Đỉnh Q4 → Đáy Q1)',
      rootCausePoints: [
        'Các nhãn hàng thương mại điện tử xả hết ngân sách mua sắm cuối năm vào 25/12 rồi tạm dừng để lập kế hoạch năm mới, làm giá đấu thầu eCPM toàn cầu rơi 25–45% trong tháng 1.',
        'Với app IAA thuần, LTV giảm theo eCPM nên nếu giữ nguyên giá thầu tCPI cao của tháng 12 sẽ bị chạy lỗ.',
      ],
      acceptedAnswerIntro: 'Mediation hoàn toàn bình thường — team UA cần điều chỉnh nhịp ngay đầu Quý 1:',
      steps: [
        {
          title: 'Tính lại trần tCPI Quý 1 ngay theo ARPDAU tháng 1',
          detail: 'Hạ tCPI khoảng 15–25% hoặc chạy tROAS để thuật toán tự hạ giá mua tương ứng với mức doanh thu quảng cáo giảm.',
          formulaOrCode: 'tCPI An Toàn Q1 = tCPI Q4 x (ARPDAU Tháng 1 / ARPDAU Tháng 12)\nLưu ý: Giá CPM mua quảng cáo tháng 1 cũng rẻ hơn 20–30%!',
        },
        {
          title: 'Đẩy mạnh ngân sách cho App Subscription / IAP trong tháng 1',
          detail: 'Vì giá mua quảng cáo CPM trên Meta/TikTok/Google tháng 1 rất rẻ nhưng giá gói Subscription không đổi, tháng 1 thường là tháng vàng để scale app Subscription!',
        },
        {
          title: 'Đón nhịp hồi phục eCPM từ cuối tháng 2 sang Quý 2',
          detail: 'Tệp người dùng mua được với giá rẻ trong tháng 1 sẽ tạo doanh thu tốt hơn khi eCPM hồi phục từ tháng 3 trở đi.',
        },
      ],
      avoidMistakes: [
        'Đập bỏ toàn bộ cấu hình Mediation đang chạy ổn chỉ vì biến động mùa vụ tháng 1.',
        'Giữ nguyên tCPI cao ngất của mùa Giáng sinh cho app IAA suốt tháng 1.',
      ],
    },
  },
  {
    slug: 'app-open-ad-frequency-capping-retention-impact',
    category: 'monetization-pnl',
    level: 'fresher',
    votes: 143,
    viewsLabel: '9.9k',
    updatedAt: '2026-12-08',
    tags: ['app-open-ad', 'interstitial', 'frequency-cap', 'retention', 'arpdau'],
    relatedLessonId: '7.1',
    relatedTab: 'ua-academy',
    en: {
      title: 'Aggressive App Open & Interstitial ads dropped our D1 Retention from 35% to 22% — how do we find the sweet spot?',
      summary: 'Balance ad frequency capping against cumulative D7/D30 LTV using Firebase Remote Config A/B tests instead of optimizing Day-0 ARPDAU blindly.',
      questionDetail: 'We turned on App Open Ads on every cold/warm resume and lowered Interstitial cooldown from 90s to 30s. Day-0 ARPDAU jumped +40%, but D1 Retention crashed from 35% to 22% and 1-star reviews exploded. What is the studio capping formula?',
      rootCauseTitle: 'The Short-Term ARPDAU Trap vs Cumulative LTV',
      rootCausePoints: [
        'Cumulative LTV = ARPDAU × Average Active Days. Boosting ARPDAU +30% while cutting lifetime active days by -50% actually REDUCES total LTV by -35%!',
        'Showing an App Open Ad on the user’s very first install open (Session 1) causes instant 15–20% bounce before they even see your app.',
      ],
      acceptedAnswerIntro: 'Apply these Studio Ad-Pressure Guardrails via Firebase Remote Config A/B testing:',
      steps: [
        {
          title: 'Zero Full-Screen Ads on Very First App Open (Session 1 Cold Start)',
          detail: 'Disable App Open Ad on `session_count == 1`. Start App Open Ads from Session 2 onward with a minimum 4–6 minute background-return cooldown.',
        },
        {
          title: 'Set Sensible Interstitial Cooldowns & Test 3 Variants via Remote Config',
          detail: 'Split users into 3 cohorts (e.g., 45s vs 75s vs 120s cooldown) and measure D7 Cumulative LTV—not D0 ARPDAU!',
          formulaOrCode: 'Cumulative D30 LTV = Sum(D0..D30 Retention_d x ARPDAU_d)\nBaseline Guardrail: Interstitial cap 60–90s | App Open warm-resume >= 4 min',
        },
        {
          title: 'Always Trigger Interstitials AFTER Value Delivery, Never Before',
          detail: 'Show the ad right after a scan completes, a video finishes saving, or a level ends—when user satisfaction peaks.',
        },
      ],
      avoidMistakes: [
        'Triggering an App Open Ad right after returning from a system permission dialog or file picker (users hate this!).',
        'Judging an ad-pressure test on Day-0 revenue alone without checking D7 Retention and 1-star review rate.',
      ],
    },
    vi: {
      title: 'Đặt App Open Ad & Interstitial quá dày làm D1 Retention tụt từ 35% xuống 22% — cân bằng thế nào?',
      summary: 'Công thức cân bằng ARPDAU × Số ngày hoạt động bằng Firebase Remote Config A/B test để tối đa LTV D30 thay vì ăn xổi D0.',
      questionDetail: 'Team mình bật App Open Ad mỗi lần quay lại app và giảm thời gian giãn cách Interstitial từ 90 giây xuống 30 giây. ARPDAU ngày 0 tăng 40% nhưng D1 Retention tụt từ 35% còn 22% và bị chửi 1 sao rất nhiều. Đặt giới hạn thế nào cho chuẩn?',
      rootCauseTitle: 'Cái Bẫy Ăn Xổi ARPDAU Ngày 0 Làm Giảm Tổng LTV',
      rootCausePoints: [
        'Tổng LTV = ARPDAU × Số ngày người dùng ở lại. Tăng ARPDAU thêm 30% nhưng làm giảm một nửa số ngày ở lại thì thực chất tổng LTV bị giảm mất 35%!',
        'Bắn App Open Ad ngay lần đầu tiên mở app (Session 1) làm mất ngay 15–20% người dùng trước khi họ kịp thấy màn hình chính.',
      ],
      acceptedAnswerIntro: 'Áp dụng bộ hàng rào tần suất quảng cáo chuẩn Studio qua Firebase Remote Config:',
      steps: [
        {
          title: 'Tắt hoàn toàn quảng cáo toàn màn hình ở lần mở đầu tiên (Session 1)',
          detail: 'Chỉ bắt đầu bật App Open Ad từ Session 2 trở đi và đặt ngưỡng quay lại từ nền tối thiểu 4–6 phút mới hiện lại.',
        },
        {
          title: 'Chạy A/B test 3 mức giãn cách Interstitial và đo theo LTV D7 tích lũy',
          detail: 'Chia 3 nhóm test (VD: 45s vs 75s vs 120s) trên Firebase Remote Config và chọn phương án có Tổng LTV D7 cao nhất, không chọn theo D0.',
          formulaOrCode: 'LTV D30 Tích Lũy = Tổng(Retention_ngày_d x ARPDAU_ngày_d)\nChuẩn an toàn: Giãn cách Interstitial 60–90s | App Open >= 4 phút',
        },
        {
          title: 'Chỉ hiện Interstitial SAU khi người dùng vừa hoàn thành tác vụ',
          detail: 'Bung quảng cáo ngay sau khi xuất xong file PDF, lưu xong ảnh hoặc qua màn — không chắn ngang trước khi họ nhận được giá trị.',
        },
      ],
      avoidMistakes: [
        'Để App Open Ad bung ra ngay khi người dùng vừa quay lại từ hộp thoại xin quyền Camera/Bộ nhớ của hệ điều hành.',
        'Đánh giá thắng thua chỉ sau 24h dựa trên doanh thu Ngày 0.',
      ],
    },
  },
  {
    slug: 'subscription-free-trial-cancel-rate-70-percent-fix',
    category: 'monetization-pnl',
    level: 'junior',
    votes: 137,
    viewsLabel: '8.6k',
    updatedAt: '2026-12-08',
    tags: ['subscription', 'free-trial', 'churn', 'paywall', 'revenuecat'],
    relatedLessonId: '1.2',
    relatedTab: 'ua-academy',
    en: {
      title: 'Our 3-day Free Trial cancel rate is 70% on iOS/Android — 5 proven fixes to lift Trial-to-Paid above 45%?',
      summary: 'Diagnose Day-0 habit formation, accidental trial starts, involuntary billing failures, and transparent reminder push flows.',
      questionDetail: '14% of users start our 3-day free trial on the onboarding paywall, which looks awesome, but 70% cancel before Day 3 bills (only 30% Trial-to-Paid). How do we fix this?',
      rootCauseTitle: 'Why 70% of Free Trial Users Cancel Within 24 Hours',
      rootCausePoints: [
        'Over-aggressive or confusing paywall copy causes accidental trials—users immediately open Apple/Google Settings and hit Cancel within 10 minutes.',
        'Zero Day-0/Day-1 product habit delivery: users unlock Pro, try nothing meaningful, and feel no reason to pay.',
        'Involuntary churn (declined cards / insufficient balance) accounts for 10–15% of failed renewals when Billing Grace Period is turned off.',
      ],
      acceptedAnswerIntro: 'Audit when cancellations happen (Hour 1 vs Day 2) and implement these 5 fixes:',
      steps: [
        {
          title: 'Check Hour-1 Cancel Share (Signals Misleading Paywall vs Weak Product)',
          detail: 'If > 50% of cancellations happen in the first 2 hours, your paywall feels deceptive or lacks clarity. Add a clear trial timeline + price transparency to attract intentional users.',
        },
        {
          title: 'Deliver a "Pro Magic Moment" Inside the First 3 Minutes After Trial Start',
          detail: 'Immediately guide new trialists through completing 1 signature Pro outcome (and save their project/data inside the app) so switching away feels costly.',
        },
        {
          title: 'Enable Billing Grace Period (16 Days) & Cancel-Offer Win-Backs',
          detail: 'Turn on Apple/Google Billing Grace Period + Account Hold to auto-recover failed cards (+5–8% paid lift), and show a 40%-off Annual win-back screen to users who canceled trial.',
        },
      ],
      avoidMistakes: [
        'Optimizing Meta/Google ads purely on `StartTrial` instead of `TrialConverted` once you have 50+ weekly conversions.',
        'Sending zero Day-1 / Day-2 onboarding push notifications showing unused Pro features.',
      ],
    },
    vi: {
      title: 'Tỷ lệ hủy Free Trial 3 ngày lên tới 70% trên iOS/Android — 5 cách nâng Trial-to-Paid lên 45%+?',
      summary: 'Phân biệt hủy ngay giờ đầu (do Paywall) với hủy ngày 2 (do sản phẩm), bật Billing Grace Period và tối ưu trải nghiệm 3 phút đầu sau khi bật Trial.',
      questionDetail: 'Có tới 14% người dùng bật dùng thử miễn phí 3 ngày ở màn Onboarding nhưng 70% lại bấm hủy trước khi trừ tiền (chỉ còn 30% trả tiền thật). Cách khắc phục thế nào?',
      rootCauseTitle: '3 Nguyên Nhân Khiến 70% Người Dùng Hủy Free Trial',
      rootCausePoints: [
        'Chữ trên Paywall gây hiểu nhầm khiến khách bấm nhầm Trial rồi vào Cài đặt bấm hủy ngay trong 10 phút đầu.',
        'Sau khi bật Trial, ứng dụng không dẫn dắt người dùng trải nghiệm ngay tính năng Pro đắt giá nhất.',
        'Lỗi thanh toán thẻ (thẻ hết tiền, từ chối giao dịch) chiếm 10–15% thất thoát nếu bạn quên bật Billing Grace Period.',
      ],
      acceptedAnswerIntro: 'Kiểm tra thời điểm hủy (Giờ 1 hay Ngày 2) và áp dụng ngay 3 giải pháp mũi nhọn:',
      steps: [
        {
          title: 'Soi tỷ lệ hủy trong 2 giờ đầu để phân biệt lỗi Paywall hay lỗi Sản phẩm',
          detail: 'Nếu > 50% hủy trong 2 giờ đầu, hãy viết lại Paywall minh bạch giá và timeline nhắc nhở để lọc đúng khách có nhu cầu thật.',
        },
        {
          title: 'Tạo khoảnh khắc "Pro Magic Moment" ngay trong 3 phút đầu bật Trial',
          detail: 'Dẫn thẳng người vừa bật Trial đi hoàn thành 1 kết quả giá trị cao (và lưu dữ liệu của họ trong app) để họ thấy rõ giá trị phải giữ gói.',
        },
        {
          title: 'Bật Billing Grace Period (16 ngày) & màn hình Win-back giảm giá khi hủy',
          detail: 'Bật tính năng gia hạn ân hạn trên App Store/Google Play để hệ thống tự thu lại thẻ lỗi (+5–8% doanh thu), đồng thời tặng ưu đãi giảm 40% gói Năm cho người vừa hủy Trial.',
        },
      ],
      avoidMistakes: [
        'Mãi chạy quảng cáo tối ưu sự kiện `StartTrial` thay vì chuyển sang `TrialConverted` (trả tiền thật).',
        'Không gửi thông báo hướng dẫn dùng tính năng Pro vào Ngày 1 và Ngày 2.',
      ],
    },
  },
  {
    slug: 'web2app-stripe-funnel-break-even-roas-math',
    category: 'monetization-pnl',
    level: 'advanced',
    votes: 118,
    viewsLabel: '6.8k',
    updatedAt: '2026-12-08',
    tags: ['web2app', 'stripe', 'unit-economics', 'break-even-roas', 'subscription'],
    relatedLessonId: '5.2',
    relatedTab: 'meta-sim',
    en: {
      title: 'Web2App Math: Stripe 3% fee + Web drop-off vs Apple/Google 15–30% fee — when does Web2App actually win?',
      summary: 'Compare true Net CPA and Net Margin between Direct Store UA and Web2App Stripe funnels using a clean break-even equation.',
      questionDetail: 'Everyone hypes Web2App to save the 30% App Store fee, yet our web landing page adds click drop-off so Web CPA is 25% higher than Direct App Store CPA. How do we calculate which funnel actually makes more net profit?',
      rootCauseTitle: 'Ignoring Net Margin vs Gross CPA Leads to Wrong Funnel Decisions',
      rootCausePoints: [
        'If your studio is under $1M/year revenue, Apple/Google Small Business Program fee is only 15% (not 30%), narrowing Stripe’s fee advantage to ~11.5 percentage points.',
        'At > $1M/year (30% fee), Stripe (~3.5% blended) saves 26.5 points—giving Web2App up to +37.8% higher net revenue per paid subscriber.',
      ],
      acceptedAnswerIntro: 'Plug your exact numbers into this Web2App Break-Even CPA Inequality:',
      steps: [
        {
          title: 'Calculate Max Tolerable Web2App CPA Premium',
          detail: 'Web2App wins purely on margin whenever your Web2App CPA premium is smaller than the Store Fee Savings ratio:',
          formulaOrCode: 'Net Revenue Ratio = (1 - Stripe_Fee) / (1 - Store_Fee)\nAt 30% Store Fee: 0.965 / 0.70 = 1.378x (Web2App wins if Web CPA < 1.37x App CPA)\nAt 15% Small Biz Fee: 0.965 / 0.85 = 1.135x (Web2App wins if Web CPA < 1.13x App CPA)',
        },
        {
          title: 'Factor In Renewal Retention & Cashflow Speed',
          detail: 'Web Stripe payouts settle in 2–7 days (vs Net-30/45 from Apple/Google!), drastically reducing working capital needs while scaling.',
        },
        {
          title: 'Run Both Funnels in Parallel When Possible',
          detail: 'Use Web2App on Meta/TikTok/Google Web Search (where CAPI excels) and Direct App Store UA on Apple Search Ads & Google AC.',
        },
      ],
      avoidMistakes: [
        'Forgetting Stripe chargeback fees, currency conversion fees (~1%), and Sales Tax/VAT compliance (use Paddle/Stripe Tax if selling globally).',
        'Assuming Web2App beats 15% Small Business Program automatically without optimizing checkout CVR.',
      ],
    },
    vi: {
      title: 'Toán học Web2App: Phí Stripe 3% + rớt trang đích vs Phí Apple/Google 15–30% — khi nào Web2App lời hơn?',
      summary: 'Công thức so sánh Net CPA & Biên lợi nhuận ròng giúp xác định chính xác ngưỡng Web2App thắng chạy cài app trực tiếp.',
      questionDetail: 'Nhiều người khuyên làm Web2App để né phí 30% của Store, nhưng khi mình test thì CPA trên web lại cao hơn chạy thẳng vào App Store 25% do rớt click trang đích. Tính thế nào để biết kênh nào lời hơn?',
      rootCauseTitle: 'Chỉ Nhìn Gross CPA Mà Quên Biên Lợi Nhuận Ròng',
      rootCausePoints: [
        'Nếu doanh thu dưới $1M/năm, gói Small Business của Apple/Google chỉ thu 15% (không phải 30%) — lợi thế phí của Stripe chỉ còn khoảng 11.5%.',
        'Khi vượt $1M/năm (phí 30%), Stripe (~3.5%) giúp giữ thêm tới +37.8% doanh thu ròng trên mỗi khách hàng trả tiền.',
      ],
      acceptedAnswerIntro: 'Thay số liệu thật của bạn vào bất đẳng thức hòa vốn Web2App dưới đây:',
      steps: [
        {
          title: 'Tính trần CPA tối đa chấp nhận được trên Web2App',
          detail: 'Web2App có lãi hơn chừng nào tỷ lệ đội CPA trên web còn thấp hơn tỷ lệ tiết kiệm phí Store:',
          formulaOrCode: 'Hệ số Lợi thế Ròng = (1 - Phí_Stripe) / (1 - Phí_Store)\nMức phí Store 30%: 0.965 / 0.70 = 1.378x (Web2App thắng nếu Web CPA < 1.37x App CPA)\nMức phí Small Biz 15%: 0.965 / 0.85 = 1.135x (Web2App thắng nếu Web CPA < 1.13x App CPA)',
        },
        {
          title: 'Cộng thêm lợi thế tốc độ xoay vòng vốn của Stripe',
          detail: 'Stripe trả tiền về sau 2–7 ngày (so với 30–45 ngày của Apple/Google), giúp xoay vòng ngân sách UA nhanh gấp nhiều lần.',
        },
        {
          title: 'Chạy song song cả 2 phễu theo đúng thế mạnh từng kênh',
          detail: 'Dùng Web2App cho Meta/TikTok/Google Web Search (đo CAPI chuẩn 100%) và giữ Direct App Store cho Apple Search Ads & Google AC.',
        },
      ],
      avoidMistakes: [
        'Quên tính phí chuyển đổi ngoại tệ, phí khiếu nại thẻ và thuế VAT toàn cầu (nên dùng Paddle hoặc Stripe Tax).',
        'Mặc định Web2App luôn rẻ hơn gói Small Business 15% khi chưa tối ưu trang thanh toán Apple Pay 1 chạm.',
      ],
    },
  },
  {
    slug: 'google-play-anr-crash-rate-bad-behavior-aso-penalty',
    category: 'creative-aso',
    level: 'fresher',
    votes: 139,
    viewsLabel: '9.2k',
    updatedAt: '2026-12-08',
    tags: ['android-vitals', 'anr', 'crash-rate', 'bad-behavior', 'google-play-aso'],
    relatedLessonId: '6.3',
    relatedTab: 'aso',
    en: {
      title: 'Our Android Vitals Crash / ANR rate crossed Google Play’s Bad Behavior threshold — how does it hit ASO & Paid CPI?',
      summary: 'Stay strictly below Google Play’s 1.09% Crash and 0.47% ANR thresholds to avoid organic visibility demotions and Play Store warning banners.',
      questionDetail: 'In Google Play Console -> Android Vitals, our User-Perceived ANR rate rose to 0.68% (above the 0.47% bad behavior threshold) right after adding 2 new ad mediation SDKs. Organic installs dropped 40% in 2 weeks. Are they connected?',
      rootCauseTitle: 'How Android Vitals Directly Penalizes ASO & Paid UA',
      rootCausePoints: [
        'Google Play explicitly demotes apps exceeding the overall Bad Behavior thresholds (User-Perceived Crash >= 1.09% or ANR >= 0.47%) across Play Search & Browse recommendations.',
        'On affected phone models, Google Play even shows a red warning banner ("Recent data from similar devices shows that this app may stop working") right on your store listing—crushing Paid Store CVR!',
        'Ad SDK initialization on the UI Main Thread is the #1 culprit behind sudden ANR spikes on budget Android devices.',
      ],
      acceptedAnswerIntro: 'Treat Bad Behavior alerts as a P0 UA emergency and fix in 3 steps:',
      steps: [
        {
          title: 'Check Android Vitals -> ANR & Crashes -> Group by SDK / Stack Trace',
          detail: 'Inspect the top 3 ANR clusters. In 70% of utility/casual apps, AdMob/MAX SDK initialization, WebView preloading, or synchronous SharedPreferences I/O on the Main Thread causes the freeze.',
          formulaOrCode: 'Google Play Overall Bad Behavior Limits:\nUser-Perceived Crash Rate: MUST stay < 1.09% (Per-device < 8%)\nUser-Perceived ANR Rate: MUST stay < 0.47% (Per-device < 8%)',
        },
        {
          title: 'Move Ad SDK Init & Heavy I/O Off the Main Thread + Update Adapters',
          detail: 'Enable AdMob `OPTIMIZE_INITIALIZATION` & `OPTIMIZE_AD_LOADING` manifest flags, update all mediation adapters, and shift database/file reads to background coroutines.',
        },
        {
          title: 'Roll Out Clean Fix & Monitor 28-Day Rolling Recovery',
          detail: 'Android Vitals uses a 28-day rolling window—once daily ANR falls below 0.30%, Play Store organic visibility rebounds steadily over 10–14 days.',
        },
      ],
      avoidMistakes: [
        'Ignoring a 0.6% ANR rate thinking "it’s less than 1%" — Google’s hard penalty line for ANR is 0.47%!',
        'Adding 10 unmaintained ad network adapters that bloat APK size and freeze low-RAM Android devices.',
      ],
    },
    vi: {
      title: 'Tỷ lệ Crash / ANR vượt ngưỡng Bad Behavior (1.09% / 0.47%) trên Android Vitals đánh tụt ASO & CPI ra sao?',
      summary: 'Giữ chặt tỷ lệ Crash dưới 1.09% và ANR dưới 0.47% để tránh bị Google Play hạ thứ hạng tìm kiếm và gắn cảnh báo đỏ ngay trên trang Store.',
      questionDetail: 'Trên Play Console -> Android Vitals, tỷ lệ ANR của app tăng lên 0.68% (vượt ngưỡng 0.47%) ngay sau khi thêm 2 SDK quảng cáo mới, kéo theo Organic tụt 40% trong 2 tuần. Có phải do ANR không?',
      rootCauseTitle: 'Cơ Chế Phạt Kép Của Google Play Khi Vượt Ngưỡng Bad Behavior',
      rootCausePoints: [
        'Google Play tự động hạ thứ hạng tìm kiếm & đề xuất đối với app vượt ngưỡng Bad Behavior (Crash >= 1.09% hoặc ANR >= 0.47%).',
        'Trên các dòng máy hay lỗi, Google Play còn hiện dòng cảnh báo đỏ ("Ứng dụng này có thể ngừng hoạt động trên thiết bị của bạn") ngay trang Store — đánh sập CVR của cả Paid UA.',
        'Khởi tạo SDK quảng cáo trên luồng chính (Main Thread) là thủ phạm số 1 gây tăng vọt ANR trên máy Android cấu hình thấp.',
      ],
      acceptedAnswerIntro: 'Xem lỗi Bad Behavior là sự cố khẩn cấp cấp P0 và xử lý ngay trong 3 bước:',
      steps: [
        {
          title: 'Soi top 3 cụm stack trace ANR trong Android Vitals',
          detail: 'Kiểm tra xem SDK quảng cáo, WebView hay thao tác đọc ghi file đồng bộ nào đang khóa Main Thread quá 5 giây.',
          formulaOrCode: 'Ngưỡng Bad Behavior của Google Play:\nCrash cảm nhận bởi người dùng: BẮT BUỘC < 1.09%\nANR cảm nhận bởi người dùng: BẮT BUỘC < 0.47%',
        },
        {
          title: 'Bật cờ tối ưu khởi tạo AdMob & chuyển I/O sang luồng nền',
          detail: 'Bật `OPTIMIZE_INITIALIZATION` và `OPTIMIZE_AD_LOADING` của Google Mobile Ads, cập nhật bản adapter Mediation mới nhất và đẩy tác vụ nặng sang Coroutine nền.',
        },
        {
          title: 'Theo dõi hồi phục trong khung trượt 28 ngày',
          detail: 'Khi ANR hàng ngày tụt xuống dưới 0.30%, điểm sức khỏe và lượng Organic trên Google Play sẽ phục hồi rõ sau 10–14 ngày.',
        },
      ],
      avoidMistakes: [
        'Chủ quan thấy ANR 0.6% tưởng là thấp (ngưỡng phạt cứng của Google cho ANR chỉ là 0.47%!).',
        'Nhồi quá nhiều adapter quảng cáo cũ kỹ làm treo máy Android RAM 3GB–4GB.',
      ],
    },
  },
  {
    slug: 'ua-cashflow-net-30-net-60-credit-line-planning',
    category: 'monetization-pnl',
    level: 'advanced',
    votes: 148,
    viewsLabel: '9.5k',
    updatedAt: '2026-12-08',
    tags: ['cashflow', 'working-capital', 'net-30', 'net-60', 'studio-pnl'],
    relatedLessonId: '7.2',
    relatedTab: 'ua-academy',
    en: {
      title: 'Our app hits 130% D30 ROAS yet we run out of cash scaling to $5,000/day — how do we calculate UA Working Capital?',
      summary: 'Solve the fatal Mobile Studio cashflow gap caused by instant Ad Spend billing vs Net-30 to Net-60 AdMob/Apple/Google payouts.',
      questionDetail: 'Our unit economics are super profitable (130% D30 ROAS), so we tried scaling from $500/day to $5,000/day—and suddenly ran out of bank cash before AdMob and Apple paid us. How do studios plan UA cashflow?',
      rootCauseTitle: 'Profitable ROAS != Positive Monthly Cashflow',
      rootCausePoints: [
        'Meta, Google, and TikTok charge your card immediately or weekly, while AdMob, AppLovin, Google Play, and Apple pay out 21–60 days after month-end.',
        'When scaling daily spend rapidly, your outgoing ad spend grows today while incoming store payouts still reflect last month’s smaller spend.',
      ],
      acceptedAnswerIntro: 'Model your Peak Cash Trough before increasing daily budgets:',
      steps: [
        {
          title: 'Calculate Exact Working Capital Required Before Scaling',
          detail: 'Multiply your planned daily spend by the true payout gap minus your ad-account credit terms:',
          formulaOrCode: 'Peak Working Capital = Daily_Spend x (Avg_Payout_Lag_Days - Ad_Credit_Days)\nExample: $5,000/day x (45 days AdMob/Store lag - 15 days card billing) = $150,000 cash needed!',
        },
        {
          title: 'Unlock Net-30 Monthly Invoicing on Google Ads & Meta',
          detail: 'Once your studio spends $5,000–$10,000+/month cleanly for 3 months, apply for Google/Meta Monthly Invoicing (Net-30 credit line) to cut required cash in half.',
        },
        {
          title: 'Accelerate Cash Cycle with D0/D7 Payback Products or Credit Facilities',
          detail: 'Pair Annual Subscriptions (fast D0 payback) or Web2App Stripe (2–7 day payouts) with IAA apps, or use dedicated non-dilutive UA receivable financing only when D30 ROAS is verified > 125%.',
        },
      ],
      avoidMistakes: [
        'Scaling 5x in one month without simulating the next 60 days of bank balance week-by-week.',
        'Letting credit cards decline mid-scaling—causing Google/Meta billing pauses that wipe out campaign learning.',
      ],
    },
    vi: {
      title: 'App đạt D30 ROAS 130% nhưng Studio vẫn đứt dòng tiền khi scale $5,000/ngày — tính vốn lưu động UA sao?',
      summary: 'Công thức tính hố sâu dòng tiền (Working Capital Gap) do độ trễ thanh toán Net-30/Net-60 của AdMob/Apple/Google so với lịch thu tiền thẻ Ads.',
      questionDetail: 'Chỉ số app rất lãi (D30 ROAS 130%) nên team đẩy ngân sách từ $500/ngày lên $5,000/ngày, nhưng chưa kịp nhận tiền từ AdMob và Apple thì tài khoản ngân hàng đã cạn. Tính vốn lưu động scale UA thế nào?',
      rootCauseTitle: 'ROAS Có Lãi Không Đồng Nghĩa Dòng Tiền Dương Ngay Lập Tức',
      rootCausePoints: [
        'Meta/Google/TikTok trừ tiền thẻ ngay lập tức hoặc theo tuần, trong khi AdMob, AppLovin, Apple và Google Play trả tiền chậm 21–60 ngày sau khi chốt tháng.',
        'Khi tăng tốc ngân sách mạnh, tiền chi Ads tăng theo quy mô tháng này nhưng tiền về ngân hàng vẫn đang là doanh thu từ quy mô nhỏ của 1–2 tháng trước.',
      ],
      acceptedAnswerIntro: 'Luôn tính trước Đáy Dòng Tiền (Peak Working Capital) trước khi nâng ngân sách:',
      steps: [
        {
          title: 'Áp dụng công thức tính Vốn Lưu Động UA bắt buộc',
          detail: 'Nhân ngân sách ngày mục tiêu với độ lệch số ngày chờ tiền về trừ đi số ngày nợ thẻ/invoice:',
          formulaOrCode: 'Vốn Lưu Động Cần Sẵn = Chi_Tiêu_Ngày x (Ngày_Chờ_Tiền_Store - Ngày_Trả_Chậm_Ads)\nVí dụ: $5,000/ngày x (45 ngày chờ AdMob/Store - 15 ngày thẻ) = Cần sẵn $150,000!',
        },
        {
          title: 'Xin mở hạn mức trả sau Monthly Invoicing (Net-30) trên Google & Meta',
          detail: 'Khi lịch sử chi tiêu sạch ổn định trên $5,000–$10,000/tháng, mở hạn mức trả sau Net-30 sẽ giảm ngay một nửa áp lực tiền mặt.',
        },
        {
          title: 'Kết hợp gói Năm / Web2App (Stripe trả 2–7 ngày) để rút ngắn chu kỳ tiền về',
          detail: 'Cân bằng danh mục giữa app IAA (tiền về chậm) với app Subscription/Web2App (tiền về nhanh) giúp dòng tiền tự nuôi tăng trưởng.',
        },
      ],
      avoidMistakes: [
        'Tăng ngân sách gấp 5 lần trong 1 tháng mà không lập bảng dự báo dòng tiền từng tuần cho 60 ngày tới.',
        'Để thẻ thanh toán bị từ chối giữa lúc đang scale làm chiến dịch bị tạm ngưng và mất toàn bộ máy học.',
      ],
    },
  },
  {
    slug: 'multi-geo-tier-pricing-ppp-iap-subscription',
    category: 'monetization-pnl',
    level: 'junior',
    votes: 124,
    viewsLabel: '7.2k',
    updatedAt: '2026-12-08',
    tags: ['ppp-pricing', 'localization', 'iap', 'subscription', 'tier-2-3'],
    relatedLessonId: '1.2',
    relatedTab: 'ua-academy',
    en: {
      title: 'How does Purchasing Power Parity (PPP) pricing lift IAP & Subscription revenue in Tier 2/3 by 35–50%?',
      summary: 'Stop charging $9.99/week in Brazil, India, Vietnam, and Mexico—tier your Apple/Google pricing by local purchasing power to unlock profitable Tier 2/3 ROAS.',
      questionDetail: 'Our $39.99/year subscription converts great in the US (11% trial start), but in Brazil, Mexico, Indonesia, and Turkey conversion is under 0.8%. Should we lower prices in Tier 2/3?',
      rootCauseTitle: 'Why Flat USD Pricing Fails Outside Tier 1',
      rootCausePoints: [
        '$39.99 USD feels like 1 dinner in New York, but equals 10–15% of monthly disposable income in Brazil, India, or Vietnam.',
        'Apple and Google auto-convert USD directly by exchange rate (not local purchasing power), pricing out 95% of Tier 2/3 buyers.',
      ],
      acceptedAnswerIntro: 'Apply a 3-Tier PPP Pricing Matrix inside App Store Connect & Google Play Console:',
      steps: [
        {
          title: 'Segment Countries into 3 Purchasing Power Price Tiers',
          detail: 'Keep full price in Tier 1, apply 35–50% localized discounts in Tier 2, and 60–75% discounts in Tier 3:',
          formulaOrCode: 'Tier 1 (US, UK, CA, AU, CH, Nordics): 100% Base Price ($39.99/yr)\nTier 2 (JP, KR, EU-South, TW, MX, BR, PL): 50–65% ($19.99–$24.99/yr)\nTier 3 (IN, ID, VN, PH, TR, LATAM/Africa): 25–40% ($9.99–$14.99/yr)',
        },
        {
          title: 'Round to Clean Local Psychological Price Points',
          detail: 'Avoid ugly auto-converted numbers like `R$ 134.82` or `₫ 247,319`; set clean local anchors like `R$ 99.90` or `₫ 199,000`.',
        },
        {
          title: 'Verify Total Revenue Per Install (RPI) Uplift After 14 Days',
          detail: 'Even at 50% lower price, if Conversion Rate triples (0.8% -> 2.8%), your Tier 2/3 RPI jumps +75%—unlocking massive profitable Paid UA scale in Brazil, Mexico, and SEA!',
        },
      ],
      avoidMistakes: [
        'Pricing Turkey or Argentina too low (< $1/year) without VPN/region abuse checks on digital-currency IAPs.',
        'Cutting Tier 1 US/UK prices when testing—always keep Tier 1 full price.',
      ],
    },
    vi: {
      title: 'Định giá IAP & Subscription theo sức mua từng quốc gia (PPP) giúp tăng doanh thu Tier 2/3 lên 40% ra sao?',
      summary: 'Ngừng áp đồng giá $39.99/năm của Mỹ cho Brazil, Ấn Độ, Việt Nam — chia 3 tầng giá theo sức mua địa phương để mở khóa scale UA tại Tier 2/3.',
      questionDetail: 'Gói năm $39.99 của app bán rất chạy ở Mỹ (11% bật trial) nhưng sang Brazil, Mexico, Indonesia và Việt Nam tỷ lệ mua dưới 0.8%. Có nên hạ giá riêng cho các nước này không?',
      rootCauseTitle: 'Tại Sao Để Đồng Giá USD Giết Chết Chuyển Đổi Tại Tier 2/3',
      rootCausePoints: [
        '$39.99 ở Mỹ chỉ bằng 1 bữa ăn, nhưng ở Brazil, Ấn Độ hay Việt Nam lại bằng một khoản chi tiêu lớn trong tháng.',
        'Apple và Google mặc định quy đổi theo tỷ giá ngân hàng chứ KHÔNG theo sức mua thực tế (PPP), đẩy giá quá tầm với của 95% người dùng.',
      ],
      acceptedAnswerIntro: 'Thiết lập ngay Ma trận 3 Tầng Giá PPP trong App Store Connect & Google Play Console:',
      steps: [
        {
          title: 'Chia bảng giá sản phẩm theo 3 nhóm sức mua rõ rệt',
          detail: 'Giữ nguyên 100% giá ở Tier 1, giảm 35–50% ở Tier 2 và giảm 60–75% ở Tier 3:',
          formulaOrCode: 'Tier 1 (Mỹ, Anh, Canada, Úc, Bắc Âu): 100% Giá gốc ($39.99/năm)\nTier 2 (Nhật, Hàn, Nam Âu, Brazil, Mexico, Ba Lan): 50–65% ($19.99–$24.99)\nTier 3 (Ấn Độ, Indonesia, Việt Nam, Philippines, Thổ Nhĩ Kỳ): 25–40% ($9.99–$14.99)',
        },
        {
          title: 'Làm tròn số đẹp theo tâm lý tiền tệ bản địa',
          detail: 'Tránh các số lẻ xấu do đổi tỷ giá tự động như `₫247,319` hay `R$134.82`; sửa thành `₫199,000` hoặc `R$99.90`.',
        },
        {
          title: 'Kiểm chứng tăng trưởng Doanh thu / Install (RPI) sau 14 ngày',
          detail: 'Dù hạ giá 50%, nếu tỷ lệ mua tăng gấp 3 lần (từ 0.8% lên 2.8%) thì RPI vẫn tăng tới +75%, đủ sức mở rộng Paid UA có lãi cực lớn tại Brazil, Mexico và Đông Nam Á.',
        },
      ],
      avoidMistakes: [
        'Đặt giá quá thấp (< $1/năm) tại Thổ Nhĩ Kỳ/Argentina cho các gói xu game dễ bị lợi dụng đổi vùng mua lậu.',
        'Hạ nhầm giá tại thị trường Tier 1 (Mỹ/Anh/Úc).',
      ],
    },
  },
  {
    slug: 'google-play-pre-launch-report-warnings-ua-impact',
    category: 'google-ads',
    level: 'fresher',
    votes: 108,
    viewsLabel: '6.1k',
    updatedAt: '2026-12-08',
    tags: ['google-play', 'policy-compliance', 'data-safety', 'app-review', 'ua-launch'],
    relatedLessonId: '6.1',
    relatedTab: 'ua-academy',
    en: {
      title: 'Google Play rejected our update for Data Safety / Prominent Disclosure right during a live UA campaign — what should UA do?',
      summary: 'Protect campaign learning during Play Store rejections and align SDK data declarations (AdMob, Adjust, Firebase) with Google Play Data Safety.',
      questionDetail: 'We are spending $1,000/day on Google AC & Meta. Our latest app update got rejected for "Data Safety Mismatch" (Device IDs / App Activity not declared). Does this pause our live ads, and how do we fix it cleanly?',
      rootCauseTitle: 'Why SDK Upgrades Trigger Data Safety Rejections',
      rootCausePoints: [
        'AdMob, AppLovin MAX, Adjust, AppsFlyer, and Firebase all collect Device IDs (GAID), Crash Logs, and App Interactions by default.',
        'If your Play Console Data Safety form says "No data collected" or omits "Device or other IDs" / "Advertising or marketing", Google’s automated binary scanner rejects the release.',
        'While an update rejection does NOT pause live ads immediately, ignoring a Policy Enforcement deadline WILL remove the app from Google Play and zero all campaigns.',
      ],
      acceptedAnswerIntro: 'Fix the Play Console declaration cleanly without disrupting active UA campaigns:',
      steps: [
        {
          title: 'Keep Live UA Campaigns Running (Unless Play Flags Immediate Removal)',
          detail: 'An update rejection only blocks the new version—your existing live version remains downloadable and monetizable while you resubmit.',
        },
        {
          title: 'Declare All Standard UA & Monetization SDK Data Types Honestly',
          detail: 'In Play Console -> App Content -> Data Safety, declare: `Device or other IDs` (Advertising/Analytics), `App interactions` (Analytics/Advertising), `Crash logs & Diagnostics`, and `Purchase history` (if IAP/Sub exists), with HTTPS encryption enabled.',
        },
        {
          title: 'Match Your Privacy Policy URL 1:1 With Your Data Safety Form',
          detail: 'Ensure your public Privacy Policy explicitly names Google AdMob, Firebase, Adjust/AppsFlyer, and Google Play Billing with a clear account/data deletion contact.',
        },
      ],
      avoidMistakes: [
        'Checking "No, we do not collect any user data" on an app that ships AdMob + Firebase + MMP SDKs.',
        'Resubmitting the exact same Data Safety form without changing the mismatched SDK declaration.',
      ],
    },
    vi: {
      title: 'Google Play từ chối bản cập nhật vì lỗi Data Safety giữa lúc đang chạy UA — team UA cần xử lý thế nào?',
      summary: 'Giữ nguyên chiến dịch đang chạy không bị mất máy học, đồng thời khai báo khớp 100% SDK quảng cáo/MMP trong biểu mẫu An toàn dữ liệu.',
      questionDetail: 'App đang chạy $1,000/ngày trên Google AC và Meta thì bản cập nhật mới bị Google Play từ chối vì "Data Safety Mismatch" (chưa khai báo Device IDs / App Activity). Quảng cáo đang chạy có bị dừng không và sửa thế nào?',
      rootCauseTitle: 'Tại Sao Thêm SDK Quảng Cáo / MMP Hay Dính Lỗi Data Safety',
      rootCausePoints: [
        'AdMob, AppLovin MAX, Adjust, AppsFlyer và Firebase đều mặc định thu thập Device IDs (GAID), Crash Logs và App Interactions.',
        'Nếu biểu mẫu Data Safety trên Play Console khai "Không thu thập dữ liệu" hoặc thiếu mục "Device or other IDs", bot quét mã nguồn của Google sẽ từ chối ngay.',
        'Từ chối bản cập nhật KHÔNG làm dừng quảng cáo đang chạy ngay lập tức, nhưng để quá hạn xử lý cảnh báo sẽ bị gỡ app khỏi Store.',
      ],
      acceptedAnswerIntro: 'Xử lý gọn gàng trong 3 bước để không ảnh hưởng chiến dịch đang chạy:',
      steps: [
        {
          title: 'Giữ nguyên các chiến dịch Paid UA đang chạy ổn định',
          detail: 'Bản app cũ đang live vẫn tải và kiếm tiền bình thường trong lúc bạn sửa biểu mẫu và nộp lại bản mới.',
        },
        {
          title: 'Khai báo trung thực đầy đủ các loại dữ liệu của SDK UA & Mediation',
          detail: 'Trong Play Console -> Data Safety, tích chọn đúng: `Device or other IDs` (Quảng cáo/Phân tích), `App interactions`, `Crash logs & Diagnostics`, và `Purchase history` (nếu có IAP/Sub), tích mã hóa HTTPS.',
        },
        {
          title: 'Đối chiếu khớp 100% giữa trang Privacy Policy và biểu mẫu Data Safety',
          detail: 'Trang Privacy Policy công khai cần liệt kê rõ Google AdMob, Firebase, Adjust/AppsFlyer, Google Play Billing cùng email yêu cầu xóa dữ liệu.',
        },
      ],
      avoidMistakes: [
        'Tích chọn "Không thu thập dữ liệu người dùng" trên ứng dụng có gắn AdMob + Firebase + MMP.',
        'Nộp lại y hệt bản build cũ mà không cập nhật lại bảng khai báo Data Safety.',
      ],
    },
  },
  {
    slug: 'meta-ads-broad-vs-lookalike-targeting-2026',
    category: 'meta-tiktok',
    level: 'fresher',
    votes: 133,
    viewsLabel: '8.9k',
    updatedAt: '2026-12-08',
    tags: ['meta-ads', 'broad-targeting', 'lookalike', 'aaa', 'audience-strategy'],
    relatedLessonId: '4.1',
    relatedTab: 'meta-sim',
    en: {
      title: 'In 2026, does Lookalike (LAL 1%–5%) or Interest targeting still beat Broad Meta Advantage+ App Campaigns?',
      summary: 'Why Creative-led Broad targeting inside Meta AAA wins 85% of the time—and the only 2 edge cases where Lookalikes still add value.',
      questionDetail: 'Old UA tutorials recommend building 1% Purchase Lookalikes and stacking 5–10 Interest ad sets on Meta. Should we still do that in 2026 or go 100% Broad on Meta AAA?',
      rootCauseTitle: 'How Meta’s Andromeda / Advantage+ AI Changed Targeting',
      rootCausePoints: [
        'Restricting Meta to small 1% Lookalikes or narrow Interests artificially inflates CPM by 20–40% and caps scaling velocity.',
        'In 2026, your Creative hook + first-party optimization event (Purchase / Ad ROAS) acts as the real targeting signal—Meta’s AI automatically finds users identical to your best payers across the full country.',
      ],
      acceptedAnswerIntro: 'Default to 100% Broad AAA, and reserve Lookalikes strictly for 2 niche situations:',
      steps: [
        {
          title: 'Default Rule (85% of Spend): 100% Broad inside Meta AAA',
          detail: 'Target only Country + OS + Language (if localized) and feed high-diversity creatives + clean Value/Event postbacks.',
        },
        {
          title: 'Exception 1: Brand-New Niche B2B / Finance / Religious Apps with Cold Accounts',
          detail: 'If your pixel/app has < 50 historical conversions and a super specific audience (e.g., Quran Daily or niche professional tools), a 2–5% Value-Based Lookalike from an existing seed list can speed up initial Week-1 learning.',
        },
        {
          title: 'Exception 2: Re-Engagement / Win-Back Campaigns',
          detail: 'Use Custom Audiences (installed 30+ days ago, non-payers, or lapsed subscribers) separately when running dedicated re-engagement offers.',
        },
      ],
      avoidMistakes: [
        'Splitting a $100/day budget across 10 narrow Interest ad sets.',
        'Assuming Interest targeting protects you from bad creative—Meta ignores weak creative regardless of audience.',
      ],
    },
    vi: {
      title: 'Năm 2026 chạy tệp Lookalike (1%–5%) hay Sở thích (Interest) có còn thắng Broad Meta AAA không?',
      summary: 'Tại sao chạy Broad + Creative đa dạng trên Meta AAA thắng 85% trường hợp — và 2 ngoại lệ hiếm hoi vẫn nên dùng Lookalike.',
      questionDetail: 'Các tài liệu cũ hay dạy chia tệp Lookalike 1% người mua và tách 5–10 nhóm sở thích trên Meta. Năm 2026 có nên làm vậy nữa không hay chạy 100% Broad trên Meta AAA?',
      rootCauseTitle: 'Thuật Toán Meta Advantage+ Đã Thay Đổi Hoàn Toàn Cách Nhắm Mục Tiêu',
      rootCausePoints: [
        'Bóp tệp hẹp vào Lookalike 1% hoặc vài sở thích làm CPM đắt hơn 20–40% và rất nhanh chạm trần bão hòa.',
        'Năm 2026, chính nội dung Creative + sự kiện tối ưu (Purchase / Ad ROAS) là bộ lọc target mạnh nhất — AI của Meta tự quét toàn quốc để tìm người giống khách trả tiền nhất.',
      ],
      acceptedAnswerIntro: 'Mặc định chạy 100% Broad AAA, chỉ giữ Lookalike cho đúng 2 ngoại lệ:',
      steps: [
        {
          title: 'Quy tắc chuẩn (85% ngân sách): 100% Broad trong Meta AAA',
          detail: 'Chỉ chọn Quốc gia + Hệ điều hành + Ngôn ngữ (nếu cần), tập trung toàn lực vào chất lượng Creative và postback doanh thu sạch.',
        },
        {
          title: 'Ngoại lệ 1: App ngách quá đặc thù mới chạy tuần đầu (chưa đủ 50 chuyển đổi)',
          detail: 'Với các app có tệp rất riêng biệt (VD: ứng dụng tôn giáo, công cụ chuyên ngành) lúc tài khoản còn trắng dữ liệu, có thể mồi bằng Lookalike 2–5% trong 1–2 tuần đầu.',
        },
        {
          title: 'Ngoại lệ 2: Chiến dịch Re-engagement kéo lại khách cũ',
          detail: 'Dùng tệp Custom Audience (đã cài trên 30 ngày hoặc vừa hết hạn gói) để chạy ưu đãi quay lại riêng biệt.',
        },
      ],
      avoidMistakes: [
        'Xé lẻ ngân sách $100/ngày thành 10 nhóm sở thích nhỏ.',
        'Hy vọng target sở thích sâu sẽ cứu được một video Creative nhàm chán.',
      ],
    },
  },
  {
    slug: 'google-ac-ad-group-theme-segmentation-vs-single-group',
    category: 'google-ads',
    level: 'junior',
    votes: 117,
    viewsLabel: '6.7k',
    updatedAt: '2026-12-08',
    tags: ['google-ads', 'ad-group-structure', 'uac', 'asset-themes', 'scaling'],
    relatedLessonId: '3.1',
    relatedTab: 'gads-sim',
    en: {
      title: 'Should I put all assets into 1 Ad Group or split into 3–5 themed Ad Groups inside Google App Campaigns?',
      summary: 'Structure Google AC Ad Groups cleanly by distinct Creative Angle / Value Prop so Google pairs matching headlines, videos, and Custom Store Listings.',
      questionDetail: 'My utility app has 3 main features (PDF Scan, Sign Document, Convert to Word). Should I dump all 20 videos into 1 Ad Group or split them into 3 Ad Groups inside the same Google App Campaign?',
      rootCauseTitle: 'Why Mixing Unrelated Angles in 1 Ad Group Hurts Relevance',
      rootCausePoints: [
        'Google AC dynamically mixes ANY headline with ANY video inside the same Ad Group—putting "Sign PDF" text on a "Scan Receipt" video creates confusing ads and lower CTR.',
        'Conversely, creating 10 tiny Ad Groups on a $50/day budget fragments spend so half get zero impressions.',
      ],
      acceptedAnswerIntro: 'Follow the Studio Budget-to-Ad-Group Ratio Rule:',
      steps: [
        {
          title: 'Under $100/day Campaign Budget: Use 1–2 Focused Ad Groups Only',
          detail: 'Concentrate signal density on your top 1–2 strongest feature angles so the campaign exits learning rapidly.',
        },
        {
          title: '$150–$1,000+/day Budget: Split into 3–5 Distinct Themed Ad Groups',
          detail: 'Give each core angle its own Ad Group (e.g., `AG1_PDF_Scan`, `AG2_E_Sign`, `AG3_Photo_To_PDF`) with matching headlines, videos, images, AND a matching Google Play Custom Store Listing (CSL)!',
          formulaOrCode: 'Rule of Thumb: >= $50–$100/day per active Ad Group\n1 Ad Group = 1 Cohesive User Pain Point + Matching Headlines + Matching Videos + Matching CSL',
        },
        {
          title: 'Pause Only Ad Groups That Spend > 30x tCPI With Consistently Bad ROAS',
          detail: 'Let Google’s campaign-level budget allocation naturally push 70%+ spend to the highest-IPM themed Ad Group.',
        },
      ],
      avoidMistakes: [
        'Splitting Ad Groups by Asset Format (`AG_Videos_Only`, `AG_Images_Only`)—Google specifically recommends mixing all formats inside each thematic Ad Group.',
        'Creating 8 Ad Groups inside a $40/day campaign.',
      ],
    },
    vi: {
      title: 'Nên gom tất cả Asset vào 1 Ad Group hay tách 3–5 Ad Group theo chủ đề trong Google App Campaigns?',
      summary: 'Cách tách Ad Group theo từng góc tính năng để Google ghép đúng Headline khớp Video và gắn chuẩn Google Play Custom Store Listing (CSL).',
      questionDetail: 'App tiện ích của mình có 3 tính năng chính (Scan PDF, Ký tài liệu, Đổi sang Word). Nên đổ cả 20 video vào 1 Ad Group hay tách thành 3 Ad Group trong cùng 1 chiến dịch Google AC?',
      rootCauseTitle: 'Tại Sao Trộn Nhiều Góc Nội Dung Vào 1 Ad Group Làm Giảm CTR',
      rootCausePoints: [
        'Google AC tự động ghép ngẫu nhiên MỌI Headline với MỌI Video trong cùng 1 Ad Group — dễ sinh ra quảng cáo chữ viết "Ký PDF" nhưng video lại quay "Chụp hóa đơn".',
        'Ngược lại, chia 8–10 Ad Group trên ngân sách chỉ $50/ngày sẽ làm loãng dữ liệu, nhiều nhóm không có nổi lượt hiển thị.',
      ],
      acceptedAnswerIntro: 'Áp dụng quy tắc tỷ lệ Ngân sách / Số lượng Ad Group chuẩn Studio:',
      steps: [
        {
          title: 'Ngân sách dưới $100/ngày: Chỉ dùng 1–2 Ad Group tập trung nhất',
          detail: 'Dồn mật độ chuyển đổi cho 1–2 tính năng mũi nhọn nhất để chiến dịch học nhanh.',
        },
        {
          title: 'Ngân sách từ $150–$1,000+/ngày: Tách 3–5 Ad Group theo đúng chủ đề tính năng',
          detail: 'Mỗi tính năng 1 Ad Group riêng (`AG1_Scan_PDF`, `AG2_Ky_PDF`, `AG3_Anh_Sang_PDF`) có bộ Headline, Video, Ảnh và trang Google Play CSL đồng bộ 100%.',
          formulaOrCode: 'Quy tắc vàng: Tối thiểu $50–$100/ngày cho mỗi Ad Group hoạt động\n1 Ad Group = 1 Nỗi đau khách hàng + Headline khớp Video + Trang Store CSL tương ứng',
        },
        {
          title: 'Chỉ tắt Ad Group khi đã tiêu > 30x tCPI mà ROAS vẫn kém liên tục',
          detail: 'Để Google tự phân bổ phần lớn ngân sách về Ad Group có IPM và ROAS thắng cuộc.',
        },
      ],
      avoidMistakes: [
        'Tách Ad Group theo định dạng (`Nhóm chỉ Video`, `Nhóm chỉ Ảnh`) — ngược với thiết kế của Google AC.',
        'Mở 8 Ad Group trong một chiến dịch ngân sách $40/ngày.',
      ],
    },
  },
  {
    slug: 'mmp-reattribution-window-reengagement-setup',
    category: 'mmp-skan',
    level: 'advanced',
    votes: 103,
    viewsLabel: '5.8k',
    updatedAt: '2026-12-08',
    tags: ['reattribution', 'reengagement', 'adjust', 'appsflyer', 'inactivity-window'],
    relatedLessonId: '2.4',
    relatedTab: 'mmp-sim',
    en: {
      title: 'How should I set MMP Reattribution & Inactivity Windows so Retargeting doesn’t steal active users?',
      summary: 'Configure clean 7–14 day inactivity windows on Adjust/AppsFlyer so retargeting partners only claim genuinely churned users.',
      questionDetail: 'We started running retargeting campaigns for lapsed users, and suddenly the retargeting DSP claims 40% of our daily revenue—even though total app revenue barely increased. What MMP setting is wrong?',
      rootCauseTitle: 'Loose Reattribution Windows Let Retargeters Claim Active Users',
      rootCausePoints: [
        'If Inactivity Window is set to 0 days (or 24 hours), any active user who happens to see a retargeting banner and opens your app gets re-attributed to the DSP!',
        'Without an explicit Control / Holdout Ghost-Bid test, retargeting looks artificially profitable by taking credit for organic returning users.',
      ],
      acceptedAnswerIntro: 'Lock down your MMP Reattribution settings before spending on Retargeting:',
      steps: [
        {
          title: 'Set Inactivity Window to 7–14 Days Minimum (30 Days for Subscription Apps)',
          detail: 'In Adjust/AppsFlyer Partner Settings, require that a user has NOT opened the app for at least 7–14 consecutive days before a retargeting click can claim Reattribution.',
          formulaOrCode: 'Recommended Inactivity Window:\nGames / Daily Utilities: 7 – 14 days\nSubscription / Low-Frequency Tools: 14 – 30 days\nReattribution Click Window: 24h – 72h (View-Through OFF for DSPs)',
        },
        {
          title: 'Turn OFF View-Through Reattribution for Non-SAN Retargeting DSPs',
          detail: 'Allow only Click-Through Reattribution (24–72h) so impressions cannot steal organic returns.',
        },
        {
          title: 'Run an Incrementality Lift Test (90% Exposed vs 10% Holdout)',
          detail: 'Measure true incremental revenue uplift between exposed users and unexposed holdout users before scaling retargeting spend.',
        },
      ],
      avoidMistakes: [
        'Leaving Inactivity Window at 0 days on a retargeting DSP.',
        'Evaluating retargeting on raw attributed ROAS instead of Incremental Lift ROAS.',
      ],
    },
    vi: {
      title: 'Cấu hình cửa sổ Reattribution & Inactivity Window trên MMP thế nào để Retargeting không cướp user đang hoạt động?',
      summary: 'Đặt ngưỡng không hoạt động tối thiểu 7–14 ngày và tắt View-Through Reattribution để đo đúng doanh thu tăng thêm thật từ Retargeting.',
      questionDetail: 'Team mình mở chiến dịch Retargeting kéo lại người dùng cũ thì đối tác DSP báo nhận tới 40% doanh thu ngày, nhưng tổng doanh thu app gần như không tăng. Cấu hình MMP đang sai ở đâu?',
      rootCauseTitle: 'Cửa Sổ Reattribution Quá Lỏng Làm DSP Cướp Công User Đang Chơi Đều',
      rootCausePoints: [
        'Nếu đặt Inactivity Window (thời gian không mở app) = 0 hoặc 1 ngày, chỉ cần user đang dùng đều vô tình lướt qua banner rồi mở app là DSP tự động chiếm toàn bộ doanh thu của họ.',
        'Không chạy nhóm đối chứng (Holdout) khiến Retargeting trông có vẻ ROAS cực cao nhưng thực chất không tạo thêm tiền mới.',
      ],
      acceptedAnswerIntro: 'Khóa chặt 3 cấu hình MMP sau trước khi đẩy tiền chạy Retargeting:',
      steps: [
        {
          title: 'Đặt Inactivity Window tối thiểu 7–14 ngày (14–30 ngày với app ít mở)',
          detail: 'Chỉ cho phép ghi nhận Reattribution nếu người dùng thực sự đã KHÔNG mở app liên tục ít nhất 7–14 ngày.',
          formulaOrCode: 'Ngưỡng Inactivity chuẩn:\nGame / App mở hàng ngày: 7 – 14 ngày\nSubscription / Công cụ định kỳ: 14 – 30 ngày\nClick Window: 24h – 72h (TẮT View-Through cho DSP)',
        },
        {
          title: 'Tắt hoàn toàn View-Through Reattribution với các DSP ngoài',
          detail: 'Chỉ tính chuyển đổi theo Click thật trong 24–72 giờ để tránh chiếm công lượt mở tự nhiên.',
        },
        {
          title: 'Đo Incremental Lift (chia 90% chạy quảng cáo vs 10% nhóm đối chứng không chạy)',
          detail: 'Chỉ scale khi doanh thu ròng tăng thêm của nhóm chạy quảng cáo vượt rõ nhóm đối chứng.',
        },
      ],
      avoidMistakes: [
        'Để Inactivity Window = 0 ngày khi kết nối đối tác Retargeting.',
        'Đánh giá Retargeting theo ROAS ghi nhận thô mà không trừ đi tỷ lệ tự quay lại tự nhiên.',
      ],
    },
  },
  {
    slug: 'app-store-screenshot-design-mistakes-killing-cvr',
    category: 'creative-aso',
    level: 'fresher',
    votes: 151,
    viewsLabel: '11.0k',
    updatedAt: '2026-12-08',
    tags: ['screenshots', 'aso-design', 'store-cvr', 'google-play', 'app-store'],
    relatedLessonId: '6.2',
    relatedTab: 'aso',
    en: {
      title: 'Why is my Google Play / App Store page stuck below 18% CVR despite strong ad CTR?',
      summary: 'Audit your First-3-Screenshot visual hierarchy, font legibility on mobile search cards, and icon contrast to lift Store CVR past 30%.',
      questionDetail: 'Our video ads achieve 2.4% CTR, sending thousands of clicks to Google Play & App Store, yet Store Listing Conversion Rate is stuck at 15–17%. What are the biggest screenshot & icon mistakes?',
      rootCauseTitle: '5 Visual Mistakes That Kill Mobile Storefront Conversion',
      rootCausePoints: [
        'Tiny 14px caption text that is completely unreadable in App Store search results (where 3 portrait screenshots shrink down to ~110px wide!).',
        'Showing cluttered raw phone screenshots with no zoomed-in UI callouts or clear benefit headline.',
        'App Icon looks dark, crowded with small text, or visually inconsistent with the ad creative.',
        'First 3 screenshots explain boring secondary features ("Dark Mode", "Settings") instead of the #1 core user desire.',
      ],
      acceptedAnswerIntro: 'Redesign your first 3 screenshots using the 3-Second Mobile Glance Test:',
      steps: [
        {
          title: 'Screenshot #1 = Core Promise in 3–5 Bold Words + Zoomed Hero UI',
          detail: 'Make headlines massive, high-contrast, and scannable at thumbnail size (e.g., "Scan Any PDF in 1 Tap", "Real Charging Speed (Watts)").',
        },
        {
          title: 'Use Visual Continuity Across Screenshots #1 -> #2 -> #3',
          detail: 'Connect #1 (Main Benefit), #2 (Before/After or Proof), and #3 (Key Secondary Power Feature) with cohesive lighting and large zoomed-in UI cutouts.',
        },
        {
          title: 'Run Play Store Experiments (50/50 A/B Test) on Icon First, Then Screenshots',
          detail: 'Test 1 variable at a time (Icon A vs B, then Screenshot Set A vs B) for 7–14 days until reaching 90%+ confidence in Google Play Store Listing Experiments.',
        },
      ],
      avoidMistakes: [
        'Writing 2-sentence paragraphs above each screenshot mockup.',
        'Putting your studio logo or an empty splash screen as Screenshot #1.',
      ],
    },
    vi: {
      title: 'Tại sao trang Google Play / App Store bị kẹt CVR dưới 18% dù quảng cáo có CTR rất cao?',
      summary: 'Chữa 5 lỗi thiết kế Icon & 3 ảnh Screenshot đầu tiên giúp tăng khả năng đọc lướt trên màn hình điện thoại và đẩy CVR vượt mốc 30%.',
      questionDetail: 'Video quảng cáo của mình đạt CTR 2.4% kéo rất nhiều lượt bấm về Store, nhưng tỷ lệ chuyển đổi cài đặt (Store CVR) cứ kẹt ở mức 15–17%. Những lỗi thiết kế ảnh Store hay gặp nhất là gì?',
      rootCauseTitle: '5 Lỗi Thiết Kế Trang Store Giết Chết Tỷ Lệ Chuyển Đổi',
      rootCausePoints: [
        'Chữ tiêu đề trên ảnh quá nhỏ, khi thu nhỏ thành 3 ảnh nằm cạnh nhau trong kết quả tìm kiếm thì không đọc nổi chữ nào.',
        'Chụp màn hình nguyên bản rối mắt mà không phóng to (zoom) nút bấm/kết quả cốt lõi.',
        'Icon bị tối, nhồi quá nhiều chữ nhỏ hoặc khác hẳn hình ảnh đã quảng cáo trong video.',
        'Đưa các tính năng phụ nhàm chán ("Chế độ tối", "Cài đặt") lên ngay 3 ảnh đầu tiên.',
      ],
      acceptedAnswerIntro: 'Thiết kế lại bộ 3 ảnh đầu tiên theo quy tắc "Đọc hiểu trong 3 giây trên màn nhỏ":',
      steps: [
        {
          title: 'Ảnh #1 = Lời hứa cốt lõi trong 3–5 từ chữ cực to + Phóng to UI chính',
          detail: 'Chữ phải to, tương phản cao và đọc rõ ngay cả khi thu nhỏ bằng ngón tay cái (VD: "Đo Công Suất Sạc Thực", "Scan PDF Trong 1 Chạm").',
        },
        {
          title: 'Xây mạch kể chuyện liền mạch Ảnh #1 → #2 → #3',
          detail: 'Ảnh #1 (Lợi ích số 1) → Ảnh #2 (So sánh Trước/Sau hoặc Kết quả rõ ràng) → Ảnh #3 (Tính năng ăn tiền thứ hai).',
        },
        {
          title: 'Chạy A/B Test bằng Play Store Experiments (Icon trước, Screenshot sau)',
          detail: 'Test từng yếu tố độc lập trong 7–14 ngày đến khi đạt độ tin cậy >= 90% thay vì đổi toàn bộ cùng lúc.',
        },
      ],
      avoidMistakes: [
        'Viết cả đoạn văn 2–3 dòng chữ nhỏ phía trên khung điện thoại.',
        'Lấy ảnh màn hình chờ (Splash Screen) hoặc logo công ty làm Screenshot #1.',
      ],
    },
  },
  {
    slug: 'google-play-app-size-apk-aab-cvr-impact',
    category: 'creative-aso',
    level: 'fresher',
    votes: 114,
    viewsLabel: '6.5k',
    updatedAt: '2026-12-08',
    tags: ['apk-size', 'aab', 'store-cvr', 'tier-3', 'android-optimization'],
    relatedLessonId: '6.2',
    relatedTab: 'aso',
    en: {
      title: 'How much does a bloated Android app size (> 100 MB) hurt Store CVR and Paid CPI in Tier 2 & Tier 3?',
      summary: 'Trim AAB download size under 25–40 MB using WebP assets, R8 shrinking, and Play Asset Delivery to boost install completion by 10–25%.',
      questionDetail: 'Our Android utility app grew from 28 MB to 115 MB after adding bundled AI models and heavy animations. Store CVR in Brazil, India, and Indonesia dropped by 18%. Is app size really the culprit?',
      rootCauseTitle: 'The Direct Math Between Download Size and Mobile Install Drop-Off',
      rootCausePoints: [
        'Google’s own Play Store research shows every +6 MB increase in APK/AAB size reduces install conversion rate by ~1% on emerging-market mobile networks.',
        'Users on 4G data plans or low-storage budget Android devices cancel downloads immediately when they see "115 MB" for a simple utility app.',
      ],
      acceptedAnswerIntro: 'Audit your AAB with Android Studio APK Analyzer and shrink download size below 35 MB:',
      steps: [
        {
          title: 'Enable R8 Code & Resource Shrinking (`minifyEnabled true`, `shrinkResources true`)',
          detail: 'Strips unused SDK methods, unused language strings (`resConfigs`), and dead drawable assets—often cutting 25–40% instantly.',
          formulaOrCode: '// build.gradle (app):\nminifyEnabled true\nshrinkResources true\n// Convert PNG/JPG -> WebP & download heavy ML models on-demand!',
        },
        {
          title: 'Move Heavy AI Models, Videos & Extra Assets to On-Demand Download',
          detail: 'Never bundle 60 MB of offline AI weights or video templates inside the base install—fetch them silently on demand (or via Play Feature/Asset Delivery) only when the user opens that feature.',
        },
        {
          title: 'Verify Actual User Download Size in Play Console -> App Size',
          detail: 'Target < 25–35 MB for utility/tool apps and < 80–100 MB for casual games to maximize Play Store download-to-open completion.',
        },
      ],
      avoidMistakes: [
        'Shipping uncompressed Lottie JSON / MP4 / 4K PNG files inside `res/raw` or `assets/`.',
        'Uploading a universal Fat APK instead of an Android App Bundle (`.aab`) which splits ABIs and screen densities automatically.',
      ],
    },
    vi: {
      title: 'Dung lượng app Android phình to (> 100 MB) làm tụt CVR & đội CPI tại Tier 2/3 mạnh tới mức nào?',
      summary: 'Giảm dung lượng tải file AAB xuống dưới 25–35 MB bằng R8 shrinking, ảnh WebP và tải tài nguyên theo nhu cầu để kéo lại 10–25% lượt cài.',
      questionDetail: 'App tiện ích Android của mình tăng từ 28 MB lên 115 MB sau khi nhúng thêm model AI và hiệu ứng nặng. CVR tại Brazil, Ấn Độ, Indonesia tụt ngay 18%. Có phải do dung lượng quá nặng không?',
      rootCauseTitle: 'Tác Động Trực Tiếp Của Dung Lượng Tải Lên Tỷ Lệ Hoàn Tất Cài Đặt',
      rootCausePoints: [
        'Theo nghiên cứu của chính Google Play, cứ tăng thêm 6 MB dung lượng tải có thể làm giảm ~1% tỷ lệ chuyển đổi cài đặt ở các thị trường dùng mạng 4G và máy bộ nhớ thấp.',
        'Người dùng sẽ bấm hủy tải ngay khi thấy một ứng dụng tiện ích bình thường đòi tải tận 115 MB.',
      ],
      acceptedAnswerIntro: 'Mở APK Analyzer trong Android Studio soi ngay thành phần chiếm dung lượng và ép gọn xuống dưới 35 MB:',
      steps: [
        {
          title: 'Bật R8 tối ưu mã & lọc bỏ tài nguyên thừa (`minifyEnabled`, `shrinkResources`)',
          detail: 'Xóa sạch thư viện thừa và ảnh không dùng, thường giảm ngay 25–40% dung lượng.',
          formulaOrCode: '// build.gradle (app):\nminifyEnabled true\nshrinkResources true\n// Đổi PNG/JPG sang WebP & tải model AI nặng theo nhu cầu!',
        },
        {
          title: 'Chuyển Model AI, Video mẫu và tài nguyên lớn sang tải On-Demand',
          detail: 'Không nhồi 60 MB file model AI hay template video vào gói cài gốc — chỉ tải ngầm từ CDN hoặc Play Asset Delivery khi người dùng thực sự mở tính năng đó.',
        },
        {
          title: 'Kiểm tra dung lượng tải thực tế trên Play Console -> App Size',
          detail: 'Đặt mục tiêu dưới 25–35 MB cho app tiện ích và dưới 80–100 MB cho game casual để tối đa tỷ lệ tải xong & mở app.',
        },
      ],
      avoidMistakes: [
        'Nhét ảnh PNG 4K hoặc video MP4 chưa nén vào thư mục `assets/`.',
        'Xuất file APK gộp chung mọi cấu trúc CPU thay vì dùng chuẩn Android App Bundle (`.aab`).',
      ],
    },
  },
  {
    slug: 'mediation-ad-waterfall-app-ads-txt-setup-revenue-loss',
    category: 'monetization-pnl',
    level: 'fresher',
    votes: 122,
    viewsLabel: '7.9k',
    updatedAt: '2026-12-08',
    tags: ['app-ads-txt', 'admob', 'applovin-max', 'ecpm-drop', 'monetization'],
    relatedLessonId: '7.1',
    relatedTab: 'ua-academy',
    en: {
      title: 'Missing or broken `app-ads.txt` cut our AdMob & MAX eCPM by 35% — how do we verify it cleanly?',
      summary: 'Ensure your developer website URL in Play Console & App Store Connect serves a clean HTTPS 200 `/app-ads.txt` with every mediation network line.',
      questionDetail: 'Our fill rate and eCPM on AppLovin MAX and AdMob suddenly look 30% lower than our other apps in the same US market. AdMob shows "app-ads.txt not found or unauthorized". How do we fix this permanently?',
      rootCauseTitle: 'Why DSPs Refuse to Bid Without Valid `app-ads.txt`',
      rootCausePoints: [
        'Major brand DSPs (Google DV360, The Trade Desk, Meta, Amazon) enforce strict `ads.txt / app-ads.txt` verification and drop bids completely for unauthorized inventory.',
        'Common mistakes: missing Marketing URL in App Store Connect, wrong subdomain (`www.` vs root redirect issue), or forgetting to append AppLovin/Mintegral/Liftoff seller lines alongside AdMob.',
      ],
      acceptedAnswerIntro: 'Fix and verify `app-ads.txt` across all stores in 10 minutes:',
      steps: [
        {
          title: 'Confirm Developer Website URL in BOTH Google Play & App Store Connect',
          detail: 'Set your exact studio root domain (e.g., `https://aisoftwarestudio.co`) in Play Console -> Store Settings AND App Store Connect -> Marketing URL.',
        },
        {
          title: 'Host Clean Plain-Text `/app-ads.txt` at the Root Domain (HTTP 200)',
          detail: 'Combine ALL authorized seller lines from AdMob, AppLovin MAX, Mintegral, Unity, Liftoff, and Pangle into `public/app-ads.txt` with zero HTML tags or BOM characters.',
          formulaOrCode: 'Check live URL: https://yourdomain.com/app-ads.txt\nMust return HTTP 200 + Content-Type: text/plain (never 404 or Cloudflare bot block!)',
        },
        {
          title: 'Whitelist Googlebot & Ad Crawlers in Cloudflare / WAF',
          detail: 'Verify your firewall/Cloudflare does not challenge `AdsBot-Google` or `AppLovin` crawlers with a CAPTCHA, then trigger "Check for updates" inside AdMob & MAX.',
        },
      ],
      avoidMistakes: [
        'Forgetting to add the `Marketing URL` field on iOS App Store Connect (Support URL alone is not enough!).',
        'Overwriting AdMob’s publisher line when pasting AppLovin MAX’s app-ads.txt snippet.',
      ],
    },
    vi: {
      title: 'Thiếu hoặc lỗi file `app-ads.txt` làm eCPM AdMob & MAX tụt 35% — cách cài đặt và xác minh chuẩn?',
      summary: 'Đảm bảo URL website nhà phát triển trên Play Console & App Store Connect trả về HTTP 200 `/app-ads.txt` chứa đủ toàn bộ dòng của các mạng Mediation.',
      questionDetail: 'Fill rate và eCPM trên AppLovin MAX và AdMob của app mới thấp hơn 30% so với các app khác cùng chạy thị trường Mỹ, còn AdMob báo "không tìm thấy app-ads.txt". Sửa triệt để thế nào?',
      rootCauseTitle: 'Tại Sao Các DSP Lớn Từ Chối Đấu Giá Khi Thiếu `app-ads.txt`',
      rootCausePoints: [
        'Các nhà mua quảng cáo lớn (Google DV360, The Trade Desk, Amazon, Meta) chặn thẳng nguồn hiển thị không xác thực được qua `app-ads.txt`.',
        'Lỗi hay gặp: quên điền Marketing URL trên App Store Connect, tường lửa chặn bot quét, hoặc dán dòng AppLovin đè mất dòng AdMob.',
      ],
      acceptedAnswerIntro: 'Khắc phục triệt để trong 10 phút với 3 bước kiểm tra:',
      steps: [
        {
          title: 'Kiểm tra đúng Website Nhà phát triển trên CẢ Google Play và App Store Connect',
          detail: 'Điền đúng tên miền gốc của Studio (VD: `https://aisoftwarestudio.co`) vào Store Settings (Play Console) và trường Marketing URL (App Store Connect).',
        },
        {
          title: 'Đặt file văn bản thuần `/app-ads.txt` tại thư mục gốc trả về HTTP 200',
          detail: 'Gộp đầy đủ toàn bộ dòng seller ID của AdMob, AppLovin MAX, Mintegral, Unity, Liftoff, Pangle vào `public/app-ads.txt`.',
          formulaOrCode: 'Kiểm tra trực tiếp: https://tenmiencuaban.com/app-ads.txt\nBắt buộc trả HTTP 200 + text/plain (không lỗi 404, không bị chặn bot!)',
        },
        {
          title: 'Đảm bảo Cloudflare / Firewall không chặn AdsBot-Google & bot MAX',
          detail: 'Tắt thử thách bot cho đường dẫn `/app-ads.txt` rồi bấm "Kiểm tra bản cập nhật" trong bảng quản trị AdMob & MAX.',
        },
      ],
      avoidMistakes: [
        'Chỉ điền Support URL trên App Store Connect mà bỏ trống ô Marketing URL.',
        'Dán đè danh sách dòng mới làm xóa mất dòng Publisher ID của AdMob.',
      ],
    },
  },
];
