import type { UaKbArticle } from './uaKnowledgeBaseTypes';

export const UA_KB_ARTICLES_PART2: UaKbArticle[] = [
  {
    slug: 'google-ads-asset-group-low-rating-replacement-sop',
    category: 'google-ads',
    level: 'fresher',
    votes: 149,
    viewsLabel: '9.8k',
    updatedAt: '2026-12-08',
    tags: ['google-ads', 'asset-report', 'low-rating', 'creative-rotation', 'uac'],
    relatedLessonId: '3.2',
    relatedTab: 'gads-sim',
    en: {
      title: 'When should I replace "Low" rated assets in Google App Campaigns without crashing spend?',
      summary: 'Learn the 14-day minimum impression rule and safe 20% batch rotation SOP so removing "Low" assets never resets UAC learning.',
      questionDetail: 'Half of the videos and headlines in my Google App Campaign Asset Report show Performance = "Low", while overall campaign ROAS is still profitable. Should I delete all "Low" assets immediately?',
      rootCauseTitle: 'Why Blindly Deleting All "Low" Assets Backfires',
      rootCausePoints: [
        '"Low" is a relative ranking inside that specific Asset Group—even if all 10 videos are profitable, Google still labels the bottom 20–30% as "Low".',
        'Deleting 5+ assets at once forces UAC to re-explore inventory placements, often spiking CPI by +20–40% for 4–7 days.',
        'Some "Low" rated assets still serve cheap incremental AdMob or Search impressions with acceptable CPI/ROAS.',
      ],
      acceptedAnswerIntro: 'Use this Studio Asset Rotation SOP instead of mass-deleting:',
      steps: [
        {
          title: 'Wait until the asset passes 14 days AND >= 10,000 impressions',
          detail: 'Ratings shown during the first 7 days or under 5,000 impressions are statistically noisy and often flip from Low to Good.',
        },
        {
          title: 'Check actual CPI / ROAS, not just the Performance label',
          detail: 'Pull Asset Details with Cost, Installs, and Conv. Value. Only replace "Low" assets whose actual CPI is > 25% worse than campaign average or ROAS is below target.',
          formulaOrCode: 'Safe Swap Ratio <= 20–25% of Asset Group per week\nNever pause/remove a "Best" asset to test new ones',
        },
        {
          title: 'Replace 2–3 Low assets at a time with fresh variations of your "Best" angle',
          detail: 'Upload replacements in the exact same aspect ratio (9:16 for 9:16, 1:1 for 1:1) so Google does not lose inventory coverage on YouTube Shorts or AdMob.',
        },
      ],
      avoidMistakes: [
        'Swapping 10+ assets simultaneously in a single scaling Asset Group.',
        'Replacing a "Low" 9:16 video with a 16:9 landscape video, cutting off YouTube Shorts reach.',
      ],
    },
    vi: {
      title: 'Khi nào nên thay Asset báo "Low" trên Google App Campaigns mà không làm tụt chi tiêu?',
      summary: 'Áp dụng quy tắc 14 ngày / 10,000 impressions và ngưỡng thay tối đa 20% mỗi tuần để tối ưu Asset Group mà không làm reset máy học.',
      questionDetail: 'Trong báo cáo Asset của Google App Campaign có nhiều video và headline hiện trạng thái "Low" (Thấp) nhưng tổng ROAS chiến dịch vẫn đang có lãi. Mình có nên xóa hết tất cả asset "Low" ngay không?',
      rootCauseTitle: 'Tại Sao Xóa Hết Asset "Low" Cùng Lúc Thường Làm Vỡ Camp',
      rootCausePoints: [
        'Nhãn "Low" là xếp hạng tương đối trong nội bộ Asset Group — dù cả 10 video đều lãi, Google vẫn sẽ gắn nhãn "Low" cho 2–3 video cuối bảng.',
        'Xóa cùng lúc trên 5 asset khiến máy học phải dò lại kho hiển thị, dễ làm CPI vọt thêm 20–40% suốt 4–7 ngày.',
        'Nhiều asset nhãn "Low" vẫn mang về lượt cài phụ giá rẻ trên Search hoặc AdMob.',
      ],
      acceptedAnswerIntro: 'Hãy xoay vòng Asset theo đúng 3 bước chuẩn Studio dưới đây:',
      steps: [
        {
          title: 'Chỉ đánh giá khi Asset đã chạy đủ 14 ngày VÀ >= 10,000 hiển thị',
          detail: 'Nhãn trong 7 ngày đầu rất nhiễu và thường tự nhảy từ Low sang Good khi đủ mẫu dữ liệu.',
        },
        {
          title: 'Đọc chỉ số CPI / ROAS thực tế thay vì chỉ nhìn chữ "Low"',
          detail: 'Chỉ thay các asset "Low" có CPI thực tế cao hơn trung bình chiến dịch > 25% hoặc ROAS dưới ngưỡng hòa vốn.',
          formulaOrCode: 'Tỷ lệ thay an toàn <= 20–25% số Asset mỗi tuần\nTuyệt đối không tắt Asset "Best" đang gánh volume',
        },
        {
          title: 'Thay mỗi đợt 2–3 asset bằng biến thể mới cùng tỷ lệ khung hình',
          detail: 'Thay 9:16 bằng 9:16 mới để giữ nguyên độ phủ trên YouTube Shorts và AdMob.',
        },
      ],
      avoidMistakes: [
        'Xóa đồng loạt 8–10 asset trong cùng 1 ngày trên chiến dịch đang scale.',
        'Xóa video dọc 9:16 rồi thay bằng video ngang 16:9 làm mất traffic YouTube Shorts.',
      ],
    },
  },
  {
    slug: 'google-ac-ios-skan-modeled-conversions-delay',
    category: 'google-ads',
    level: 'junior',
    votes: 132,
    viewsLabel: '8.4k',
    updatedAt: '2026-12-08',
    tags: ['google-ads', 'ios', 'skan-4', 'modeled-conversions', 'reporting-delay'],
    relatedLessonId: '3.3',
    relatedTab: 'gads-sim',
    en: {
      title: 'Why does my iOS Google App Campaign show 60% fewer installs than actual spend in the first 72 hours?',
      summary: 'Understand SKAN postback timers, Google conversion modeling lag, and how to evaluate iOS Google AC campaigns safely.',
      questionDetail: 'I started a Google App Campaign for iOS at $300/day. After 48 hours Google Ads spent $580 but only reports 60 installs ($9.60 CPI) even though App Store Connect shows 200+ new downloads. Is tracking broken?',
      rootCauseTitle: 'Why iOS Google AC Reporting Lags Behind Real Installs',
      rootCausePoints: [
        'SKAdNetwork postback Window 1 waits 24–48h after install + another 24–48h random Apple privacy timer before arriving.',
        'Google Ads attributes conversions back to Click Date (not postback receipt date), so the most recent 2–3 days always look artificially empty.',
        'On iOS, Firebase/MMP ATT opt-in users report in real time while opted-out users wait for SKAN + modeled conversion backfill.',
      ],
      acceptedAnswerIntro: 'Do not panic-pause an iOS campaign on Day 2. Follow this verification checklist:',
      steps: [
        {
          title: 'Exclude the most recent 72 hours when reading iOS CPI & ROAS',
          detail: 'Always judge iOS Google AC performance using a 4–7 day mature window (e.g., today minus 4 days to minus 10 days).',
          formulaOrCode: 'True Mature iOS Window = Today - 10 days -> Today - 4 days\nCompare Spend vs App Store Connect + MMP Blended iOS Installs',
        },
        {
          title: 'Verify Google Ads iOS SKAN Schema & Firebase Conversion Setup',
          detail: 'Check Tools -> Conversions -> SKAdNetwork Schema inside Google Ads to ensure your conversion value mapping is synced from Firebase or MMP.',
        },
        {
          title: 'Monitor Blended iOS eCPI daily as your early safety rail',
          detail: 'Divide Total iOS Ad Spend by Total iOS App Store Downloads (minus baseline organic) so you detect real disasters without waiting for SKAN.',
        },
      ],
      avoidMistakes: [
        'Cutting iOS tCPI bids in half on Day 2 based on incomplete SKAN data.',
        'Comparing Google Ads click-date conversions directly against App Store Connect install-date downloads without a 4-day lag.',
      ],
    },
    vi: {
      title: 'Tại sao chiến dịch Google App Campaign iOS hiển thị ít hơn 60% số install thực tế trong 72h đầu?',
      summary: 'Hiểu đúng độ trễ postback SKAN, cơ chế quy đổi theo ngày Click của Google Ads và cách đọc chỉ số iOS chuẩn không tắt nhầm camp.',
      questionDetail: 'Mình chạy Google App Campaign iOS $300/ngày. Sau 48h tài khoản tiêu $580 nhưng Google Ads chỉ báo 60 install (CPI $9.60) trong khi App Store Connect tăng hơn 200 lượt tải. Có phải tracking bị lỗi không?',
      rootCauseTitle: '3 Lý Do Khiến Số Liệu Google AC iOS Bị Trễ 48–72 Giờ',
      rootCausePoints: [
        'Cửa sổ SKAdNetwork Postback 1 phải chờ 24–48h sau cài đặt cộng thêm 24–48h đồng hồ ngẫu nhiên bảo mật của Apple.',
        'Google Ads ghi nhận chuyển đổi ngược về Ngày Click (Click Date), nên 2–3 ngày gần nhất luôn bị thiếu số trầm trọng.',
        'Chỉ người dùng đồng ý ATT mới báo realtime; nhóm còn lại phải chờ SKAN + mô hình hóa dữ liệu bù vào sau.',
      ],
      acceptedAnswerIntro: 'Đừng vội tắt camp iOS ở Ngày 2. Hãy kiểm tra và đọc số đúng theo 3 bước:',
      steps: [
        {
          title: 'Loại bỏ 72 giờ gần nhất khi đánh giá CPI & ROAS iOS',
          detail: 'Luôn xem khung ngày đã chín dữ liệu (từ 4 ngày trước lùi về 10 ngày trước) để thấy CPI thực.',
          formulaOrCode: 'Khung đọc chuẩn iOS = Hôm nay - 10 ngày -> Hôm nay - 4 ngày\nTheo dõi sớm bằng Blended iOS eCPI = Tổng chi tiêu iOS / Tổng tải mới tăng thêm',
        },
        {
          title: 'Kiểm tra SKAdNetwork Schema đã đồng bộ trong Google Ads chưa',
          detail: 'Vào Tools -> Conversions -> SKAdNetwork Schema để chắc chắn bảng mapping từ Firebase hoặc MMP đã khớp.',
        },
        {
          title: 'Dùng Blended iOS eCPI hàng ngày làm phanh an toàn sớm',
          detail: 'Lấy Tổng chi tiêu Ads iOS chia cho tổng lượt tải iOS tăng thêm (trừ nền Organic) trên App Store Connect.',
        },
      ],
      avoidMistakes: [
        'Giảm mạnh giá thầu tCPI vào Ngày 2 chỉ vì nhìn thấy CPI tạm tính bị cao.',
        'So sánh trực tiếp số ngày hôm nay của Google Ads với App Store Connect mà không trừ độ trễ 3–4 ngày.',
      ],
    },
  },
  {
    slug: 'google-ac-html5-playable-upload-rejected-fix',
    category: 'google-ads',
    level: 'junior',
    votes: 118,
    viewsLabel: '7.1k',
    updatedAt: '2026-12-08',
    tags: ['google-ads', 'html5-playable', 'exitapi', 'ad-rejection', 'uac'],
    relatedLessonId: '3.2',
    relatedTab: 'gads-sim',
    en: {
      title: 'Why is my HTML5 Playable Ad rejected when uploading to Google App Campaigns?',
      summary: 'Fix the top 4 Google Ads HTML5 validation errors: missing ExitApi.js, ZIP > 5MB, external CDN calls, and missing orientation meta tag.',
      questionDetail: 'Our playable ad runs perfectly on AppLovin and Mintegral, but Google Ads rejects the ZIP upload with errors like "Invalid HTML5 asset", "External resource not allowed", or "Missing click tag". How do we package it for Google AC?',
      rootCauseTitle: '4 Strict Google Ads HTML5 Spec Differences',
      rootCausePoints: [
        'Google App Campaigns requires `ExitApi.exit()` instead of `mraid.open()` or `FbPlayableAd.onCTAClick()`.',
        'Total unzipped or zipped package exceeds Google’s 5 MB hard cap or contains > 512 files.',
        'Code references external Google Fonts, CDN scripts, or analytics pixels (100% of assets must be self-contained inside the ZIP).',
        'Missing `<meta name="ad.orientation" content="portrait,landscape">` header tag required by Google’s HTML5 validator.',
      ],
      acceptedAnswerIntro: 'Repackage your playable for Google Ads using this exact technical checklist:',
      steps: [
        {
          title: 'Include Google’s ExitApi script and call ExitApi.exit() on user tap',
          detail: 'Add the ExitApi script tag inside `<head>` and wire every CTA button directly to `ExitApi.exit()` inside a real click/touchend handler.',
          formulaOrCode: '<meta name="ad.orientation" content="portrait,landscape">\n<script src="https://tpc.googlesyndication.com/pagead/gadgets/html5/api/exitapi.js"></script>\n// On CTA click:\nif (typeof ExitApi !== "undefined") { ExitApi.exit(); }',
        },
        {
          title: 'Inline all fonts, audio, and images — zero external URLs',
          detail: 'Remove Google Fonts links, tracking pixels, and third-party CDN imports. Compress sprites to WebP/PNG-8 so the entire ZIP stays under 5 MB (ideally <= 2 MB).',
        },
        {
          title: 'Validate with Google Ads HTML5 Validator before uploading',
          detail: 'Run the ZIP through Google’s official HTML5 Validator tool to confirm green checkmarks on all file types, clickability, and exit calls.',
        },
      ],
      avoidMistakes: [
        'Auto-calling `ExitApi.exit()` on a timer without an explicit user tap (causes instant policy disapproval).',
        'Compressing a macOS `__MACOSX` hidden folder inside the ZIP archive.',
      ],
    },
    vi: {
      title: 'Lỗi upload HTML5 Playable Ad lên Google Ads bị từ chối (ExitApi, > 5MB, external URL) sửa thế nào?',
      summary: 'Khắc phục 4 lỗi kỹ thuật kinh điển khiến file ZIP Playable chạy tốt trên AppLovin nhưng bị Google App Campaigns từ chối ngay khi tải lên.',
      questionDetail: 'File HTML5 Playable của team mình chạy rất mượt trên AppLovin và Mintegral, nhưng khi upload lên Google App Campaigns lại báo lỗi "Invalid HTML5 asset" hoặc "External resource not allowed". Cần đóng gói lại thế nào?',
      rootCauseTitle: '4 Khác Biệt Kỹ Thuật Bắt Buộc Của Google Ads HTML5',
      rootCausePoints: [
        'Google AC bắt buộc dùng hàm `ExitApi.exit()` thay vì `mraid.open()` hay `FbPlayableAd.onCTAClick()`.',
        'Dung lượng gói vượt ngưỡng 5 MB hoặc chứa thư mục rác `__MACOSX` khi nén trên máy Mac.',
        'File HTML vẫn gọi link ngoài như Google Fonts, CDN ảnh hoặc script tracking (Google cấm 100% tài nguyên ngoài ngoại trừ ExitApi).',
        'Thiếu thẻ `<meta name="ad.orientation" content="portrait,landscape">` trong phần `<head>`.',
      ],
      acceptedAnswerIntro: 'Đóng gói lại bản riêng cho Google Ads đúng 3 bước sau:',
      steps: [
        {
          title: 'Gắn đúng script ExitApi và gọi ExitApi.exit() khi người dùng chạm nút CTA',
          detail: 'Khai báo thẻ meta orientation + script ExitApi trong `<head>` và chỉ gọi `ExitApi.exit()` bên trong sự kiện click thật.',
          formulaOrCode: '<meta name="ad.orientation" content="portrait,landscape">\n<script src="https://tpc.googlesyndication.com/pagead/gadgets/html5/api/exitapi.js"></script>\n// Khi bấm nút cài đặt:\nif (typeof ExitApi !== "undefined") { ExitApi.exit(); }',
        },
        {
          title: 'Gói nội bộ toàn bộ font, âm thanh và ảnh dưới 5 MB',
          detail: 'Xóa sạch link Google Fonts, CDN ngoài và nén ảnh WebP/PNG-8 để file ZIP gọn dưới 2–5 MB.',
        },
        {
          title: 'Kiểm tra qua Google Ads HTML5 Validator trước khi up',
          detail: 'Chạy file ZIP qua công cụ Google HTML5 Validator để chắc chắn xanh toàn bộ các tiêu chí trước khi đưa vào Asset Group.',
        },
      ],
      avoidMistakes: [
        'Tự động gọi `ExitApi.exit()` khi hết giờ mà người dùng chưa chạm (vi phạm chính sách chuyển hướng tự động).',
        'Nén file ZIP kèm thư mục ẩn `__MACOSX` của macOS.',
      ],
    },
  },
  {
    slug: 'google-ads-account-suspended-circumventing-systems-app',
    category: 'google-ads',
    level: 'advanced',
    votes: 171,
    viewsLabel: '15.4k',
    updatedAt: '2026-12-08',
    tags: ['google-ads', 'account-suspension', 'circumventing-systems', 'policy-appeal'],
    relatedLessonId: '3.4',
    relatedTab: 'gads-sim',
    en: {
      title: 'My Google Ads app account was suspended for "Circumventing Systems" — how do I appeal safely?',
      summary: 'Audit billing mismatches, linked Play Console violations, and ad-cloaking triggers before submitting your single strongest Google Ads appeal.',
      questionDetail: 'Our studio Google Ads account running Android utility apps was suddenly suspended for "Circumventing Systems Policy". Should we open a new account immediately or appeal?',
      rootCauseTitle: 'Top Triggers Behind App Account Suspensions',
      rootCausePoints: [
        'Creating multiple Google Ads accounts to bypass a previous warning or using mismatched billing profiles / prepaid virtual cards.',
        'Promoting an app whose Play Store listing, privacy policy domain, or developer account was flagged for policy/impersonation violations.',
        'Redirecting tracking links through suspicious cloak domains or uncertified third-party URL shorteners.',
      ],
      acceptedAnswerIntro: 'NEVER open a new shadow account immediately—Google links device, billing, and Play package IDs and bans permanently. Follow this structured recovery SOP:',
      steps: [
        {
          title: 'Audit billing, Advertiser Verification & Play Console status first',
          detail: 'Verify that company legal name, tax ID, payment card holder, and Google Play Developer Console standing are 100% aligned with zero unpaid balances.',
        },
        {
          title: 'Remove any unverified tracking redirect domains & risky ad claims',
          detail: 'Use only official Google Play URLs and certified MMP tracking templates. Audit all creatives for exaggerated system warnings (e.g., fake virus/battery danger alerts).',
        },
        {
          title: 'Submit 1 comprehensive, factual appeal with official documents',
          detail: 'Attach Business Registration Certificate, corporate bank/card statement (redacting sensitive digits), Play Developer ownership proof, and an explanation of what you audited.',
        },
      ],
      avoidMistakes: [
        'Spamming 5 appeal tickets in 24 hours—automated systems auto-reject duplicate appeals.',
        'Spinning up a fresh Gmail + new card to advertise the exact same suspended package ID.',
      ],
    },
    vi: {
      title: 'Tài khoản Google Ads chạy app bị khóa "Circumventing Systems" (Tránh né hệ thống) — kháng cáo thế nào?',
      summary: 'Kiểm tra chéo thẻ thanh toán, trạng thái Play Console và link tracking trước khi gửi đúng 1 bộ hồ sơ kháng cáo chuẩn xác nhất.',
      questionDetail: 'Tài khoản Google Ads chạy app Android của Studio bỗng bị tạm ngưng vì lỗi "Tránh né hệ thống" (Circumventing Systems). Mình có nên tạo tài khoản mới chạy tiếp hay kháng cáo?',
      rootCauseTitle: '3 Nguyên Nhân Hàng Đầu Gây Khóa Tài Khoản Chạy App',
      rootCausePoints: [
        'Tạo nhiều tài khoản Google Ads chồng chéo hoặc dùng thẻ ảo / thông tin thanh toán không khớp pháp nhân xác minh.',
        'Ứng dụng đang chạy hoặc tài khoản Google Play Developer liên kết dính cảnh báo vi phạm chính sách / giả mạo thương hiệu.',
        'Dùng tên miền rút gọn hoặc link chuyển hướng trung gian không thuộc danh sách MMP được Google chứng nhận.',
      ],
      acceptedAnswerIntro: 'TUYỆT ĐỐI không tạo ngay tài khoản mới chạy cùng Package ID vì Google sẽ khóa dây chuyền vĩnh viễn. Hãy xử lý đúng 3 bước:',
      steps: [
        {
          title: 'Rà soát toàn bộ hồ sơ thanh toán, Xác minh nhà quảng cáo & Play Console',
          detail: 'Đảm bảo tên doanh nghiệp, mã số thuế, chủ thẻ và tài khoản Play Console hoàn toàn trùng khớp, không có nợ cước.',
        },
        {
          title: 'Làm sạch Creative & Link Tracking khỏi các yếu tố nhạy cảm',
          detail: 'Gỡ bỏ các câu chữ cảnh báo hệ thống giả (như "Điện thoại sắp nổ", "Pin hỏng 100%") và chỉ dùng link Google Play / MMP chuẩn.',
        },
        {
          title: 'Gửi duy nhất 1 đơn kháng cáo chi tiết kèm giấy tờ pháp lý',
          detail: 'Đính kèm Giấy phép kinh doanh, sao kê thẻ (che số nhạy cảm), ảnh chụp chứng minh quyền sở hữu ứng dụng trên Play Console và cam kết tuân thủ.',
        },
      ],
      avoidMistakes: [
        'Gửi liên tục 4–5 đơn kháng cáo trong cùng 1 ngày khiến hệ thống tự động từ chối.',
        'Mua tài khoản rác chạy lại đúng app đang bị gắn cờ mà chưa gỡ nguyên nhân gốc.',
      ],
    },
  },
  {
    slug: 'meta-aaa-audience-overlap-cannibalization-fix',
    category: 'meta-tiktok',
    level: 'junior',
    votes: 138,
    viewsLabel: '10.6k',
    updatedAt: '2026-12-08',
    tags: ['meta-ads', 'meta-aaa', 'audience-overlap', 'cpm-spike', 'consolidation'],
    relatedLessonId: '4.1',
    relatedTab: 'meta-sim',
    en: {
      title: 'Does running 3 Meta Advantage+ App Campaigns (AAA) in the same GEO cause Audience Overlap and spike CPM?',
      summary: 'Avoid self-auction cannibalization in Meta AAA by consolidating GEOs/objectives and isolating Creative Testing cleanly.',
      questionDetail: 'I launched 3 separate Meta AAA campaigns all targeting US Android Install to test different video hooks. Over 5 days CPM jumped from $14 to $24 and CPI doubled. Is Meta making my campaigns compete against each other?',
      rootCauseTitle: 'Why Duplicate Meta AAA Campaigns Cannibalize Each Other',
      rootCausePoints: [
        'Meta AAA targets the broadest possible open audience (zero manual interest split), so 3 identical US Android AAA campaigns bid on the exact same top-converting users.',
        'Splitting budget across 3 campaigns fragments the 50-conversion/week learning requirement—leaving all 3 stuck in Learning Limited with inflated CPMs.',
        'Meta’s Auction Overlap metric rises above 25–30%, throttling delivery of the weaker ad sets.',
      ],
      acceptedAnswerIntro: 'Restructure into Meta’s recommended Consolidated 2-Campaign Architecture:',
      steps: [
        {
          title: 'Run 1 Scaling AAA Campaign per OS + GEO Tier + Optimization Goal',
          detail: 'Keep all proven winning creatives inside 1 consolidated Scaling AAA campaign so it exits Learning in 48h and maintains low, stable CPM.',
          formulaOrCode: 'Clean Meta Account Structure (per OS & Tier):\n1x Scaling AAA (proven winners, 75–80% budget)\n1x Creative Testing Campaign (fresh concepts, 20–25% budget)',
        },
        {
          title: 'Isolate new creative tests in a single Testing Campaign with minimum spend rules',
          detail: 'Put new concepts into 1 ABO or dedicated Testing campaign. Once a video beats target CPI/ROAS over 30+ installs, duplicate its Post ID into the main Scaling AAA campaign and pause it in Testing.',
        },
        {
          title: 'Check Auction Overlap in Meta Inspect Tool weekly',
          detail: 'Open Ads Manager -> Inspect on your active ad sets. If Auction Overlap > 20%, merge duplicate ad sets immediately.',
        },
      ],
      avoidMistakes: [
        'Duplicating a winning AAA campaign 5 times with identical creatives hoping to scale faster.',
        'Running both an MAI (Install) and an AEO (Purchase) campaign with huge overlapping retargeting pools without monitoring blended CPA.',
      ],
    },
    vi: {
      title: 'Chạy song song 2–3 chiến dịch Meta AAA cùng quốc gia có bị tự đấu giá (Audience Overlap) tăng CPM không?',
      summary: 'Chấm dứt tình trạng các chiến dịch Meta Advantage+ tự cạnh tranh nhau bằng cấu trúc gộp chuẩn 1 Camp Scale + 1 Camp Test Creative.',
      questionDetail: 'Mình mở 3 chiến dịch Meta AAA đều chạy US Android Install để test các góc video khác nhau. Sau 5 ngày CPM nhảy từ $14 lên $24 và CPI tăng gấp đôi. Có phải các camp đang tự đấu giá nhau không?',
      rootCauseTitle: 'Tại Sao Mở Nhiều Camp Meta AAA Giống Nhau Làm Tăng CPM',
      rootCausePoints: [
        'Meta AAA đánh tệp mở rộng tự động (không chia sở thích), nên 3 camp giống hệt nhau sẽ nhắm trùng vào đúng cùng một nhóm người dùng dễ cài nhất.',
        'Chia nhỏ ngân sách làm phân mảnh ngưỡng 50 chuyển đổi/tuần — cả 3 camp cùng kẹt trong Learning Limited và phải mua CPM đắt.',
        'Tỷ lệ Auction Overlap vượt quá 25–30% khiến Meta bóp phân phối các nhóm quảng cáo yếu hơn.',
      ],
      acceptedAnswerIntro: 'Hãy gom cấu trúc tài khoản về đúng mô hình 2 Chiến Dịch chuẩn Meta:',
      steps: [
        {
          title: 'Chỉ giữ 1 Chiến dịch AAA Scale cho mỗi cặp OS + Nhóm Quốc Gia + Mục Tiêu',
          detail: 'Đưa toàn bộ các video đã thắng vào chung 1 camp Scale AAA để thoát máy học nhanh trong 48h và giữ CPM thấp ổn định.',
          formulaOrCode: 'Cấu trúc Meta chuẩn (theo từng OS & Tier):\n1x Camp Scaling AAA (Video Winner, 75–80% ngân sách)\n1x Camp Testing Creative (Video mới, 20–25% ngân sách)',
        },
        {
          title: 'Tách riêng việc test Creative mới sang 1 camp Test độc lập',
          detail: 'Khi video mới thắng chỉ số CPI/ROAS sau 30+ lượt cài, lấy nguyên Post ID nhân bản vào camp Scaling AAA rồi tắt ở camp Test.',
        },
        {
          title: 'Soi chỉ số Auction Overlap bằng công cụ Inspect của Meta hàng tuần',
          detail: 'Nếu thấy tỷ lệ chồng chéo đấu giá (Auction Overlap) > 20%, hãy gộp ngay các nhóm trùng nhau.',
        },
      ],
      avoidMistakes: [
        'Nhân bản 1 camp AAA đang thắng thành 5 bản giống hệt nhau với hy vọng tiêu tiền nhanh hơn.',
        'Thay đổi đồng loạt 10 video mới vào thẳng camp Scaling đang chạy mượt.',
      ],
    },
  },
  {
    slug: 'meta-ads-aem-aggregated-event-measurement-ios-setup',
    category: 'meta-tiktok',
    level: 'advanced',
    votes: 144,
    viewsLabel: '9.3k',
    updatedAt: '2026-12-08',
    tags: ['meta-ads', 'aem', 'ios-17', 'skan', 'attribution'],
    relatedLessonId: '4.1',
    relatedTab: 'meta-sim',
    en: {
      title: 'How do I set up Meta AEM (Aggregated Event Measurement) for iOS to scale faster than SKAN?',
      summary: 'Enable Meta AEM on iOS via MMP or Facebook SDK to lift campaign limits, get near real-time event optimization, and avoid SKAN Null delays.',
      questionDetail: 'Running iOS campaigns on Meta SKAN restricts us to 9 campaigns and delays Purchase/Ad-Revenue reporting by 48–72 hours. How do we switch cleanly to Meta AEM for iOS App Campaigns?',
      rootCauseTitle: 'Why Meta AEM Beats Pure SKAN for Most iOS Advertisers',
      rootCausePoints: [
        'Meta AEM removes the 9-campaign SKAN cap per iOS app and reports modeled conversions much faster (within hours instead of 48–72h).',
        'AEM does not suffer from SKAN Crowd Anonymity Null conversion values at low daily budgets ($50–$200/day).',
        'Supports App Event Optimization (AEO) and Value Optimization (VO / tROAS) immediately once MMP AEM eligibility is verified.',
      ],
      acceptedAnswerIntro: 'Follow these 4 technical steps to verify and launch Meta AEM on iOS:',
      steps: [
        {
          title: 'Update Facebook SDK (v16.1+) or connect MMP AEM S2S Integration',
          detail: 'In Adjust or AppsFlyer, enable "Aggregated Event Measurement (AEM)" under Facebook Partner Settings so app installs and in-app revenue events transmit via S2S.',
        },
        {
          title: 'Verify AEM Eligibility in Meta Events Manager',
          detail: 'Open Events Manager -> Data Sources -> Your App -> Settings -> Verify "Aggregated Event Measurement for App Campaigns" shows Ready / Eligible.',
        },
        {
          title: 'Create a New iOS AAA Campaign with "iOS 14+ Campaign (SKAN)" toggled OFF',
          detail: 'When SKAN toggle is off and AEM is eligible, Meta automatically runs AEM attribution and unlocks standard Value Optimization (VO) for iOS.',
        },
      ],
      avoidMistakes: [
        'Forgetting to pass `fb_mobile_purchase` or `fb_ad_impression` with valid USD currency & value parameters.',
        'Running both a SKAN campaign and an AEM campaign targeting the exact same iOS country at the same time (causes attribution conflict).',
      ],
    },
    vi: {
      title: 'Cách cấu hình Meta AEM (Aggregated Event Measurement) cho iOS để scale nhanh hơn SKAN?',
      summary: 'Bật Meta AEM qua MMP hoặc Facebook SDK giúp gỡ giới hạn 9 chiến dịch SKAN, tối ưu sự kiện gần như realtime và thoát lỗi Null.',
      questionDetail: 'Chạy Meta iOS theo SKAN bị giới hạn tối đa 9 chiến dịch và báo cáo doanh thu bị trễ tới 48–72h. Làm sao để chuyển sang chạy Meta AEM chuẩn cho iOS?',
      rootCauseTitle: 'Tại Sao Meta AEM Hiệu Quả Hơn SKAN Thuần Với Đa Số App iOS',
      rootCausePoints: [
        'Meta AEM gỡ bỏ giới hạn 9 chiến dịch/app của SKAN và trả báo cáo chuyển đổi chỉ sau vài giờ thay vì chờ 2–3 ngày.',
        'AEM không bị dính lỗi Null (trống giá trị chuyển đổi) do ngưỡng ẩn danh đám đông ở ngân sách nhỏ ($50–$200/ngày).',
        'Mở khóa mượt mà cả AEO (tối ưu sự kiện) lẫn VO (tối ưu giá trị ROAS) cho iOS.',
      ],
      acceptedAnswerIntro: 'Thực hiện đúng 3 bước kỹ thuật sau để bật Meta AEM:',
      steps: [
        {
          title: 'Cập nhật Facebook SDK (v16.1+) hoặc bật kết nối AEM S2S trên MMP',
          detail: 'Trong Adjust hoặc AppsFlyer -> Partner Meta -> bật công tắc "Aggregated Event Measurement (AEM)" để đồng bộ sự kiện server-to-server.',
        },
        {
          title: 'Kiểm tra trạng thái Eligible trong Meta Events Manager',
          detail: 'Vào Events Manager -> Chọn App -> Cài đặt -> xác nhận mục "Aggregated Event Measurement" hiển thị trạng thái Ready / Đủ điều kiện.',
        },
        {
          title: 'Lên chiến dịch iOS AAA mới và TẮT nút chọn "Chiến dịch iOS 14+ (SKAN)"',
          detail: 'Khi tắt SKAN và app đủ điều kiện AEM, Meta sẽ tự chạy đo lường AEM cho toàn bộ chiến dịch iOS đó.',
        },
      ],
      avoidMistakes: [
        'Bắn sự kiện mua hàng hoặc doanh thu quảng cáo nhưng thiếu trường `currency` hoặc `value`.',
        'Chạy song song cả chiến dịch SKAN và chiến dịch AEM trong cùng 1 quốc gia iOS gây xung đột phân bổ.',
      ],
    },
  },
  {
    slug: 'meta-ads-app-not-showing-in-events-manager-fix',
    category: 'meta-tiktok',
    level: 'fresher',
    votes: 127,
    viewsLabel: '11.2k',
    updatedAt: '2026-12-08',
    tags: ['meta-ads', 'facebook-sdk', 'events-manager', 'app-id', 'setup-error'],
    relatedLessonId: '4.1',
    relatedTab: 'meta-sim',
    en: {
      title: 'I integrated Facebook SDK & MMP, why does Meta Ads Manager say "App Not Activated" or hide my App ID?',
      summary: 'Resolve the 4 exact permission & configuration disconnects between Meta Developer Portal, Business Manager, and Events Manager.',
      questionDetail: 'Our developers integrated the Facebook SDK and Adjust SDK, and the app is live on Google Play. Yet when creating a Meta App Campaign, the app is missing or shows "App events not received / App not activated". How do we fix this?',
      rootCauseTitle: '4 Missing Links in Meta App Setup',
      rootCausePoints: [
        'App is still in "Development Mode" instead of "Live Mode" inside Meta for Developers (`developers.facebook.com`).',
        'Ad Account ID is not authorized inside Meta Developer App Settings -> Advanced -> Authorized Ad Account IDs.',
        'Google Play Package Name / Key Hash or Apple App Store ID is missing under Basic Settings -> Add Platform.',
        'Facebook SDK `AutoLogAppEventsEnabled` is disabled or no test device has fired `fb_mobile_activate_app` yet.',
      ],
      acceptedAnswerIntro: 'Run this 4-step Meta App Activation checklist in 10 minutes:',
      steps: [
        {
          title: 'Switch the Meta App to Live Mode & Add Store Platform Details',
          detail: 'In Meta Developer Console -> Settings -> Basic, add your Privacy Policy URL, select Android/iOS platform, enter the exact Google Play Package Name / App Store ID, and toggle App Mode to Live.',
        },
        {
          title: 'Link the App inside Meta Business Portfolio AND Authorize Ad Account IDs',
          detail: 'Go to Business Settings -> Accounts -> Apps -> Add App ID -> Assign your Ad Account. Also paste your Ad Account ID into Developer Portal -> Settings -> Advanced -> Advertising Accounts.',
        },
        {
          title: 'Fire 1 Live Test Install / Open & Verify in Events Manager Test Events',
          detail: 'Open the installed app on a real phone (or fire a test event from Adjust/AppsFlyer) and verify `fb_mobile_activate_app` turns green in Events Manager.',
        },
      ],
      avoidMistakes: [
        'Entering the Android SHA-1 instead of the Base64 Key Hash in Facebook Android Platform settings.',
        'Connecting the App ID to a personal Facebook profile instead of the Studio’s Meta Business Manager.',
      ],
    },
    vi: {
      title: 'Đã gắn Facebook SDK & MMP nhưng Meta không hiện App ID hoặc báo "App Not Activated" — sửa thế nào?',
      summary: 'Gỡ nhanh 4 lỗi phân quyền kinh điển giữa Meta Developer Portal, Business Manager và Events Manager chỉ trong 10 phút.',
      questionDetail: 'Dev đã gắn xong Facebook SDK và Adjust, app cũng đã lên Google Play rồi nhưng khi tạo chiến dịch trên Meta Ads Manager không tìm thấy App hoặc bị báo "Chưa kích hoạt sự kiện ứng dụng". Khắc phục ra sao?',
      rootCauseTitle: '4 Mắt Xích Hay Quên Khi Cài Đặt App Trên Meta',
      rootCausePoints: [
        'Ứng dụng trên `developers.facebook.com` vẫn đang để chế độ "Development" (Phát triển) chưa bật sang "Live" (Công khai).',
        'Chưa dán ID Tài khoản quảng cáo vào mục Authorized Ad Account IDs trong phần Cài đặt nâng cao của Meta Developer.',
        'Chưa thêm nền tảng Android (Package Name + Key Hash) hoặc iOS (App Store ID) trong Cài đặt cơ bản.',
        'Chưa có thiết bị thật mở app để bắn sự kiện kích hoạt đầu tiên (`fb_mobile_activate_app`).',
      ],
      acceptedAnswerIntro: 'Rà soát đúng 3 bước dưới đây là Meta sẽ nhận App ngay:',
      steps: [
        {
          title: 'Bật App sang chế độ Live & điền đủ Package Name / Store ID',
          detail: 'Vào Meta Developer -> Settings -> Basic: điền link Privacy Policy, thêm nền tảng Android/iOS đúng Package Name rồi gạt công tắc sang Live.',
        },
        {
          title: 'Gắn App vào Meta Business Manager VÀ cấp quyền cho Ad Account ID',
          detail: 'Trong Business Settings -> Tài khoản -> Ứng dụng -> Thêm App ID và gán tài sản cho Tài khoản quảng cáo. Đồng thời dán ID Tài khoản quảng cáo vào mục Settings -> Advanced của App.',
        },
        {
          title: 'Mở app trên máy thật và kiểm tra xanh tín hiệu trong Events Manager',
          detail: 'Mở app trên điện thoại thật (hoặc gửi sự kiện test từ Adjust/AppsFlyer) để sự kiện `fb_mobile_activate_app` hiện màu xanh.',
        },
      ],
      avoidMistakes: [
        'Dán mã SHA-1 thay vì mã Key Hash dạng Base64 vào cấu hình Android của Facebook.',
        'Tạo App ID bằng tài khoản cá nhân mà không đưa vào Business Manager của Studio.',
      ],
    },
  },
  {
    slug: 'tiktok-spark-ads-auth-code-expired-delivery-drop',
    category: 'meta-tiktok',
    level: 'fresher',
    votes: 112,
    viewsLabel: '6.9k',
    updatedAt: '2026-12-08',
    tags: ['tiktok-ads', 'spark-ads', 'auth-code', 'zero-spend', 'music-copyright'],
    relatedLessonId: '4.2',
    relatedTab: 'tiktok-sim',
    en: {
      title: 'My winning TikTok Spark Ad suddenly dropped to $0 spend — how do I check Auth Code expiry & music flags?',
      summary: 'Diagnose expired creator Spark Ad authorization codes, non-commercial audio takedowns, and sudden creator post deletions.',
      questionDetail: 'A TikTok Spark Ad video was scaling smoothly at $400/day with $0.45 CPI, then overnight impressions dropped straight to 0 while the ad group still shows Active. What happened?',
      rootCauseTitle: '3 Silent Killers Specific to TikTok Spark Ads',
      rootCausePoints: [
        'The creator generated a 7-day or 30-day Spark Ads Authorization Code that silently expired.',
        'The organic TikTok video used a trending personal sound instead of TikTok Commercial Music Library (CML), causing delayed copyright muting/blocking.',
        'The creator edited privacy settings, pinned a conflicting link, or deleted/archived the organic post.',
      ],
      acceptedAnswerIntro: 'Check Assets -> Creative -> Spark Ads Posts immediately and follow this recovery flow:',
      steps: [
        {
          title: 'Verify Expiration Date in TikTok Ads Manager -> Assets -> Spark Ads',
          detail: 'Look at the "Authorization Status" column. If expired, ask the creator to extend authorization for 365 days (always request 365-day codes upfront in creator contracts).',
        },
        {
          title: 'Check Commercial Music Library (CML) Compliance',
          detail: 'If TikTok muted or flagged the audio, re-upload the clean raw video as a Dark Post (Non-Spark) using licensed Commercial Audio so scaling resumes within 1 hour.',
        },
        {
          title: 'Always keep 2 backup Dark Post variations inside your scaling Ad Group',
          detail: 'Never rely on a single Spark Ad inside an Ad Group—having 2 backup native uploads prevents total spend collapse if a creator deletes their post.',
        },
      ],
      avoidMistakes: [
        'Accepting default 7-day Spark Ad codes from UGC creators.',
        'Using copyrighted Billboard / viral personal sounds in paid TikTok app ads.',
      ],
    },
    vi: {
      title: 'Video TikTok Spark Ads đang win bỗng tụt spend về $0 — kiểm tra hạn Auth Code & lỗi nhạc thế nào?',
      summary: 'Xử lý nhanh 3 lỗi ngầm đặc trưng của TikTok Spark Ads: hết hạn mã ủy quyền, dính bản quyền nhạc thương mại và creator ẩn bài.',
      questionDetail: 'Video TikTok Spark Ads của mình đang chạy rất mượt $400/ngày với CPI $0.45, bỗng sau một đêm hiển thị rơi thẳng về 0 dù nhóm quảng cáo vẫn bật xanh. Nguyên nhân là gì?',
      rootCauseTitle: '3 Lỗi Ngầm Chỉ Gặp Trên TikTok Spark Ads',
      rootCausePoints: [
        'Mã ủy quyền (Authorization Code) mà Creator cấp chỉ có hạn 7 ngày hoặc 30 ngày và vừa hết hạn.',
        'Video dùng nhạc trend cá nhân thay vì nhạc trong Thư viện Thương mại (Commercial Music Library) nên bị hệ thống quét bản quyền tắt tiếng/chặn phân phối.',
        'Creator tự ẩn bài, chuyển sang chế độ riêng tư hoặc xóa video gốc trên kênh.',
      ],
      acceptedAnswerIntro: 'Vào ngay mục Tài sản (Assets) -> Bài đăng Spark Ads để kiểm tra và cứu camp theo 3 bước:',
      steps: [
        {
          title: 'Kiểm tra cột Trạng thái ủy quyền (Authorization Status)',
          detail: 'Nếu mã đã hết hạn, liên hệ Creator gia hạn lên 365 ngày (kinh nghiệm: luôn yêu cầu mã 365 ngày ngay khi ký booking UGC).',
        },
        {
          title: 'Đổi sang nhạc Commercial Music Library hoặc đẩy bản Dark Post dự phòng',
          detail: 'Nếu dính lỗi nhạc bản quyền, xuất lại file video sạch với nhạc thương mại rồi chạy dưới dạng Dark Post để khôi phục chi tiêu ngay trong 1 giờ.',
        },
        {
          title: 'Luôn để sẵn ít nhất 2 video dự phòng trong cùng nhóm quảng cáo Scale',
          detail: 'Không bao giờ để cả nhóm quảng cáo phụ thuộc vào duy nhất 1 bài Spark Ads của Creator.',
        },
      ],
      avoidMistakes: [
        'Nhận mã Spark Ads mặc định 7 ngày từ KOC/Creator.',
        'Dùng nhạc thịnh hành có bản quyền cá nhân cho video chạy quảng cáo trả phí.',
      ],
    },
  },
  {
    slug: 'tiktok-app-ads-cpa-vs-vbo-value-optimization',
    category: 'meta-tiktok',
    level: 'junior',
    votes: 121,
    viewsLabel: '7.5k',
    updatedAt: '2026-12-08',
    tags: ['tiktok-ads', 'vbo', 'aeo', 'value-optimization', 'roas'],
    relatedLessonId: '4.2',
    relatedTab: 'tiktok-sim',
    en: {
      title: 'When should I switch from TikTok App Install to AEO or VBO (Value-Based Optimization)?',
      summary: 'Hit TikTok’s exact weekly conversion minimums and postback requirements before unlocking Value-Based Optimization (tROAS).',
      questionDetail: 'My TikTok App Install campaigns bring super cheap installs ($0.35 CPI), but Day-7 ROAS is only 18%. Should I switch straight to TikTok Value-Based Optimization (VBO) right now?',
      rootCauseTitle: 'Why Switching Too Early to TikTok VBO Causes Zero Delivery',
      rootCausePoints: [
        'TikTok VBO requires consistent in-app revenue events (Purchase or Ad Revenue) already flowing via MMP for at least 7–14 days.',
        'Switching with fewer than 20–30 attributed revenue events per week starves TikTok’s bidding model, resulting in $0 spend or sky-high CPM.',
        'For IAA apps, standard Purchase VBO will not work unless you explicitly enable TikTok Ad Revenue Optimization (IAA VBO).',
      ],
      acceptedAnswerIntro: 'Follow TikTok’s 3-step graduation ladder (MAI -> AEO -> VBO):',
      steps: [
        {
          title: 'Stage 1: MAI (Install) only to validate Creative IPM & collect initial events',
          detail: 'Spend $300–$800 on MAI solely to find 3+ winning creatives with CTR > 1.2% and verify your MMP fires `Purchase` or `AdImpression` back to TikTok.',
        },
        {
          title: 'Stage 2: Graduate to AEO (App Event Optimization) on a high-volume proxy event',
          detail: 'Optimize for `StartTrial`, `CompleteTutorial`, or `AdView_5` until the campaign consistently hits 50+ events/week per ad group.',
          formulaOrCode: 'TikTok VBO Eligibility:\nIAP/Sub VBO: >= 20–30 Purchase events/week + 14 days postback history\nIAA VBO: ILRD Ad Revenue postback enabled on Adjust/AppsFlyer',
        },
        {
          title: 'Stage 3: Launch VBO (Highest Value first, then Min ROAS)',
          detail: 'Start VBO using "Highest Value" (no hard ROAS cap) for 5–7 days to establish baseline clearing price, then introduce a realistic Min ROAS target.',
        },
      ],
      avoidMistakes: [
        'Setting a strict 100% Day-1 Min ROAS cap on Day 1 of a brand-new VBO campaign.',
        'Forgetting to pass `value` and `currency` inside the TikTok MMP event mapping table.',
      ],
    },
    vi: {
      title: 'Khi nào nên chuyển từ TikTok App Install sang AEO hoặc VBO (Value-Based Optimization)?',
      summary: 'Đạt đủ ngưỡng sự kiện tuần và lịch sử postback doanh thu trước khi mở khóa TikTok VBO để không bị tắc phân phối.',
      questionDetail: 'Chiến dịch TikTok App Install kéo lượt cài rất rẻ ($0.35/CPI) nhưng ROAS D7 chỉ đạt 18%. Mình có nên chuyển thẳng sang chạy tối ưu giá trị VBO (tROAS) ngay bây giờ không?',
      rootCauseTitle: 'Lý Do Chuyển Sang TikTok VBO Quá Sớm Dễ Bị 0 Chi Tiêu',
      rootCausePoints: [
        'TikTok VBO đòi hỏi dữ liệu doanh thu (Purchase hoặc Ad Revenue) đã bắn liên tục qua MMP ít nhất 7–14 ngày.',
        'Chuyển sang VBO khi dưới 20–30 sự kiện doanh thu/tuần sẽ làm máy học thiếu dữ liệu và đứng yên.',
        'Với app kiếm tiền quảng cáo (IAA), cần bật đúng chế độ TikTok Ad Revenue Optimization (IAA VBO) chứ không dùng Purchase VBO.',
      ],
      acceptedAnswerIntro: 'Đi đúng lộ trình 3 bậc MAI → AEO → VBO trên TikTok:',
      steps: [
        {
          title: 'Bậc 1: Dùng MAI (Install) để tìm Creative thắng & kiểm tra postback',
          detail: 'Chi $300–$800 lọc ra tối thiểu 3 video có CTR > 1.2% và chắc chắn MMP đã bắn đủ sự kiện về TikTok.',
        },
        {
          title: 'Bậc 2: Lên AEO tối ưu sự kiện trung gian có sản lượng lớn',
          detail: 'Tối ưu theo `StartTrial`, `CompleteTutorial` hoặc `AdView_5` để đạt đều >= 50 sự kiện/tuần cho mỗi nhóm quảng cáo.',
          formulaOrCode: 'Điều kiện mở TikTok VBO:\nIAP/Sub VBO: >= 20–30 Purchase/tuần + 14 ngày lịch sử postback\nIAA VBO: Đã bật truyền ILRD Ad Revenue trên Adjust/AppsFlyer',
        },
        {
          title: 'Bậc 3: Mở VBO bằng "Highest Value" trước rồi mới đặt trần Min ROAS',
          detail: 'Chạy chế độ Highest Value 5–7 ngày đầu để đo mặt bằng ROAS thật, sau đó mới đặt mức Min ROAS hợp lý.',
        },
      ],
      avoidMistakes: [
        'Đặt ngay mức Min ROAS D1 = 100% ở ngày đầu mở camp VBO.',
        'Quên map trường `value` và `currency` trên MMP khi cấu hình sự kiện gửi sang TikTok.',
      ],
    },
  },
  {
    slug: 'snapchat-pinterest-reddit-app-ua-viability',
    category: 'meta-tiktok',
    level: 'advanced',
    votes: 96,
    viewsLabel: '5.4k',
    updatedAt: '2026-12-08',
    tags: ['channel-diversification', 'snapchat-ads', 'reddit-ads', 'apple-search-ads', 'scaling'],
    relatedLessonId: '5.3',
    relatedTab: 'ua-academy',
    en: {
      title: 'When should we diversify beyond Meta & Google into Snapchat, Reddit, or Apple Search Ads?',
      summary: 'A practical studio channel-expansion sequence based on monthly spend level, app vertical, and diminishing marginal ROAS.',
      questionDetail: 'We are spending $1,500/day across Google AC and Meta AAA. Whenever we raise budgets further, CPI jumps 25%. Which secondary UA channel should we test first?',
      rootCauseTitle: 'Why Testing Random Secondary Channels Too Early Wastes Focus',
      rootCausePoints: [
        'Every new ad network demands unique creative specs, fresh MMP postback setup, and 2–3 weeks of learning budget ($3,000–$5,000 minimum).',
        'Before opening a 4th channel, 70% of studios actually have untapped creative or GEO headroom left inside Google/Meta.',
      ],
      acceptedAnswerIntro: 'Expand into new channels strictly in this priority order matched to your app vertical:',
      steps: [
        {
          title: '1st Expansion (iOS Subscription & Utility): Apple Search Ads (ASA)',
          detail: 'Highest purchase intent on iOS with zero video production overhead—capture Brand, Generic, and Competitor exact-match keywords first.',
        },
        {
          title: '2nd Expansion (IAA & Hybrid Games/Utilities): AppLovin & Mintegral',
          detail: 'Unlocks huge non-social in-app video & playable inventory with strong Ad ROAS bidding.',
        },
        {
          title: '3rd Expansion (Gen-Z Social & Niche Tools): TikTok -> Snapchat -> Reddit',
          detail: 'Use TikTok & Snapchat for Gen-Z consumer/camera/battery/social apps (US/EU/MENA); use Reddit Ads strictly for high-LTV tech, productivity, and finance apps targeting exact subreddits.',
        },
      ],
      avoidMistakes: [
        'Spreading a $300/day budget thinly across 6 ad networks (none will ever exit learning).',
        'Copying polished corporate banners onto Reddit or Snapchat where native raw creative is mandatory.',
      ],
    },
    vi: {
      title: 'Khi nào nên mở rộng UA sang Apple Search Ads, AppLovin, Snapchat hay Reddit khi Meta & Google chạm trần?',
      summary: 'Thứ tự ưu tiên mở rộng kênh UA mới chuẩn Studio dựa theo dòng ứng dụng và ngưỡng ngân sách ngày.',
      questionDetail: 'Team mình đang tiêu $1,500/ngày trên Google AC và Meta AAA, nhưng cứ tăng thêm ngân sách là CPI lại tăng 25%. Nên mở thêm kênh nào tiếp theo để scale hiệu quả nhất?',
      rootCauseTitle: 'Tại Sao Mở Kênh Mới Quá Sớm Dễ Gây Phân Tán Nguồn Lực',
      rootCausePoints: [
        'Mỗi kênh quảng cáo mới đều tốn công làm định dạng Creative riêng, cấu hình lại MMP và mất $3,000–$5,000 học máy trong 2–3 tuần đầu.',
        'Trước khi mở kênh thứ 4, đa số Studio vẫn còn nhiều dư địa Creative và GEO chưa khai thác hết trên Meta/Google.',
      ],
      acceptedAnswerIntro: 'Hãy mở rộng kênh mới đúng theo thứ tự ưu tiên theo dòng app sau:',
      steps: [
        {
          title: 'Ưu tiên 1 (App iOS Subscription & Utility): Apple Search Ads (ASA)',
          detail: 'Ý định tải cao nhất trên iOS và không cần quay video — gom gọn nhóm từ khóa Thương hiệu, Từ khóa chung và Từ khóa đối thủ trước.',
        },
        {
          title: 'Ưu tiên 2 (App IAA & Game Hybrid): AppLovin & Mintegral',
          detail: 'Mở kho hiển thị in-app khổng lồ với thuật toán đấu thầu Ad ROAS cực mạnh.',
        },
        {
          title: 'Ưu tiên 3 (App Gen-Z & Công cụ ngách): TikTok → Snapchat → Reddit',
          detail: 'TikTok & Snapchat mạnh cho app giới trẻ/giải trí tại Mỹ/Châu Âu/Trung Đông; Reddit Ads hiệu quả nhất cho app Công nghệ, Tài chính, Năng suất nhắm đúng subreddit chuyên môn.',
        },
      ],
      avoidMistakes: [
        'Rải ngân sách nhỏ $300/ngày ra 5–6 mạng quảng cáo khiến không mạng nào thoát được Learning Phase.',
        'Mang banner cứng nhắc lên chạy trên Reddit hoặc Snapchat.',
      ],
    },
  },
  {
    slug: 'adjust-appsflyer-ad-revenue-ilrd-discrepancy',
    category: 'mmp-skan',
    level: 'junior',
    votes: 164,
    viewsLabel: '12.1k',
    updatedAt: '2026-12-08',
    tags: ['ilrd', 'ad-revenue', 'adjust', 'appsflyer', 'admob', 'applovin-max'],
    relatedLessonId: '2.2',
    relatedTab: 'mmp-sim',
    en: {
      title: 'Why is ILRD Ad Revenue in Adjust / AppsFlyer 15–30% lower than AdMob or AppLovin MAX?',
      summary: 'Diagnose estimated vs finalized eCPM, missing ad-format callbacks (App Open/Native), and timezone mismatches in ILRD ad revenue tracking.',
      questionDetail: 'AdMob & AppLovin MAX report $1,000/day in ad revenue, but Adjust/AppsFlyer ILRD only shows $740/day (-26% discrepancy). This makes our MMP ROAS look artificially unprofitable. How do we fix this?',
      rootCauseTitle: '4 Common Causes of ILRD Ad Revenue Discrepancy',
      rootCausePoints: [
        'Developers attached `onPaidEvent` / `OnAdRevenuePaid` listeners to Interstitial & Rewarded ads, but forgot Banner, Native, or App Open ads!',
        'Value unit bug: passing AdMob `valueMicros` without dividing by `1,000,000` (or dividing twice) or sending local currency instead of USD.',
        'Estimated vs Finalized eCPM: client-side SDK ILRD uses real-time estimated eCPM, while AdMob/MAX dashboard updates with finalized waterfall eCPM 24h later (normally ±5–10% variance).',
        'Timezone mismatch: AdMob defaults to PST (UTC-8) while MMP reports in UTC (0) or local timezone.',
      ],
      acceptedAnswerIntro: 'A healthy ILRD discrepancy is strictly <= 5–8%. Run this 3-step engineering & MMP audit to close the gap:',
      steps: [
        {
          title: 'Audit EVERY Ad Format Callback in Android & iOS Codebase',
          detail: 'Verify that Banner, Native, App Open, Interstitial, AND Rewarded Video all call `Adjust.trackAdRevenue()` or `AppsFlyerAdRevenue.logAdRevenue()` on paid impression.',
          formulaOrCode: '// AdMob Android valueMicros -> USD:\ndouble revenueUsd = adValue.getValueMicros() / 1_000_000.0;\n// Verify ALL 5 formats trigger the callback!',
        },
        {
          title: 'Align Currency & Timezone Before Comparing Totals',
          detail: 'Compare 7-day rolling totals in UTC (rather than single calendar days) and confirm currency is strictly `"USD"`.',
        },
        {
          title: 'Verify AdMob Pingback vs AppLovin MAX Client ILRD',
          detail: 'If using AppLovin MAX, ensure `MAX` is selected as the single ad revenue source—never fire BOTH AdMob SDK ILRD and MAX ILRD simultaneously (causes double counting!).',
        },
      ],
      avoidMistakes: [
        'Forgetting App Open and Native ad units (often 20–35% of total utility app ad revenue!).',
        'Enabling both S2S API revenue pull AND client-side SDK ILRD on the same ad source at the same time.',
      ],
    },
    vi: {
      title: 'Doanh thu quảng cáo (ILRD) trên Adjust / AppsFlyer lệch 15–30% so với AdMob / AppLovin MAX — sửa thế nào?',
      summary: 'Tìm đúng nguyên nhân hụt doanh thu ILRD: quên gắn callback cho App Open/Native, sai đơn vị valueMicros hay lệch múi giờ.',
      questionDetail: 'Trên AdMob và AppLovin MAX báo doanh thu $1,000/ngày nhưng trên Adjust/AppsFlyer chỉ ghi nhận $740/ngày (lệch 26%) làm ROAS trên MMP bị tụt oan. Nguyên nhân và cách sửa?',
      rootCauseTitle: '4 Nguyên Nhân Chính Gây Lệch Số Ad Revenue Giữa MMP Và Mediation',
      rootCausePoints: [
        'Dev mới chỉ gắn hàm `onPaidEvent` / `OnAdRevenuePaid` cho Interstitial & Rewarded mà QUÊN gắn cho Banner, Native hoặc App Open Ad.',
        'Lỗi đơn vị tiền: truyền `valueMicros` của AdMob quên chia `1,000,000` hoặc truyền sai mã tiền tệ thay vì `"USD"`.',
        'Chênh lệch giữa eCPM ước tính realtime từ SDK và eCPM chốt sổ sau 24h của mạng quảng cáo (bình thường lệch ±5–8%).',
        'Lệch múi giờ: AdMob thường chạy PST (UTC-8) trong khi MMP chạy UTC hoặc UTC+7.',
      ],
      acceptedAnswerIntro: 'Độ lệch ILRD chuẩn Studio chỉ được nằm trong mức <= 5–8%. Rà soát ngay 3 điểm sau:',
      steps: [
        {
          title: 'Kiểm tra đủ Callback trên CẢ 5 định dạng quảng cáo',
          detail: 'Xác nhận Banner, Native, App Open, Interstitial và Rewarded Video đều gọi hàm bắn Ad Revenue về Adjust/AppsFlyer.',
          formulaOrCode: '// Quy đổi chuẩn AdMob Android sang USD:\ndouble revenueUsd = adValue.getValueMicros() / 1_000_000.0;\n// Bắt buộc gắn đủ cả 5 format quảng cáo!',
        },
        {
          title: 'Đối chiếu tổng 7 ngày cùng múi giờ UTC và chuẩn đơn vị USD',
          detail: 'Không so sánh lẻ 1 ngày hôm nay; hãy đối chiếu tổng 7 ngày gần nhất cùng chuẩn UTC.',
        },
        {
          title: 'Tránh bật trùng nguồn Mediation và Ad Network',
          detail: 'Nếu dùng AppLovin MAX làm Mediation thì chỉ lấy ILRD từ duy nhất SDK MAX, không bắn song song cả callback của AdMob SDK gây nhân đôi doanh thu.',
        },
      ],
      avoidMistakes: [
        'Bỏ sót App Open Ad và Native Ad (2 định dạng thường chiếm 20–35% doanh thu app tiện ích).',
        'Bật đồng thời cả kết nối API kéo doanh thu lẫn Client SDK ILRD trên cùng một mạng quảng cáo.',
      ],
    },
  },
  {
    slug: 'ios-att-opt-in-rate-below-20-percent-fix',
    category: 'mmp-skan',
    level: 'fresher',
    votes: 135,
    viewsLabel: '8.7k',
    updatedAt: '2026-12-08',
    tags: ['ios', 'att-prompt', 'idfa', 'opt-in-rate', 'ecpm'],
    relatedLessonId: '2.3',
    relatedTab: 'mmp-sim',
    en: {
      title: 'Our iOS ATT opt-in rate is stuck below 20% and iOS CPI is spiking — how do we raise it safely?',
      summary: 'Move ATT trigger timing out of the cold splash screen, add an Apple-compliant pre-prompt primer, and fix iOS 17/18 active-state bugs.',
      questionDetail: 'Only 16% of our new iOS users tap "Allow" on the App Tracking Transparency prompt. Our iOS AdMob eCPM is terrible and Meta/Google iOS campaigns struggle to exit learning. How can we lift ATT opt-in to 35–45%?',
      rootCauseTitle: 'Why Most Apps Suffer Below-20% ATT Opt-In',
      rootCausePoints: [
        'Calling the ATT dialog on Second 0 of app open before the user has any context or trust.',
        'Stacking Notification + Location + ATT prompts consecutively, causing reflexive "Don’t Allow" taps.',
        'iOS 15–18 silently ignores `requestTrackingAuthorization` if called before `UIApplication.shared.applicationState == .active`.',
      ],
      acceptedAnswerIntro: 'Apply these 3 Apple-approved UX changes to lift opt-in by +15–25 points:',
      steps: [
        {
          title: 'Delay ATT until after Onboarding Slide 2 or first value interaction',
          detail: 'Let the user experience 10–20 seconds of clean UI before asking for tracking permission.',
        },
        {
          title: 'Show a concise, transparent Pre-Prompt Primer right before the system dialog',
          detail: 'Explain clearly that allowing tracking helps keep the app free and delivers relevant content/offers—with a single clean "Continue" CTA.',
        },
        {
          title: 'Ensure ATT is invoked strictly inside applicationDidBecomeActive',
          detail: 'Add a 0.5–1.0s delay after the app enters `.active` state so iOS never silently drops the dialog.',
        },
      ],
      avoidMistakes: [
        'Offering coins, Pro days, or ad removal in exchange for tapping "Allow" (instant Apple rejection).',
        'Showing a fake "Allow / Don’t Allow" pre-dialog that tries to block users who tap "Don’t Allow".',
      ],
    },
    vi: {
      title: 'Tỷ lệ đồng ý ATT trên iOS dưới 20% làm CPI tăng vọt & eCPM thấp — tối ưu thế nào?',
      summary: 'Dời thời điểm bật ATT khỏi màn Splash, thêm màn Pre-Prompt chuẩn Apple và sửa lỗi gọi hàm bị nuốt trên iOS 17/18.',
      questionDetail: 'Chỉ 16% người dùng iOS bấm "Cho phép" (Allow) trên hộp thoại ATT khiến eCPM AdMob rất thấp và camp Meta/Google iOS khó học. Làm sao nâng tỷ lệ này lên 35–45% mà không bị Apple từ chối?',
      rootCauseTitle: '3 Nguyên Nhân Khiến Tỷ Lệ ATT Opt-In Tụt Dưới 20%',
      rootCausePoints: [
        'Bật popup ATT ngay giây thứ 0 khi vừa mở app lúc người dùng chưa hề có niềm tin.',
        'Bật dồn dập xin quyền Thông báo + Vị trí + ATT liên tiếp khiến người dùng bấm từ chối theo phản xạ.',
        'Gọi `requestTrackingAuthorization` trước khi app vào trạng thái `.active` hoàn toàn khiến iOS 17/18 bỏ qua im lặng.',
      ],
      acceptedAnswerIntro: 'Áp dụng 3 điều chỉnh hợp lệ 100% với Apple Policy sau:',
      steps: [
        {
          title: 'Dời ATT sang sau màn Onboarding số 2 hoặc sau thao tác giá trị đầu tiên',
          detail: 'Cho người dùng trải nghiệm 10–20 giây giao diện sạch trước khi hiện màn giải thích.',
        },
        {
          title: 'Thêm màn hình Pre-Prompt ngắn gọn, minh bạch ngay trước hộp thoại hệ thống',
          detail: 'Giải thích tự nhiên rằng quyền này giúp duy trì ứng dụng miễn phí và hiển thị nội dung phù hợp hơn, chỉ dùng 1 nút "Tiếp tục".',
        },
        {
          title: 'Chỉ gọi hàm ATT sau khi ứng dụng đã ở trạng thái applicationDidBecomeActive',
          detail: 'Thêm độ trễ 0.5–1.0 giây sau khi active để đảm bảo 100% thiết bị đủ điều kiện đều hiện được hộp thoại.',
        },
      ],
      avoidMistakes: [
        'Tặng thưởng xu hoặc mở khóa tính năng để đổi lấy nút "Cho phép theo dõi" (Apple khóa duyệt ngay).',
        'Vẽ mũi tên chỉ vào nút Allow hoặc làm nút từ chối giả.',
      ],
    },
  },
  {
    slug: 'google-play-install-referrer-missing-organic-inflation',
    category: 'mmp-skan',
    level: 'junior',
    votes: 129,
    viewsLabel: '7.8k',
    updatedAt: '2026-12-08',
    tags: ['android', 'install-referrer', 'organic-inflation', 'ad-id', 'proguard'],
    relatedLessonId: '2.2',
    relatedTab: 'mmp-sim',
    en: {
      title: 'Why did Organic installs suddenly spike on MMP while Paid Android installs dropped after our new release?',
      summary: 'Catch missing `AD_ID` manifest permission, stripped Play Install Referrer classes under R8/ProGuard, or broken Meta Decryption Keys.',
      questionDetail: 'We kept daily Google & Meta Android spend flat at $800/day, but right after pushing version 2.4 to Google Play, Paid Installs on Adjust/AppsFlyer fell by 45% while Organic jumped by the exact same amount. What broke?',
      rootCauseTitle: '3 Release-Build Bugs That Misattribute Paid Installs as Organic',
      rootCausePoints: [
        'Upgrading `targetSdkVersion` to 33/34/35 without explicitly declaring `<uses-permission android:name="com.google.android.gms.permission.AD_ID"/>` zeroes out GAID for all users.',
        'R8 / ProGuard minification stripped Google Play Install Referrer library classes in the Release AAB.',
        'MMP SDK initialization was moved behind an async consent screen, delaying first-open reporting past the attribution window.',
      ],
      acceptedAnswerIntro: 'Audit your latest Release AAB immediately with these 3 engineering checks:',
      steps: [
        {
          title: 'Inspect the merged Release AndroidManifest.xml for AD_ID permission',
          detail: 'Open the built `.aab` in Android Studio APK Analyzer -> `AndroidManifest.xml` and confirm `com.google.android.gms.permission.AD_ID` is present and NOT removed via `tools:node="remove"`.',
          formulaOrCode: '<uses-permission android:name="com.google.android.gms.permission.AD_ID" />\n// ProGuard keep rule:\n-keep class com.android.installreferrer.** { *; }',
        },
        {
          title: 'Add explicit ProGuard keep rules for Install Referrer & MMP SDK',
          detail: 'Keep `com.android.installreferrer.**` and your Adjust/AppsFlyer SDK packages from obfuscation.',
        },
        {
          title: 'Initialize MMP SDK inside Application.onCreate() before UI screens',
          detail: 'Never delay MMP SDK startup until after registration or onboarding completes—always initialize on cold launch (respecting GDPR consent flags cleanly).',
        },
      ],
      avoidMistakes: [
        'Testing attribution only on Debug APKs where R8/ProGuard shrinking is turned off.',
        'Assuming the jump in Organic is real ASO growth without checking Paid Install drop on the exact release date.',
      ],
    },
    vi: {
      title: 'Tại sao sau bản update mới tỷ lệ Organic trên MMP bỗng tăng vọt còn Paid Android lại tụt mạnh?',
      summary: 'Bắt ngay 3 lỗi kỹ thuật trong bản build Release Android: thiếu quyền AD_ID, R8/ProGuard xóa mất Install Referrer hoặc khởi tạo MMP quá muộn.',
      questionDetail: 'Ngân sách chạy Google & Meta Android vẫn giữ nguyên $800/ngày, nhưng ngay sau khi tung bản update 2.4 lên Google Play thì Paid Install trên Adjust/AppsFlyer tụt 45% còn Organic tăng đúng bằng từng đó. Lỗi ở đâu?',
      rootCauseTitle: '3 Lỗi Bản Build Release Khiến Lượt Cài Trả Phí Bị Gán Nhầm Sang Organic',
      rootCausePoints: [
        'Nâng `targetSdkVersion` lên 33/34/35 nhưng quên khai báo quyền `com.google.android.gms.permission.AD_ID` làm GAID bị xóa về 0 toàn bộ.',
        'R8 / ProGuard ở bản Release nén code và vô tình xóa mất class của thư viện Google Play Install Referrer.',
        'Đưa hàm khởi tạo SDK MMP ra sau màn hình đăng ký/onboarding thay vì khởi tạo ngay trong `Application.onCreate()`.',
      ],
      acceptedAnswerIntro: 'Kiểm tra ngay file `.aab` bản Release vừa đẩy lên Store theo 3 bước:',
      steps: [
        {
          title: 'Soi file AndroidManifest.xml đã gộp trong file AAB tìm quyền AD_ID',
          detail: 'Mở file `.aab` bằng APK Analyzer trong Android Studio, kiểm tra chắc chắn có dòng `AD_ID` và không bị thư viện nào ghi `tools:node="remove"`.',
          formulaOrCode: '<uses-permission android:name="com.google.android.gms.permission.AD_ID" />\n// Luật ProGuard bắt buộc:\n-keep class com.android.installreferrer.** { *; }',
        },
        {
          title: 'Thêm luật `-keep` ProGuard cho Install Referrer và SDK MMP',
          detail: 'Bảo vệ toàn bộ package `com.android.installreferrer.**` và SDK Adjust/AppsFlyer khỏi bị rút gọn khi build Release.',
        },
        {
          title: 'Khởi tạo SDK MMP ngay trong Application.onCreate()',
          detail: 'Luôn khởi tạo ngay khi app mở lạnh để kịp đọc chuỗi Play Install Referrer ngay phiên đầu tiên.',
        },
      ],
      avoidMistakes: [
        'Chỉ test tracking trên bản Debug (nơi R8/ProGuard đang tắt) mà không test bản Release.',
        'Tưởng nhầm Organic tăng là do ASO lên top trong khi thực chất đang mất dấu Paid Traffic.',
      ],
    },
  },
  {
    slug: 'skan-4-coarse-vs-fine-conversion-value-mapping',
    category: 'mmp-skan',
    level: 'advanced',
    votes: 141,
    viewsLabel: '8.9k',
    updatedAt: '2026-12-08',
    tags: ['skan-4', 'coarse-value', 'fine-value', 'ios-ua', 'conversion-studio'],
    relatedLessonId: '2.3',
    relatedTab: 'mmp-sim',
    en: {
      title: 'How should I map SKAN 4.0 Coarse Values (Low / Medium / High) for a Hybrid IAA + Subscription app?',
      summary: 'Design a unified Revenue + Engagement SKAN 4.0 schema that preserves actionable ROAS signals even when Crowd Anonymity drops to Tier 1.',
      questionDetail: 'Our iOS app makes money from both AdMob/MAX ads and Weekly/Annual subscriptions. In SKAN 4.0, Postback 2 & 3 only send Coarse Values (Low/Medium/High). What thresholds should we assign?',
      rootCauseTitle: 'Why Poor Coarse Mapping Makes Postback 2 & 3 Useless',
      rootCausePoints: [
        'If Low/Medium/High are mapped purely to IAP dollars, 95% of IAA ad-watching users fall into "Low" or Null.',
        'Setting the "High" threshold too high (e.g., $50+) means almost zero installs trigger it, leaving Coarse data flat.',
        'Forgetting to configure LockWindow on Postback 1 delays signals by an extra 24–48h unnecessarily for Day-0 subscription apps.',
      ],
      acceptedAnswerIntro: 'Use this balanced Hybrid SKAN 4.0 Coarse + Fine schema:',
      steps: [
        {
          title: 'Map Postback 1 (0–48h) Fine Values (0–63) to Combined Revenue + Key Funnel',
          detail: 'Reserve CV 1–5 for non-paying engagement (App Open, Onboarding Done, 5+ Ad Views), CV 6–40 for granular Ad Revenue + Trial Starts, and CV 41–63 for IAP/Subscription revenue buckets.',
        },
        {
          title: 'Map Coarse Values (Low / Medium / High) to 3 Clear Economic Tiers',
          detail: 'Ensure every tier captures meaningful volume across both IAA and Subscription users.',
          formulaOrCode: 'Coarse LOW: Engaged user OR Total Rev $0.01 – $0.49 (IAA active)\nCoarse MEDIUM: Total Rev $0.50 – $4.99 OR Free Trial Started\nCoarse HIGH: Total Rev >= $5.00 (Paid Weekly/Annual Sub or Whale)',
        },
        {
          title: 'Use Postback 2 (Days 3–7) to capture 3-Day Free Trial Conversions',
          detail: 'Since a 3-day free trial bills on Day 4, mapping `Coarse HIGH = Paid Renewal` in Postback 2 directly reveals which campaigns drive real paying subscribers!',
        },
      ],
      avoidMistakes: [
        'Leaving Postback 2 and Postback 3 blank inside Adjust/AppsFlyer Conversion Hub.',
        'Mapping Coarse LOW to `$0` (install only), wasting 1 of your only 3 possible Coarse buckets.',
      ],
    },
    vi: {
      title: 'Nên cấu hình SKAN 4.0 Coarse Value (Low / Medium / High) thế nào cho app Hybrid IAA + Subscription?',
      summary: 'Thiết kế bảng quy đổi Fine & Coarse Value chuẩn cho app kết hợp doanh thu quảng cáo + gói đăng ký để tận dụng trọn vẹn Postback 2 & 3.',
      questionDetail: 'App iOS của mình vừa kiếm tiền từ quảng cáo AdMob/MAX vừa bán gói Subscription. Trên SKAN 4.0, Postback 2 & 3 chỉ trả về 3 mức Coarse (Low/Medium/High) thì nên đặt ngưỡng thế nào?',
      rootCauseTitle: 'Tại Sao Đặt Sai Ngưỡng Coarse Làm Mất Tác Dụng Postback 2 & 3',
      rootCausePoints: [
        'Nếu chỉ map theo tiền nạp IAP thì 95% người dùng xem quảng cáo IAA sẽ bị dồn hết vào mức rỗng hoặc Low.',
        'Đặt ngưỡng High quá cao (VD: > $50) khiến gần như không có user nào chạm tới.',
        'Không tách rõ tín hiệu bật Trial (Postback 1) với tín hiệu trả tiền thật sau Trial 3 ngày (Postback 2).',
      ],
      acceptedAnswerIntro: 'Áp dụng bảng map SKAN 4.0 chuẩn cho mô hình Hybrid dưới đây:',
      steps: [
        {
          title: 'Map Postback 1 (0–48h) Fine Value (0–63) kết hợp cả Hành vi & Doanh thu',
          detail: 'Dành CV 1–5 cho tương tác cốt lõi (Xong Onboarding, xem >= 5 ads), CV 6–40 cho các bậc Ad Revenue + Bật Trial, và CV 41–63 cho mức tiền IAP/Subscription.',
        },
        {
          title: 'Chia 3 bậc Coarse Value (Low / Medium / High) theo đúng 3 tầng giá trị',
          detail: 'Đảm bảo cả người xem quảng cáo tích cực lẫn người mua gói đều được phân tầng rõ ràng.',
          formulaOrCode: 'Coarse LOW: User tương tác tốt HOẶC Tổng thu $0.01 – $0.49 (IAA)\nCoarse MEDIUM: Tổng thu $0.50 – $4.99 HOẶC Đã bật Free Trial\nCoarse HIGH: Tổng thu >= $5.00 (Trả tiền Sub Tuần/Năm hoặc Whale)',
        },
        {
          title: 'Tận dụng Postback 2 (Ngày 3–7) để bắt tín hiệu Trial 3 ngày chuyển sang trả tiền',
          detail: 'Vì Free Trial 3 ngày trừ tiền vào Ngày 4, gán `Coarse HIGH = Gia hạn thành công` ở Postback 2 sẽ chỉ rõ chiến dịch nào kéo về khách trả tiền thật.',
        },
      ],
      avoidMistakes: [
        'Bỏ trống cấu hình Postback 2 và Postback 3 trong Conversion Hub của MMP.',
        'Gán Coarse LOW cho mức $0 (chỉ mở app), lãng phí mất 1 trong 3 mức hiếm hoi.',
      ],
    },
  },
  {
    slug: 'firebase-ga4-google-ads-event-deduplication',
    category: 'mmp-skan',
    level: 'fresher',
    votes: 158,
    viewsLabel: '11.4k',
    updatedAt: '2026-12-08',
    tags: ['firebase', 'google-ads', 'double-counting', 'conversion-action', 'mmp'],
    relatedLessonId: '2.1',
    relatedTab: 'gads-sim',
    en: {
      title: 'I linked both Firebase AND Adjust/AppsFlyer to Google Ads — why are installs and revenue double-counted?',
      summary: 'Stop Google Ads from counting 2x conversions and breaking tROAS by setting exactly one source as Primary and the other as Secondary.',
      questionDetail: 'Our Google App Campaign suddenly reports 200% ROAS and half the real CPI, yet AdMob and Play Console revenue did not change. We linked both Firebase GA4 and AppsFlyer to Google Ads. Did we double-count?',
      rootCauseTitle: 'Why Linking Firebase + MMP Causes 2x Conversion Inflation',
      rootCausePoints: [
        'Google Ads does NOT automatically deduplicate `first_open` (Firebase) against `install` (Adjust/AppsFlyer) when both are marked as "Primary" conversion actions.',
        'Same issue happens for `in_app_purchase` and `ad_impression`: Google sums both sources together, tricking tROAS into thinking LTV is 2x higher and aggressively overbidding.',
      ],
      acceptedAnswerIntro: 'Fix double-counting immediately without breaking reporting visibility:',
      steps: [
        {
          title: 'Audit Tools -> Conversions -> Summary inside Google Ads',
          detail: 'Look at the "Action optimization" column (`Primary` vs `Secondary`) for Installs, Purchases, and Ad Revenue.',
        },
        {
          title: 'Keep ONLY ONE Source as Primary per Event Type',
          detail: 'For Android Google AC, Firebase is typically preferred as Primary (zero latency, native Google integration) while MMP events are set to Secondary (Observe Only)—OR vice versa if you rely on unified MMP ILRD.',
          formulaOrCode: 'Correct Rule (Pick ONE Primary per event):\nPrimary: Firebase first_open + Firebase ad_impression\nSecondary (Observe Only): Adjust/AppsFlyer install + ad_revenue',
        },
        {
          title: 'Wait 48–72h after switching to Secondary and re-check tCPI/tROAS targets',
          detail: 'Reported conversions will drop by ~50% back to reality; adjust your tROAS target accordingly so the algorithm does not panic-throttle spend.',
        },
      ],
      avoidMistakes: [
        'Keeping both Firebase `in_app_purchase` AND MMP `af_purchase` set to Primary.',
        'Deleting the secondary conversion action completely instead of switching it to "Secondary (Observation)"—keeping it as Secondary is great for cross-checking discrepancies.',
      ],
    },
    vi: {
      title: 'Vừa nối Firebase vừa nối Adjust/AppsFlyer vào Google Ads bị đếm trùng gấp đôi (Double Counting) — sửa sao?',
      summary: 'Chấm dứt lỗi Google Ads cộng dồn gấp đôi lượt cài & doanh thu bằng cách chỉ định duy nhất 1 nguồn là Primary và nguồn còn lại là Secondary.',
      questionDetail: 'Chiến dịch Google App Campaign bỗng báo ROAS 200% và CPI giảm một nửa, nhưng kiểm tra thực tế trên Play Console và AdMob thì không đổi. Mình có nối cả Firebase lẫn AppsFlyer vào Google Ads — có phải bị đếm trùng không?',
      rootCauseTitle: 'Nguyên Nhân Google Ads Đếm Gấp Đôi Khi Nối Cả Firebase Lẫn MMP',
      rootCausePoints: [
        'Google Ads KHÔNG tự gộp trùng sự kiện `first_open` (Firebase) và `install` (Adjust/AppsFlyer) nếu cả hai cùng đang để trạng thái "Primary" (Hành động chính).',
        'Tương tự với `in_app_purchase` và `ad_impression`: Google cộng dồn cả 2 nguồn làm thuật toán tROAS tưởng nhầm LTV cao gấp đôi và đẩy bid quá tay.',
      ],
      acceptedAnswerIntro: 'Xử lý triệt để lỗi đếm trùng trong 3 phút mà vẫn giữ được dữ liệu đối chiếu:',
      steps: [
        {
          title: 'Mở Tools -> Conversions -> Summary trong Google Ads',
          detail: 'Soi cột "Tối ưu hóa hành động" (`Primary` vs `Secondary`) của toàn bộ nhóm Install, Purchase và Ad Revenue.',
        },
        {
          title: 'Chỉ giữ DUY NHẤT 1 nguồn làm Primary cho mỗi loại sự kiện',
          detail: 'Với Google AC Android, thường chọn Firebase làm Primary (đồng bộ gốc nhanh nhất) và chuyển sự kiện của MMP sang Secondary (Chỉ quan sát) — hoặc ngược lại nếu dùng chuẩn doanh thu ILRD từ MMP.',
          formulaOrCode: 'Quy tắc chuẩn (Chỉ 1 Primary cho mỗi sự kiện):\nPrimary: Firebase first_open + Firebase ad_impression\nSecondary (Chỉ quan sát): Adjust/AppsFlyer install + ad_revenue',
        },
        {
          title: 'Điều chỉnh lại mục tiêu tCPI / tROAS tương ứng sau khi tách trùng',
          detail: 'Số chuyển đổi báo cáo sẽ giảm một nửa về đúng thực tế — hãy điều chỉnh lại ngưỡng tROAS ngay để thuật toán không bị sốc tụt phân phối.',
        },
      ],
      avoidMistakes: [
        'Để cả Firebase `in_app_purchase` và MMP `af_purchase` cùng ở chế độ Primary.',
        'Xóa hẳn sự kiện dự phòng thay vì chuyển sang chế độ Secondary để đối soát chéo.',
      ],
    },
  },
  {
    slug: 'san-self-attributing-networks-click-vs-view-window',
    category: 'mmp-skan',
    level: 'fresher',
    votes: 147,
    viewsLabel: '10.9k',
    updatedAt: '2026-12-08',
    tags: ['san', 'view-through', 'click-through', 'mmp-discrepancy', 'meta-google'],
    relatedLessonId: '2.1',
    relatedTab: 'mmp-sim',
    en: {
      title: 'Why are installs on Meta & Google Ads dashboards always 25–40% higher than Adjust / AppsFlyer?',
      summary: 'Master the 4 structural reasons Self-Attributing Networks (SANs) over-report compared to last-touch MMP numbers.',
      questionDetail: 'Meta Ads Manager reports 1,000 installs yesterday, Google Ads reports 800 installs, yet Adjust only attributes 1,250 total paid installs across both. Which dashboard is telling the truth?',
      rootCauseTitle: '4 Normal Structural Differences Between SANs & MMPs',
      rootCausePoints: [
        'Multi-channel deduplication: if a user sees a Meta ad AND clicks a Google ad before installing, BOTH Meta and Google claim 100% credit in their own dashboard, while your MMP deduplicates and awards 1 install to the last touch.',
        'View-Through Attribution (VTA): Meta defaults to 1-day View-Through + 7-day Click-Through; if VTA is disabled on your MMP, Meta looks 20–35% higher automatically.',
        'Click Date vs Install Date reporting: Google/Meta report conversions back to the date of the ad click; MMPs report on the actual install date.',
        'Re-installs & Modeled conversions: Ad networks often include re-downloads or modeled conversions that your MMP filters out as non-unique.',
      ],
      acceptedAnswerIntro: 'Both dashboards serve different roles—never mix them in the same P&L sheet:',
      steps: [
        {
          title: 'Use MMP (Adjust / AppsFlyer) as your Single Source of Truth for P&L & Cross-Channel Budget',
          detail: 'Only your MMP deduplicates across Google, Meta, TikTok, and AppLovin so you never double-count the same install in Studio P&L.',
        },
        {
          title: 'Use Ad Network Dashboards for Creative-Level & Bid-Level Micro-Optimization',
          detail: 'Ad network dashboards reflect the exact signals their ML bidding algorithms optimize on (including modeled conversions and asset-level CTR/IPM).',
        },
        {
          title: 'Align Attribution Windows Between Ad Networks and MMP',
          detail: 'Match Click Window (7 days) and View-Through Window (24 hours) consistently across Meta, Google, and MMP to keep variance within a predictable 10–20% band.',
        },
      ],
      avoidMistakes: [
        'Summing installs from Meta Ads + Google Ads + TikTok Ads directly into an executive report (inflates total installs by 25–40%).',
        'Panicking over a 15% Meta vs MMP gap when VTA is simply turned off in MMP partner settings.',
      ],
    },
    vi: {
      title: 'Vì sao số Install trên Meta / Google Ads luôn cao hơn Adjust / AppsFlyer 25–40%?',
      summary: 'Hiểu rõ 4 khác biệt bản chất giữa mạng tự phân bổ (SAN) và MMP: khử trùng đa kênh, View-Through, Ngày Click vs Ngày Cài và số mô hình hóa.',
      questionDetail: 'Hôm qua Meta Ads báo 1,000 install, Google Ads báo 800 install nhưng trên Adjust chỉ ghi nhận tổng cộng 1,250 paid install. Số bên nào đúng?',
      rootCauseTitle: '4 Khác Biệt Cấu Trúc Bình Thường Giữa SAN Và MMP',
      rootCausePoints: [
        'Khử trùng đa kênh: Nếu 1 người vừa xem ads Meta vừa bấm ads Google rồi mới tải app, CẢ Meta lẫn Google đều tự nhận 100% công trạng; còn MMP chỉ chia cho 1 kênh chạm cuối cùng.',
        'Cửa sổ View-Through (VTA): Meta mặc định tính cả 1 ngày xem quảng cáo không cần bấm; nếu bạn tắt VTA trên MMP thì số Meta sẽ tự cao hơn 20–35%.',
        'Ngày Click vs Ngày Cài: Google/Meta báo chuyển đổi theo Ngày Click, còn MMP báo theo Ngày Cài đặt thực tế.',
        'Lượt cài lại (Re-install) & Số liệu ước lượng mô hình hóa mà MMP đã lọc bỏ.',
      ],
      acceptedAnswerIntro: 'Mỗi bảng số liệu có một vai trò riêng — không được trộn lẫn khi làm P&L:',
      steps: [
        {
          title: 'Dùng MMP làm Nguồn Sự Thật Duy Nhất cho báo cáo P&L & chia ngân sách đa kênh',
          detail: 'Chỉ MMP mới khử trùng giữa Google, Meta, TikTok, AppLovin để Studio không bị tính ảo doanh thu.',
        },
        {
          title: 'Dùng Dashboard Ad Network để tối ưu Creative và Giá thầu nội bộ kênh',
          detail: 'Thuật toán của Meta/Google học trực tiếp theo tín hiệu trên dashboard của họ (bao gồm cả CTR, IPM từng asset).',
        },
        {
          title: 'Đồng bộ cửa sổ phân bổ Click (7 ngày) & View (24h) giữa MMP và Ad Network',
          detail: 'Giúp độ chênh lệch nằm ổn định trong biên độ dự đoán được (10–20%) thay vì nhảy loạn.',
        },
      ],
      avoidMistakes: [
        'Cộng cơ học số install của Meta + Google + TikTok để báo cáo tổng lượt cài cho CEO.',
        'Hoảng loạn khi thấy Meta lệch 20% so với MMP chỉ vì quên chưa bật View-Through Window giống nhau.',
      ],
    },
  },
  {
    slug: 'google-ads-pmax-vs-app-campaigns-difference',
    category: 'google-ads',
    level: 'fresher',
    votes: 109,
    viewsLabel: '6.3k',
    updatedAt: '2026-12-08',
    tags: ['google-ads', 'pmax', 'app-campaigns', 'uac', 'web2app'],
    relatedLessonId: '3.1',
    relatedTab: 'gads-sim',
    en: {
      title: 'Should I run Google Performance Max (PMax) instead of Google App Campaigns (UAC) for mobile app installs?',
      summary: 'Know the exact boundary between Google App Campaigns (direct Play/App Store installs) and Performance Max (Web2App quiz & web checkout funnels).',
      questionDetail: 'My Google Ads rep suggested trying Performance Max (PMax) alongside Google App Campaigns. Can PMax drive direct Google Play / App Store installs cheaper than UAC?',
      rootCauseTitle: 'Different Engines Built for Different Destinations',
      rootCausePoints: [
        'Google App Campaigns (UAC) natively links to Google Play & App Store, optimizes on Firebase/MMP in-app events (tCPI/tCPA/tROAS), and unlocks Google Play Search & Play Suggest inventory.',
        'Performance Max (PMax) optimizes for WEB landing page conversions (GA4 web purchases, leads) and cannot natively bid on Play Store installs.',
      ],
      acceptedAnswerIntro: 'Pick the exact campaign type matching your destination URL:',
      steps: [
        {
          title: 'Use Google App Campaigns (UAC) for 100% of direct App Store / Play Store traffic',
          detail: 'UAC is the only Google campaign type that accesses Google Play Search ads, Play Store related apps placements, and native Firebase tROAS bidding.',
        },
        {
          title: 'Use Performance Max (or Web Search/YouTube) ONLY if you run a Web2App Funnel',
          detail: 'If your subscription app sends traffic to a web quiz + Stripe checkout landing page before deep-linking into the app, PMax + Web Search works well alongside Meta CAPI.',
        },
      ],
      avoidMistakes: [
        'Pointing a Performance Max campaign final URL straight to `play.google.com/store/apps/details?...` (no web conversion pixel can fire on Google Play!).',
      ],
    },
    vi: {
      title: 'Có nên chạy Performance Max (PMax) thay cho Google App Campaigns (UAC) để kéo install app không?',
      summary: 'Phân biệt rõ ranh giới: Google App Campaigns dùng cho tải app trực tiếp trên Store, còn PMax chỉ dùng khi bạn chạy phễu Web2App.',
      questionDetail: 'Nhân viên hỗ trợ Google Ads gợi ý mình chạy thêm Performance Max (PMax). Liệu PMax có kéo lượt tải Google Play / App Store rẻ hơn Google App Campaigns không?',
      rootCauseTitle: 'Hai Cỗ Máy Sinh Ra Cho Hai Đích Đến Khác Nhau',
      rootCausePoints: [
        'Google App Campaigns (UAC) kết nối trực tiếp Google Play/App Store, tối ưu theo sự kiện trong app (Firebase/MMP) và là kênh duy nhất chạy được vị trí Tìm kiếm trên Google Play.',
        'Performance Max (PMax) chỉ tối ưu chuyển đổi trên Website (GA4 web purchase/lead) và không đo được cài đặt trực tiếp từ trang Store.',
      ],
      acceptedAnswerIntro: 'Chọn đúng loại chiến dịch theo trang đích của bạn:',
      steps: [
        {
          title: 'Dùng 100% Google App Campaigns (UAC) khi đẩy thẳng về Google Play / App Store',
          detail: 'Chỉ UAC mới mở khóa được vị trí Google Play Search, Đề xuất trên Store và đấu thầu tROAS theo doanh thu trong app.',
        },
        {
          title: 'Chỉ dùng Performance Max khi bạn vận hành phễu Web2App có thanh toán Web',
          detail: 'Nếu app Subscription dẫn khách về trang Web Quiz thanh toán Stripe trước khi mở app thì mới chạy PMax hoặc Google Search Web.',
        },
      ],
      avoidMistakes: [
        'Lấy link `play.google.com/store/apps/...` dán vào trang đích của chiến dịch PMax (không thể gắn pixel web lên trang của Google Play nên không đo được chuyển đổi).',
      ],
    },
  },
  {
    slug: 'creative-testing-budget-formula-per-video',
    category: 'creative-aso',
    level: 'fresher',
    votes: 176,
    viewsLabel: '13.5k',
    updatedAt: '2026-12-08',
    tags: ['creative-testing', 'budget-formula', 'kill-rules', 'ipm', 'meta-tiktok'],
    relatedLessonId: '4.1',
    relatedTab: 'meta-sim',
    en: {
      title: 'How much budget should I spend testing 1 new video creative before deciding to Kill or Scale?',
      summary: 'Apply the exact 20x–30x Target CPI statistical testing budget formula so you neither kill winners prematurely nor burn cash on losers.',
      questionDetail: 'When testing 5 new video concepts on Meta or TikTok for a Tier 1 app ($1.50 target CPI), I never know whether to stop a video after $10, $30, or $100 spend. What is the studio formula?',
      rootCauseTitle: 'Why Random Spend Cutoffs Break Creative Testing',
      rootCausePoints: [
        'Stopping a video after $5–$10 (only 3–6 installs) is pure coin-flip variance.',
        'Letting a terrible video (CTR 0.3%, Hook Rate 10%) run all the way to $150 wastes 3x more testing budget than necessary.',
      ],
      acceptedAnswerIntro: 'Use this 2-stage Early-Kill + Full-Validation testing budget formula:',
      steps: [
        {
          title: 'Stage 1 Early Kill Check (at 5x Target CPI or 1,500 Impressions)',
          detail: 'If Hook Rate < 18% AND CTR < 0.7% with 0–1 installs after 1,500 impressions, kill early—the scroll-stop failed.',
          formulaOrCode: 'Early Kill Checkpoint = 5x Target CPI (or 1,500 Impressions)\nFull Validation Budget per Video = 20x – 30x Target CPI (e.g., $30–$45 at $1.50 CPI)',
        },
        {
          title: 'Stage 2 Full Winner Validation (at 20x–30x Target CPI)',
          detail: 'If the video passes Stage 1, let it reach 20–30 installs (or 3–5 paid events for AEO/VO) to compare true IPM, CPI, and D1/D3 ROAS against your current control winner.',
        },
        {
          title: 'Graduate Only Winners That Beat Control IPM or CPI by >= 15%',
          detail: 'Move validated winners into your Scaling campaign and immediately commission 3–5 hook variations of that winning concept.',
        },
      ],
      avoidMistakes: [
        'Testing 15 videos together inside 1 small $50/day CBO ad set where Meta spends $45 on 1 video and $0.50 on the other 14.',
        'Judging creative winners on Clicks/CTR alone without checking actual Installs (IPM) and D1 Retention.',
      ],
    },
    vi: {
      title: 'Nên chi bao nhiêu tiền test cho 1 video Creative mới trước khi quyết định Kill hay Scale?',
      summary: 'Áp dụng công thức ngân sách test 2 tầng (5x Target CPI lọc sớm → 20–30x Target CPI chốt thắng) giúp không tắt nhầm video ngon và không đốt tiền oan.',
      questionDetail: 'Khi test 5 video mới trên Meta hoặc TikTok cho app Tier 1 (mục tiêu CPI $1.50), mình không biết nên tắt video ở mốc $10, $30 hay $100. Công thức chuẩn Studio là gì?',
      rootCauseTitle: 'Sai Lầm Cắt Video Theo Cảm Tính',
      rootCausePoints: [
        'Tắt video ngay sau $5–$10 (mới được 3–6 lượt cài) có độ nhiễu thống kê cực lớn, rất dễ giết nhầm video tiềm năng.',
        'Ngược lại, để một video có Hook Rate 10%, CTR 0.3% chạy tới $150 lại lãng phí ngân sách test gấp 3 lần.',
      ],
      acceptedAnswerIntro: 'Áp dụng đúng công thức 2 chặng kiểm tra dưới đây:',
      steps: [
        {
          title: 'Chặng 1 — Lọc sớm ở mốc 5x Target CPI (hoặc 1,500 Impressions)',
          detail: 'Nếu sau 1,500 hiển thị mà Hook Rate < 18% VÀ CTR < 0.7% kèm 0–1 install → Kill sớm ngay vì 3 giây đầu không giữ được mắt người xem.',
          formulaOrCode: 'Mốc lọc sớm (Early Kill) = 5x Target CPI (hoặc 1,500 Impressions)\nNgân sách chốt Winner/Video = 20x – 30x Target CPI (VD: $30–$45 khi CPI $1.50)',
        },
        {
          title: 'Chặng 2 — Xác nhận Winner ở mốc 20x–30x Target CPI',
          detail: 'Video qua được Chặng 1 cho chạy đủ 20–30 lượt cài để đối chiếu IPM, CPI và D1/D3 ROAS với video Winner hiện tại.',
        },
        {
          title: 'Chỉ đẩy lên Scale những video thắng IPM/CPI >= 15% so với mẫu đối chứng',
          detail: 'Đưa video thắng vào camp Scale và ngay lập tức đặt hàng nhân bản 3–5 biến thể Hook mới từ ý tưởng đó.',
        },
      ],
      avoidMistakes: [
        'Nhồi 15 video vào chung 1 nhóm CBO $50/ngày khiến Meta dồn hết $45 vào 1 video còn 14 video kia không được test.',
        'Chỉ khen video có CTR cao mà quên soi tỷ lệ cài đặt thực tế (IPM) và D1 Retention.',
      ],
    },
  },
  {
    slug: 'thumbstop-hook-rate-vs-hold-rate-benchmarks',
    category: 'creative-aso',
    level: 'fresher',
    votes: 162,
    viewsLabel: '12.4k',
    updatedAt: '2026-12-08',
    tags: ['hook-rate', 'hold-rate', 'thumbstop', 'creative-analytics', 'meta-tiktok'],
    relatedLessonId: '4.1',
    relatedTab: 'meta-sim',
    en: {
      title: 'What are good Studio benchmarks for Hook Rate (3-second view) and Hold Rate (15-second / ThruPlay)?',
      summary: 'Create custom Meta & TikTok columns for Hook Rate and Hold Rate and diagnose exactly which seconds of your video need re-editing.',
      questionDetail: 'Everyone talks about Hook Rate and Hold Rate in Creative Analytics, but what exact formulas and percentage benchmarks indicate a winning ad vs a failing ad?',
      rootCauseTitle: 'Why Raw CTR Alone Hides Video Weaknesses',
      rootCausePoints: [
        'CTR mixes scroll-stop ability, video storytelling, and CTA clarity into one number—you cannot tell if seconds 0–3 or seconds 4–15 failed.',
        'Meta and TikTok do not display Hook Rate / Hold Rate by default; you must build Custom Metrics in Ads Manager.',
      ],
      acceptedAnswerIntro: 'Set up these 2 Custom Metrics in Meta Ads Manager and evaluate against Studio benchmarks:',
      steps: [
        {
          title: 'Create Hook Rate & Hold Rate Custom Metrics',
          detail: 'In Meta Ads Manager -> Columns -> Customize Columns -> Create Custom Metric:',
          formulaOrCode: 'Hook Rate (Thumbstop) = 3-Second Video Plays / Impressions\nHold Rate = ThruPlays (15s views) / Impressions\nBenchmarks -> Hook: <20% Poor | 25–32% Good | 35%+ Elite\nHold: <6% Poor | 9–13% Good | 15%+ Elite',
        },
        {
          title: 'Diagnose & Brief Surgical Edits',
          detail: 'Low Hook + High Hold = keep body, shoot 5 new 3-second visual hooks. High Hook + Low Hold = cut fluff between seconds 4–10 and show your app solving the problem faster.',
        },
        {
          title: 'Pair Hook/Hold with IPM & D1 ROAS',
          detail: 'Never optimize for clickbait hooks alone—a 45% Hook Rate video that yields low Store CVR and poor D1 Retention is a false positive.',
        },
      ],
      avoidMistakes: [
        'Comparing a 6-second bumper video’s Hold Rate directly against a 35-second UGC video.',
        'Celebrating a high Hook Rate caused by unrelated viral clips (e.g., slime/car crash) that produce zero qualified app users.',
      ],
    },
    vi: {
      title: 'Chỉ số Hook Rate (3s) và Hold Rate (15s / ThruPlay) bao nhiêu là đạt chuẩn Studio?',
      summary: 'Công thức tạo cột tùy chỉnh Hook Rate & Hold Rate trên Meta/TikTok và bảng ngưỡng chuẩn để bắt bệnh đúng từng giây của video.',
      questionDetail: 'Mình hay nghe nói về Hook Rate và Hold Rate khi phân tích Creative, nhưng công thức tạo cột và mốc % bao nhiêu được coi là video ngon so với video yếu?',
      rootCauseTitle: 'Tại Sao Chỉ Nhìn CTR Không Đủ Để Sửa Video',
      rootCausePoints: [
        'CTR gộp chung khả năng giữ mắt 3 giây đầu, sức thuyết phục thân bài và nút CTA vào 1 số — không biết phải sửa giây nào.',
        'Meta và TikTok không bật sẵn 2 cột này mà bạn phải tự tạo Custom Metric trong Ads Manager.',
      ],
      acceptedAnswerIntro: 'Tạo ngay 2 chỉ số tùy chỉnh này trong trình quản lý quảng cáo và đối chiếu ngưỡng chuẩn:',
      steps: [
        {
          title: 'Cài công thức cột Hook Rate & Hold Rate chuẩn',
          detail: 'Trong Meta Ads Manager -> Cột -> Tùy chỉnh cột -> Tạo chỉ số tùy chỉnh (Custom Metric):',
          formulaOrCode: 'Hook Rate (Thumbstop) = Lượt phát video 3 giây / Impressions\nHold Rate = ThruPlays (xem 15s) / Impressions\nChuẩn -> Hook: <20% Yếu | 25–32% Tốt | 35%+ Xuất sắc\nHold: <6% Yếu | 9–13% Tốt | 15%+ Xuất sắc',
        },
        {
          title: 'Bắt bệnh từng đoạn để brief dựng lại đúng chỗ hỏng',
          detail: 'Hook thấp + Hold cao → Giữ nguyên thân bài, chỉ thay 5 đầu Hook 3 giây mới. Hook cao + Hold thấp → Cắt gọn đoạn giây 4–10, đưa giao diện app thật vào sớm hơn.',
        },
        {
          title: 'Luôn đối chiếu ngược với IPM và D1 ROAS',
          detail: 'Tránh các Hook câu view phản cảm khiến Hook Rate lên 45% nhưng không ai chịu tải app.',
        },
      ],
      avoidMistakes: [
        'So sánh trực tiếp Hold Rate của video 6 giây với video 35 giây.',
        'Chèn cảnh giật gân không liên quan đến app để đẩy ảo Hook Rate.',
      ],
    },
  },
];
