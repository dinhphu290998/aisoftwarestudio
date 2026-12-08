import type { UaSeoGuide } from './uaSeoGuidesTypes';

export const UA_SEO_GUIDES_PART4: UaSeoGuide[] = [
  {
    slug: 'playable-ads-and-ugc-hook-engineering-guide',
    category: 'creative-aso',
    readingMinutes: 10,
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    primaryKeyword: {
      en: 'playable ads and UGC hook engineering UA',
      vi: 'kỹ thuật làm Playable Ads và UGC Hook 3 giây',
    },
    keywords: {
      en: ['mobile playable ads specs', '3 second UGC hook rate', 'modular creative testing matrix', 'hold rate IPM optimization'],
      vi: ['sản xuất Playable Ads', 'tối ưu Hook Rate 3 giây', 'ma trận nhân bản Creative', 'Hold Rate và IPM'],
    },
    relatedLessonId: '4.1',
    relatedTab: 'meta-sim',
    relatedKbSlugs: ['thumbstop-hook-rate-vs-hold-rate-benchmarks', 'creative-hook-rate-good-but-cvr-low'],
    en: {
      seoTitle: 'Playable Ads & 3-Second UGC Hook Engineering Playbook 2026',
      metaDescription: 'Build high-IPM mobile ad creatives using the 3x3x2 modular UGC matrix, Hook vs Hold Rate quadrant diagnostics, and MRAID Playable Ad technical specs.',
      h1: 'Playable Ads & 3-Second UGC Hook Engineering Playbook',
      intro: 'In 2026, automated ad algorithms (Meta AAA, Google AC, TikTok Smart+) handle targeting and bidding—leaving Creative as 70%+ of your competitive advantage. Top UA studios do not wait for lucky viral hits; they run systematic Hook, Body, and Playable iteration sprints.',
      keyTakeaways: [
        'Diagnose every video by Hook Rate (3-second views / Impressions) and Hold Rate (15-second or ThruPlay / Impressions) before briefing the next iteration.',
        'Use the Modular 3×3×2 Matrix (3 Hooks × 3 Bodies × 2 CTAs) to test 18 distinct combinations from 1 single shoot.',
        'Keep MRAID HTML5 Playable Ads under 2 MB (AppLovin/Mintegral) or 5 MB (Google/Meta) with instant 1-tap interaction in under 2 seconds.',
      ],
      sections: [
        {
          h2: '1. Video Creative Diagnostic Quadrant (Hook Rate vs Hold Rate)',
          intro: 'Never discard an entire creative concept blindly. Look at which metric broke and fix only that module.',
          table: {
            headers: ['Quadrant', 'Hook Rate (3s)', 'Hold Rate (15s)', 'Root Diagnosis', 'Exact Next Iteration'],
            rows: [
              ['Scale Winner', '> 32%', '> 12%', 'Strong scroll-stop & story', 'Translate to 5 languages + make 5 new hooks'],
              ['Weak Opening', '< 20%', '> 10%', 'Great demo, boring first 3s', 'Keep body, shoot 5 visual pattern-interrupt hooks'],
              ['Clickbait Drop', '> 35%', '< 6%', 'Hook misleads vs app body', 'Tighten seconds 4–10 to show real UI faster'],
              ['Dead Concept', '< 18%', '< 6%', 'Angle lacks mass appeal', 'Kill angle; pivot to new user pain point'],
            ],
          },
        },
        {
          h2: '2. High-Converting Playable Ad Engineering Specs',
          intro: 'Playable ads consistently beat standard video by 1.5x–3x IPM on AppLovin, Mintegral, and Google AdMob when engineered for zero-friction onboarding.',
          subsections: [
            {
              h3: 'Technical Limits & UX Rules',
              body: 'A playable ad must load instantaneously on mid-range Android devices over 4G without external network calls.',
              formula: 'Hook Rate = 3s Video Views / Impressions\nIPM = (Installs / Impressions) x 1,000 = CTR x Store_CVR x 1,000',
              bullets: [
                'Single self-contained HTML file (base64 inline assets), zero external CDN links, strictly <= 2 MB for universal network compatibility.',
                'Show a clear pulsing hand tutorial within 0.5 seconds; aim for 15–25 seconds total play loop followed by a crisp End-Card CTA.',
                'Always fire `mraid.open()` (or Google `ExitApi.exit()`) on CTA click—never auto-redirect without user tap (policy violation).',
              ],
            },
          ],
        },
      ],
      mistakesTitle: 'Creative Production Bottlenecks to Eliminate',
      commonMistakes: [
        'Spending 2 weeks polishing 1 cinematic brand video instead of testing 10 raw, fast-paced UGC/UI hooks in 48 hours.',
        'Putting a 3-second studio logo animation at the start of an ad—instantly killing 60% of scroll-stop retention.',
        'Testing creatives with no captions/subtitles even though 40%+ of Meta/Feed users watch muted.',
      ],
      faqs: [
        {
          q: 'How many new creatives should a studio test per week?',
          a: 'At $500–$2,000/day spend, aim for 4–8 new variations/week (60% iterations of winners, 40% fresh concepts) to stay ahead of Creative Fatigue.',
        },
        {
          q: 'Do AI-generated UGC avatars work in 2026?',
          a: 'They work well for rapid hook/script validation, especially when blended with real screen recordings of your app UI, provided you avoid uncanny lip-sync and policy-violating claims.',
        },
      ],
      conclusion: 'Treat Creative as an engineering discipline: measure Hook Rate, Hold Rate, and IPM weekly, keep winning bodies, and iterate hooks relentlessly.',
    },
    vi: {
      seoTitle: 'Kỹ Thuật Sản Xuất Playable Ads & UGC Hook 3 Giây 2026 Chuẩn Studio',
      metaDescription: 'Quy trình làm Creative IPM cao cho UA Mobile: ma trận nhân bản UGC 3x3x2, bảng chẩn đoán Hook Rate vs Hold Rate và thông số kỹ thuật MRAID Playable Ads.',
      h1: 'Kỹ Thuật Sản Xuất Playable Ads, UGC Hook 3 Giây & Nhân Bản Creative Cho UA',
      intro: 'Năm 2026, thuật toán quảng cáo (Meta AAA, Google AC, TikTok Smart+) đã tự động hóa gần hết phần target và giá thầu — Creative chiếm hơn 70% lợi thế cạnh tranh. Các Studio top đầu không trông chờ may rủi mà vận hành quy trình nhân bản Hook, Body và Playable cực kỳ kỷ luật.',
      keyTakeaways: [
        'Luôn đọc song song Hook Rate (xem 3 giây / Impressions) và Hold Rate (xem 15 giây / Impressions) trước khi brief sửa video.',
        'Áp dụng Ma trận Module 3×3×2 (3 Hook × 3 Thân bài × 2 CTA) để tạo 18 biến thể test chỉ từ 1 buổi quay.',
        'File HTML5 Playable Ads chuẩn MRAID phải nhẹ dưới 2 MB (AppLovin/Mintegral) hoặc 5 MB (Google/Meta) và cho tương tác ngay trong 2 giây đầu.',
      ],
      sections: [
        {
          h2: '1. Ma Trận 4 Góc Chẩn Đoán Video (Hook Rate vs Hold Rate)',
          intro: 'Đừng xóa bỏ cả ý tưởng video một cách cảm tính. Hãy nhìn xem chỉ số nào gãy để sửa đúng đoạn đó.',
          table: {
            headers: ['Nhóm Hiệu Quả', 'Hook Rate (3s)', 'Hold Rate (15s)', 'Chẩn Đoán Gốc', 'Hành Động Tiếp Theo'],
            rows: [
              ['Winner Để Scale', '> 32%', '> 12%', 'Mở đầu hút & nội dung thuyết phục', 'Dịch 5 ngôn ngữ + nhân bản thêm 5 Hook mới'],
              ['Mở Đầu Yếu', '< 20%', '> 10%', 'Demo tốt nhưng 3 giây đầu nhàm', 'Giữ nguyên thân bài, quay 5 Hook gây sốc thị giác'],
              ['Hook Câu View Ảo', '> 35%', '< 6%', 'Hook lệch pha với giao diện app', 'Rút gọn giây 4–10, đưa UI thật vào sớm hơn'],
              ['Ý Tưởng Chết', '< 18%', '< 6%', 'Góc tiếp cận không đủ đau', 'Tắt hẳn, đổi sang nỗi đau người dùng khác'],
            ],
          },
        },
        {
          h2: '2. Thông Số Kỹ Thuật Playable Ads Đạt Chuẩn Đa Mạng',
          intro: 'Playable Ads thường cho IPM cao gấp 1.5–3 lần video thường trên AppLovin, Mintegral và Google AdMob nếu tải tức thì.',
          subsections: [
            {
              h3: 'Quy Chuẩn File & Trải Nghiệm Tương Tác',
              body: 'Playable phải chạy mượt trên máy Android tầm trung qua mạng 4G mà không gọi bất kỳ request ngoài nào.',
              formula: 'Hook Rate = Lượt xem 3s / Impressions\nIPM = (Installs / Impressions) x 1,000 = CTR x Store_CVR x 1,000',
              bullets: [
                'Gói gọn trong 1 file HTML duy nhất (inline base64), không gọi link CDN ngoài, dung lượng <= 2 MB để chạy mượt mọi mạng.',
                'Hiện bàn tay hướng dẫn chạm ngay giây 0.5; tổng thời lượng chơi 15–25 giây rồi hiện End-Card CTA rõ ràng.',
                'Chỉ gọi `mraid.open()` (hoặc `ExitApi.exit()` trên Google) khi người dùng bấm CTA — cấm tự động chuyển trang.',
              ],
            },
          ],
        },
      ],
      mistakesTitle: 'Lỗi Sản Xuất Creative Làm Tắc Tốc Độ Scale',
      commonMistakes: [
        'Mất 2 tuần trau chuốt 1 video quảng cáo đẹp như TVC thay vì test nhanh 10 biến thể UGC/UI trong 48 giờ.',
        'Đưa logo intro 3 giây ở đầu video — làm rơi ngay 60% người xem trước khi kịp thấy nội dung.',
        'Không gắn phụ đề chữ to rõ trong khi hơn 40% người lướt Facebook/Feed tắt âm thanh.',
      ],
      faqs: [
        {
          q: 'Một Studio chi $500–$2,000/ngày nên test bao nhiêu Creative mới mỗi tuần?',
          a: 'Nên xuất đều 4–8 biến thể/tuần (60% nhân bản từ video đang thắng, 40% ý tưởng mới hoàn toàn) để không bao giờ bị hụt hơi khi gặp Creative Fatigue.',
        },
        {
          q: 'Video UGC tạo bằng AI có chạy tốt năm 2026 không?',
          a: 'Rất tốt để test nhanh kịch bản và Hook khi kết hợp xen kẽ quay màn hình app thật, miễn là kiểm tra kỹ khẩu hình tự nhiên và không vi phạm chính sách nền tảng.',
        },
      ],
      conclusion: 'Hãy coi sản xuất Creative là kỹ thuật đo lường: đọc Hook Rate, Hold Rate và IPM mỗi tuần, giữ phần thân thắng và liên tục thay áo Hook mới.',
    },
  },
  {
    slug: 'soft-launch-and-global-launch-ua-checklist',
    category: 'ua-strategy',
    readingMinutes: 10,
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    primaryKeyword: {
      en: 'mobile app soft launch to global launch UA checklist',
      vi: 'quy trình Soft Launch sang Global Launch app mobile',
    },
    keywords: {
      en: ['mobile app soft launch geos', 'soft launch KPI gates', 'global launch UA checklist', 'Tier 1 launch readiness'],
      vi: ['quy trình soft launch app', 'chọn quốc gia soft launch', 'ngưỡng KPI trước khi global launch', 'kế hoạch global launch UA'],
    },
    relatedLessonId: '5.1',
    relatedTab: 'ua-academy',
    relatedKbSlugs: ['soft-launch-geo-tiers-strategy', 'google-play-pre-registration-campaign-launch'],
    en: {
      seoTitle: 'Mobile App Soft Launch → Global Launch UA Playbook 2026: GEOs & KPI Gates',
      metaDescription: 'Step-by-step 3-phase mobile app soft launch framework: Tech test (PH/ID), Retention test (CA/AU/UK), Monetization test (US), and exact KPI gates before scaling.',
      h1: 'Soft Launch to Global Launch Playbook: GEO Selection, KPI Gates & Scale Plan',
      intro: 'Launching straight into the US at $2.50 CPI with an untested onboarding funnel or 1.8% crash rate is the fastest way to burn $20,000. A disciplined 3-phase Soft Launch validates stability, retention, and LTV at 1/10th the cost.',
      keyTakeaways: [
        'Never test monetization in Tier 3 (PH/ID/IN)—use Tier 3 strictly for technical stability (Crash/ANR, SDK postbacks, D1 funnel drops).',
        'Use Tier 1 Proxy GEOs (Canada, Australia, New Zealand, UK, Nordics) to validate real Retention and IAP/Sub conversion at 30–40% lower CPI than the US.',
        'Do not greenlight Global Launch until your app passes 4 objective gates: Crash-Free >= 99.2%, D1 Retention >= 32%, D7 Retention >= 10%, and projected D30/D90 ROAS >= 100%.',
      ],
      sections: [
        {
          h2: '1. The 3-Phase Studio Soft Launch Roadmap',
          intro: 'Follow this exact progression across 4–6 weeks before opening full global media budgets.',
          table: {
            headers: ['Phase', 'Target GEOs', 'Budget', 'Primary KPIs Validated', 'Pass Gate'],
            rows: [
              ['Phase 1: Tech & Funnel', 'Philippines, Indonesia, Brazil', '$200 – $500', 'Crash-free, ANR, MMP/ILRD postbacks, Onboarding drop', 'Crash-Free >= 99.2%, 0 broken postbacks'],
              ['Phase 2: Retention & Marketability', 'Canada, Australia, UK, Poland', '$1,000 – $2,500', 'CPI, IPM, D1/D7 Retention, Store CVR', 'D1 >= 32%, D7 >= 10%, CVR >= 25%'],
              ['Phase 3: Monetization & LTV', 'US, UK, CA, DE, JP', '$3,000 – $8,000', 'D7/D14 ROAS, Trial-to-Paid, ARPDAU, Payback', 'Projected Payback <= 60–90 days'],
            ],
          },
        },
        {
          h2: '2. Global Launch Execution Checklist (T-14 to T+7)',
          intro: 'Coordinate ASO, Paid UA, and Product Engineering so launch-week velocity triggers store featuring and organic lift.',
          subsections: [
            {
              h3: 'Launch Week Choreography',
              body: 'Combine pre-registration conversion with your top 5 winning creatives validated during Soft Launch Phase 2–3.',
              formula: 'Launch Budget Split: 50% Google AC + 30% Meta AAA + 20% TikTok/ASA\nScale Rule: Increase budget +20% every 48h only when D1/D3 ROAS stays within 15% of target',
              bullets: [
                'T-14 Days: Lock localized metadata for top 10 languages, verify App-ads.txt, and confirm AdMob/MAX mediation live fills.',
                'T-3 Days: Upload 3 distinct creative concepts (10+ videos, 9:16 + 1:1) to warm up asset approval status before launch day.',
                'T+1 to T+7: Monitor Android Vitals Crash/ANR hourly and reply to early 1–3 star reviews within 4 hours to protect store rating above 4.4★.',
              ],
            },
          ],
        },
      ],
      mistakesTitle: 'Soft Launch Mistakes That Produce False Positives',
      commonMistakes: [
        'Assuming a $0.08 CPI in India means the app will scale profitably in the US.',
        'Killing a promising app after 1 weak creative test ($200) without testing at least 3 distinct creative angles.',
        'Changing product onboarding and ad creatives on the exact same day, making it impossible to know which change moved D1 Retention.',
      ],
      faqs: [
        {
          q: 'How many installs do we need per GEO in Soft Launch to trust D1/D7 Retention?',
          a: 'Aim for at least 500–1,000 installs per test cohort to stabilize D1/D7 Retention within a ±2–3% margin of error.',
        },
        {
          q: 'Should we run Soft Launch on Android or iOS first?',
          a: 'Android first is faster and cheaper (lower CPI, faster Play Store release review, deterministic Install Referrer). Once retention & monetization pass, port winning creatives to iOS.',
        },
      ],
      conclusion: 'A disciplined 4-week Soft Launch separates repeatable studio winners from expensive guesses—ensuring every global dollar scales behind verified retention and payback math.',
    },
    vi: {
      seoTitle: 'Quy Trình Soft Launch → Global Launch App Mobile 2026: Chọn GEO & Ngưỡng KPI',
      metaDescription: 'Lộ trình Soft Launch 3 giai đoạn chuẩn Studio: Test kỹ thuật (PH/ID), Test Retention (CA/AU/UK), Test Monetization (US) và bộ KPI trước khi đẩy ngân sách toàn cầu.',
      h1: 'Quy Trình Soft Launch → Global Launch Chuẩn Studio: Chọn GEO Test, KPI Gates & Scale Plan',
      intro: 'Đẩy thẳng ngân sách lớn vào Mỹ với giá $2.50/CPI khi chưa test lỗi crash hay phễu onboarding là cách nhanh nhất để đốt sạch $20,000. Quy trình Soft Launch 3 giai đoạn giúp kiểm chứng kỹ thuật, Retention và LTV chỉ với 1/10 chi phí.',
      keyTakeaways: [
        'Không bao giờ test doanh thu ở Tier 3 (PH/ID/IN) — chỉ dùng Tier 3 để test kỹ thuật (Crash/ANR, postback MMP, điểm rớt onboarding).',
        'Dùng nhóm quốc gia đại diện Tier 1 (Canada, Úc, New Zealand, Anh) để test Retention và chuyển đổi IAP/Sub với CPI rẻ hơn Mỹ 30–40%.',
        'Chỉ bấm nút Global Launch khi app vượt đủ 4 ngưỡng: Crash-Free >= 99.2%, D1 >= 32%, D7 >= 10% và dự phóng hoàn vốn <= 60–90 ngày.',
      ],
      sections: [
        {
          h2: '1. Lộ Trình Soft Launch 3 Giai Đoạn Chuẩn Studio',
          intro: 'Triển khai tuần tự trong 4–6 tuần để loại bỏ toàn bộ rủi ro kỹ thuật và mô hình kiếm tiền trước khi mở rộng.',
          table: {
            headers: ['Giai Đoạn', 'Quốc Gia Test', 'Ngân Sách', 'Chỉ Số Kiểm Chứng', 'Ngưỡng Đạt (Pass Gate)'],
            rows: [
              ['GĐ 1: Kỹ thuật & Phễu', 'Philippines, Indonesia, Brazil', '$200 – $500', 'Crash-free, ANR, postback MMP/ILRD, rớt onboarding', 'Crash-Free >= 99.2%, 0 lỗi postback'],
              ['GĐ 2: Retention & Hấp dẫn', 'Canada, Úc, Anh, Ba Lan', '$1,000 – $2,500', 'CPI, IPM, D1/D7 Retention, Store CVR', 'D1 >= 32%, D7 >= 10%, CVR >= 25%'],
              ['GĐ 3: Doanh thu & LTV', 'Mỹ, Anh, Canada, Đức, Nhật', '$3,000 – $8,000', 'D7/D14 ROAS, Trial-to-Paid, ARPDAU', 'Dự phóng hoàn vốn <= 60–90 ngày'],
            ],
          },
        },
        {
          h2: '2. Checklist Tung Global Launch (Từ T-14 Đến T+7)',
          intro: 'Phối hợp nhịp nhàng giữa ASO, Paid UA và Product để tuần đầu ra mắt tạo đà kéo Organic bùng nổ.',
          subsections: [
            {
              h3: 'Kịch Bản Phân Bổ Ngân Sách Tuần Đầu',
              body: 'Dồn ngân sách vào top 5 Creative đã kiểm chứng thắng cuộc từ giai đoạn Soft Launch.',
              formula: 'Tỷ trọng mở màn: 50% Google AC + 30% Meta AAA + 20% TikTok/ASA\nQuy tắc Scale: Tăng tối đa +20% ngân sách mỗi 48h khi D1/D3 ROAS bám sát mục tiêu ±15%',
              bullets: [
                'T-14 ngày: Khóa bản dịch metadata top 10 ngôn ngữ, kiểm tra file `app-ads.txt` và fill rate AdMob/MAX.',
                'T-3 ngày: Đẩy trước 3 nhóm Creative (10+ video dọc 9:16 & vuông 1:1) để duyệt sẵn tránh tắc phân phối ngày ra mắt.',
                'T+1 đến T+7: Soi Android Vitals Crash/ANR từng giờ và trả lời ngay các review 1–3 sao để giữ điểm Store trên 4.4★.',
              ],
            },
          ],
        },
      ],
      mistakesTitle: 'Sai Lầm Soft Launch Gây Ảo Tưởng Dữ Liệu',
      commonMistakes: [
        'Thấy CPI Ấn Độ $0.08 rồi suy diễn rằng chạy sang Mỹ cũng sẽ rẻ và dễ có lãi.',
        'Vội kết luận app thất bại sau khi mới test 1 góc Creative ($200) mà chưa thử đủ 3 góc tiếp cận khác nhau.',
        'Sửa giao diện onboarding và thay đổi Creative cùng 1 ngày khiến không thể biết yếu tố nào làm tăng/giảm D1 Retention.',
      ],
      faqs: [
        {
          q: 'Mỗi quốc gia Soft Launch cần bao nhiêu install để tin tưởng số D1/D7 Retention?',
          a: 'Tối thiểu 500–1,000 install cho mỗi cohort test để sai số thống kê thu hẹp về mức ±2–3%.',
        },
        {
          q: 'Nên Soft Launch trên Android hay iOS trước?',
          a: 'Nên chạy Android trước vì CPI rẻ hơn, duyệt bản cập nhật nhanh hơn và đo lường Install Referrer chuẩn xác. Khi sản phẩm đạt ngưỡng mới đưa bộ Creative thắng sang iOS.',
        },
      ],
      conclusion: '4 tuần Soft Launch bài bản là tấm khiên bảo vệ vốn tốt nhất của mọi Studio — đảm bảo từng đô la Global Launch đều rót vào sản phẩm đã được chứng minh giữ chân và tạo ra tiền.',
    },
  },
  {
    slug: 'firebase-ga4-bigquery-cohort-ltv-modeling',
    category: 'attribution-skan',
    readingMinutes: 11,
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    primaryKeyword: {
      en: 'BigQuery cohort LTV modeling mobile UA',
      vi: 'xây dựng mô hình Cohort LTV bằng Firebase BigQuery',
    },
    keywords: {
      en: ['Firebase BigQuery LTV SQL', 'power law pLTV modeling', 'D7 to D30 ROAS multiplier', 'UA Looker Studio dashboard'],
      vi: ['tính LTV bằng BigQuery', 'dự báo pLTV mobile app', 'hệ số nhân ROAS D7 sang D30', 'dashboard UA Looker Studio'],
    },
    relatedLessonId: '1.3',
    relatedTab: 'mmp-sim',
    relatedKbSlugs: ['hybrid-app-payback-window-cashflow', 'adjust-appsflyer-ad-revenue-ilrd-discrepancy'],
    en: {
      seoTitle: 'Cohort LTV & pLTV Modeling 2026: Firebase, GA4 & BigQuery SQL Guide',
      metaDescription: 'Build automated mobile app Cohort LTV tables and Day-7 to Day-90 pLTV prediction curves using Firebase GA4 raw export in BigQuery.',
      h1: 'Building Cohort LTV & pLTV Prediction Models with Firebase, GA4 & BigQuery',
      intro: 'Waiting 90 days to see whether a campaign breaks even is impossible in modern UA. By exporting free raw Firebase/GA4 events into BigQuery, any studio can build exact cohort retention/LTV curves and predict D30/D90 ROAS by Day 3.',
      keyTakeaways: [
        'Enable the free daily Firebase -> BigQuery raw export on Day 1; retroactive historical raw data cannot be backfilled later.',
        'Cumulative mobile LTV follows a smooth Power-Law curve: LTV(d) = a * d^b, enabling accurate D3 -> D30/D90 forecasting.',
        'Segment LTV curves by OS (iOS vs Android), GEO Tier, and Ad Network—blended averages hide profitable niches and mask money-losing campaigns.',
      ],
      sections: [
        {
          h2: '1. Typical D1 -> D7 -> D30 -> D90 LTV Multiplier Benchmarks',
          intro: 'Once you have 60+ days of cohort history, compute your studio’s exact multipliers to set crisp D1 and D7 ROAS targets for UA buyers.',
          table: {
            headers: ['App Type', 'D1 -> D7 Multiplier', 'D7 -> D30 Multiplier', 'D7 -> D90 Multiplier', 'Target D7 ROAS for D90 Breakeven'],
            rows: [
              ['Utility App (IAA)', '2.1x – 2.6x', '1.6x – 2.0x', '2.2x – 2.8x', '38% – 46%'],
              ['Hyper-Casual Game', '1.8x – 2.2x', '1.2x – 1.4x', '1.3x – 1.6x', '65% – 78%'],
              ['Hybrid-Casual Game', '2.3x – 3.0x', '1.8x – 2.4x', '2.8x – 3.8x', '28% – 36%'],
              ['Weekly/Annual Subscription', '1.4x – 1.8x', '1.3x – 1.6x', '1.6x – 2.2x', '50% – 65%'],
            ],
          },
        },
        {
          h2: '2. Power-Law pLTV Formula & BigQuery SQL Pattern',
          intro: 'Join `first_open` cohort install dates with `ad_impression` (ILRD) and `in_app_purchase` revenue by cohort age `days_since_install`.',
          subsections: [
            {
              h3: 'BigQuery Cohort Aggregation & Power-Law Fitting',
              body: 'Compute cumulative revenue per user (`cum_rev / cohort_size`) for Day 0, 1, 3, 7, 14, 30, then fit the logarithmic trendline in Sheets or Python.',
              formula: 'LTV(d) = a * (d + 1)^b  |  Required D7 ROAS = 100% / (LTV_D90 / LTV_D7)\n-- BigQuery Cohort Day:\nDATE_DIFF(PARSE_DATE("%Y%m%d", event_date), install_date, DAY) AS cohort_day',
              bullets: [
                'Always log `ad_impression` with the exact `value` (USD) and `currency` parameter from AdMob/MAX SDK so BigQuery captures 100% of IAA revenue.',
                'Schedule a daily BigQuery materialized summary table (< 5 MB/day scanned) to keep Looker Studio dashboards instant and virtually free.',
                'Recalibrate your D7 -> D90 multipliers every quarter because product updates, pricing changes, and Q1/Q4 eCPM shifts alter curve slope.',
              ],
            },
          ],
        },
      ],
      mistakesTitle: 'Cohort LTV Modeling Errors That Mislead UA Scaling',
      commonMistakes: [
        'Using calendar-day Revenue / calendar-day Spend (Blended ROAS) instead of Install-Cohort ROAS—hiding failing new campaigns behind old user tail revenue.',
        'Applying US Subscription multipliers to Brazil IAA cohorts.',
        'Forgetting to net out the 15–30% store fee from `in_app_purchase` revenue inside BigQuery SQL.',
      ],
      faqs: [
        {
          q: 'How much does Firebase -> BigQuery cost for an indie studio?',
          a: 'BigQuery’s free tier includes 10 GB storage and 1 TB queries per month—more than enough for studios under 500K MAU when querying daily aggregated summary tables.',
        },
        {
          q: 'When should we trust D1 ROAS vs waiting for D7 ROAS?',
          a: 'Use D1 ROAS as an early stop-loss guardrail (kill disasters < 50% of D1 target), and use D3/D7 ROAS for scaling decisions.',
        },
      ],
      conclusion: 'Turning raw Firebase events into automated BigQuery Cohort LTV tables gives your studio an unfair speed advantage—making scaling decisions on Day 3 instead of Day 30.',
    },
    vi: {
      seoTitle: 'Xây Dựng Mô Hình Cohort LTV & Dự Báo pLTV Bằng Firebase, GA4 & BigQuery',
      metaDescription: 'Hướng dẫn xuất dữ liệu Firebase sang BigQuery, viết SQL tính Cohort LTV theo ngày tuổi cài đặt và dự báo ROAS D30/D90 ngay từ Ngày 3.',
      h1: 'Xây Dựng Hệ Thống Cohort LTV & Dự Báo pLTV Bằng Firebase, GA4 & BigQuery',
      intro: 'Trong UA hiện đại, không thể chờ đủ 90 ngày mới biết chiến dịch có lãi hay không. Bằng cách bật tính năng xuất dữ liệu thô miễn phí từ Firebase/GA4 sang BigQuery, mọi Studio đều có thể dựng đường cong Cohort LTV và dự báo chính xác ROAS D30/D90 ngay từ Ngày 3.',
      keyTakeaways: [
        'Bật kết nối Firebase -> BigQuery ngay từ ngày đầu ra mắt app vì dữ liệu lịch sử trước ngày bật không thể xuất bù.',
        'Đường cong LTV tích lũy tuân theo hàm lũy thừa Power-Law: LTV(d) = a * d^b, giúp ngoại suy chính xác từ D3 sang D30/D90.',
        'Luôn tách đường cong LTV theo OS (iOS/Android), nhóm Quốc gia và Kênh Ads thay vì gộp chung trung bình toàn app.',
      ],
      sections: [
        {
          h2: '1. Hệ Số Nhân LTV Tham Khảo Từ D1 → D7 → D30 → D90',
          intro: 'Sau khi có dữ liệu 60 ngày, hãy tính hệ số nhân riêng của app để giao chỉ tiêu D1 và D7 ROAS chuẩn cho nhân sự UA.',
          table: {
            headers: ['Dòng Ứng Dụng', 'Hệ Số D1 → D7', 'Hệ Số D7 → D30', 'Hệ Số D7 → D90', 'Mục Tiêu D7 ROAS Để Hòa Vốn D90'],
            rows: [
              ['App Tiện Ích (IAA)', '2.1x – 2.6x', '1.6x – 2.0x', '2.2x – 2.8x', '38% – 46%'],
              ['Game Hyper-Casual', '1.8x – 2.2x', '1.2x – 1.4x', '1.3x – 1.6x', '65% – 78%'],
              ['Game Hybrid-Casual', '2.3x – 3.0x', '1.8x – 2.4x', '2.8x – 3.8x', '28% – 36%'],
              ['App Subscription', '1.4x – 1.8x', '1.3x – 1.6x', '1.6x – 2.2x', '50% – 65%'],
            ],
          },
        },
        {
          h2: '2. Công Thức pLTV Power-Law & Cấu Trúc SQL BigQuery',
          intro: 'Ghép ngày cài đặt (`first_open`) với doanh thu `ad_impression` (ILRD) và `in_app_purchase` theo số ngày tuổi của cohort (`cohort_day`).',
          subsections: [
            {
              h3: 'Gom Nhóm Cohort & Ngoại Suy Đường Cong',
              body: 'Tính doanh thu tích lũy trên mỗi lượt cài tại mốc D0, D1, D3, D7, D14, D30 rồi khớp đường xu hướng hàm lũy thừa trong Google Sheets hoặc Python.',
              formula: 'LTV(d) = a * (d + 1)^b  |  D7 ROAS cần đạt = 100% / (LTV_D90 / LTV_D7)\n-- Tính ngày tuổi Cohort trong BigQuery:\nDATE_DIFF(PARSE_DATE("%Y%m%d", event_date), install_date, DAY) AS cohort_day',
              bullets: [
                'Bắt buộc bắn sự kiện `ad_impression` kèm giá trị USD chính xác từ AdMob/MAX SDK để BigQuery thu đủ 100% doanh thu quảng cáo.',
                'Tạo bảng tổng hợp chạy định kỳ hàng ngày (Scheduled Query) để nối Looker Studio tải cực nhanh và gần như miễn phí.',
                'Hiệu chỉnh lại hệ số nhân D7 → D90 mỗi quý vì bản update sản phẩm hoặc biến động eCPM mùa Q1/Q4 sẽ làm đổi độ dốc đường cong.',
              ],
            },
          ],
        },
      ],
      mistakesTitle: 'Lỗi Tính LTV Khiến Đội UA Scale Nhầm Chiến Dịch Lỗ',
      commonMistakes: [
        'Dùng Doanh thu ngày / Chi tiêu ngày (Blended ROAS) thay vì Cohort ROAS — che giấu chiến dịch mới chạy lỗ đằng sau doanh thu từ tệp user cũ.',
        'Lấy hệ số nhân của gói Subscription Mỹ áp cho tệp user IAA Brazil.',
        'Quên trừ phí Store 15–30% trên sự kiện `in_app_purchase` trong câu lệnh SQL BigQuery.',
      ],
      faqs: [
        {
          q: 'Chi phí dùng Firebase -> BigQuery cho Studio vừa và nhỏ có đắt không?',
          a: 'Gói miễn phí của BigQuery cho 10 GB lưu trữ và 1 TB truy vấn/tháng — thừa sức chạy cho Studio dưới 500K MAU nếu biết gom bảng tổng hợp hàng ngày.',
        },
        {
          q: 'Nên ra quyết định theo D1 ROAS hay chờ D7 ROAS?',
          a: 'Dùng D1 ROAS làm phanh cắt lỗ sớm (tắt ngay camp dưới 50% mục tiêu D1), và dùng D3/D7 ROAS để quyết định tăng ngân sách.',
        },
      ],
      conclusion: 'Biến dữ liệu thô Firebase thành bảng Cohort LTV tự động trên BigQuery giúp Studio đi nhanh hơn đối thủ một nhịp — tự tin ra quyết định tăng tốc ngay từ Ngày 3.',
    },
  },
  {
    slug: 'google-ads-pmax-youtube-shorts-app-scaling',
    category: 'ad-networks',
    readingMinutes: 9,
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    primaryKeyword: {
      en: 'YouTube Shorts Google App Campaigns scaling',
      vi: 'scale Google App Campaigns trên YouTube Shorts',
    },
    keywords: {
      en: ['YouTube Shorts app ads', 'Google App Campaigns inventory split', 'AdMob vs YouTube traffic quality', '9:16 vertical video UAC'],
      vi: ['chạy app trên YouTube Shorts', 'phân tích nguồn traffic Google AC', 'video dọc 9:16 Google Ads', 'tối ưu AdMob và Search UAC'],
    },
    relatedLessonId: '3.2',
    relatedTab: 'gads-sim',
    relatedKbSlugs: ['google-ads-app-assets-creative-diversity-mix', 'google-ads-pmax-vs-app-campaigns-difference'],
    en: {
      seoTitle: 'Scaling Mobile Apps on YouTube Shorts, Play Search & AdMob in Google AC 2026',
      metaDescription: 'How to steer Google App Campaigns toward high-LTV YouTube Shorts and Play Search inventory by engineering 9:16 vertical videos, HTML5 playables, and event bidding.',
      h1: 'Scaling Google App Campaigns Across YouTube Shorts, Play Search & AdMob',
      intro: 'Google App Campaigns (UAC) does not let you manually toggle placements on or off—instead, your Asset mix and Bidding Objective steer where Google buys traffic. Uploading weak vertical videos traps your budget in low-retention Display placements while starving high-intent YouTube Shorts and Play Search.',
      keyTakeaways: [
        'Asset format dictates inventory: 9:16 vertical videos (15–30s) unlock YouTube Shorts; rich text + Play Store keywords capture Play Search; HTML5 playables dominate AdMob.',
        'Check the Networks segment (`Search`, `YouTube`, `Display`) weekly—if Display > 75% on a tCPI campaign with poor D1 retention, switch to tCPA or tROAS to pull traffic toward Search & YouTube.',
        'Upload at least 5 distinct 9:16 Shorts videos per Asset Group with bold visual hooks in the first 2 seconds and zero text inside the bottom 25% Shorts UI safe zone.',
      ],
      sections: [
        {
          h2: '1. How Asset Mix Controls Google AC Traffic Distribution',
          intro: 'Map every Google inventory channel to the exact asset specs and expected user quality.',
          table: {
            headers: ['Google AC Network', 'Required Asset Trigger', 'Typical CPI', 'User Intent / LTV', 'Best Use Case'],
            rows: [
              ['Google Play Search', 'Headlines + Descriptions + ASO', 'High', 'Highest Intent & Sub CVR', 'Utility, Finance, Productivity'],
              ['YouTube Shorts (9:16)', 'Vertical 15–30s UGC/Demo Video', 'Medium', 'High Scale + Strong Retention', 'Consumer, Drama, Hybrid Games'],
              ['YouTube In-Stream (16:9)', 'Landscape 20–45s Demo Video', 'Medium-High', 'Strong Education & Mid-core', 'Complex Utilities, Strategy Games'],
              ['Display / AdMob', 'HTML5 Playables + Banners + 1:1', 'Lowest', 'High Volume (needs tROAS)', 'IAA Apps, Hyper/Hybrid Games'],
            ],
          },
        },
        {
          h2: '2. YouTube Shorts Safe-Zone & Asset Group Structure',
          intro: 'Shorts overlays channel name, caption, and like/share buttons over the right and bottom edges—protect your visual CTA.',
          subsections: [
            {
              h3: 'Shorts Production Checklist for UAC',
              body: 'Separate Asset Groups by theme (not by size) and supply all aspect ratios inside each theme so Google’s auction model can serve across every eligible surface.',
              formula: 'Recommended Asset Group Pack:\n5 Headlines (<=30 chars) + 5 Descriptions (<=90 chars) + 5 Videos (9:16) + 3 Videos (16:9/1:1) + 5 Images',
              bullets: [
                'Keep key captions and app UI strictly inside the center-top 65% frame (leave bottom 350px and right 140px clear on 1080×1920).',
                'Link an active brand YouTube Channel (unlisted videos allowed) and name videos clearly (`App_Angle_Hook_9x16_20s_EN`) for instant Asset Report reading.',
                'When AdMob Display dominates cheaply on AC 1.0, launch a parallel AC 2.0 (tCPA on core action) or AC 3.0 (tROAS) campaign rather than deleting all images.',
              ],
            },
          ],
        },
      ],
      mistakesTitle: 'UAC Inventory Steering Mistakes',
      commonMistakes: [
        'Uploading only horizontal 16:9 YouTube trailers and wondering why Google never serves on YouTube Shorts.',
        'Deleting all images from an Asset Group hoping to force 100% Search traffic—Google automatically scrapes Play Store screenshots instead.',
        'Evaluating YouTube Shorts purely on CPI instead of D7 ROAS; Shorts CPI is often +20% higher than AdMob Display but produces 2x LTV.',
      ],
      faqs: [
        {
          q: 'Can we exclude specific AdMob apps where our Google AC ads appear?',
          a: 'Yes! Go to Tools -> Content Suitability -> Excluded Placements (account level) to block low-quality kids games or click-farm apps draining Display spend.',
        },
        {
          q: 'Is Performance Max (PMax) better than Google App Campaigns for installs?',
          a: 'No—PMax is built for web/omnichannel sales. Always use dedicated Google App Campaigns (AC 1.0/2.0/3.0) for mobile app install and in-app ROAS scaling.',
        },
      ],
      conclusion: 'Master Google AC by mastering asset diversity and bidding signals: feed crisp 9:16 Shorts videos plus clean tROAS events, and Google will unlock massive, high-LTV YouTube and Search scale.',
    },
    vi: {
      seoTitle: 'Scale Google App Campaigns Trên YouTube Shorts, Play Search & AdMob 2026',
      metaDescription: 'Cách điều hướng thuật toán Google App Campaigns phân phối vào nguồn chất lượng cao (YouTube Shorts, Play Search) bằng bộ video 9:16, HTML5 và đấu thầu tROAS.',
      h1: 'Scale App Trên YouTube Shorts, Play Search & AdMob Trong Google App Campaigns',
      intro: 'Google App Campaigns (UAC) không cho tắt mở thủ công từng vị trí hiển thị — thay vào đó, bộ Asset và Mục tiêu đấu thầu sẽ trực tiếp điều hướng nơi Google mua traffic. Nếu thiếu video dọc 9:16 chất lượng, ngân sách sẽ bị kẹt ở Display giá rẻ nhưng retention kém.',
      keyTakeaways: [
        'Định dạng Asset quyết định nguồn hiển thị: Video dọc 9:16 (15–30s) mở khóa YouTube Shorts; Text + ASO ăn Play Search; HTML5 Playable thống trị AdMob.',
        'Kiểm tra phân bổ Network (`Search`, `YouTube`, `Display`) hàng tuần — nếu Display chiếm > 75% và D1 yếu, hãy chuyển sang tCPA/tROAS để kéo traffic về Search & YouTube.',
        'Mỗi Asset Group nên có tối thiểu 5 video dọc 9:16 chừa trống vùng an toàn 25% đáy màn hình YouTube Shorts.',
      ],
      sections: [
        {
          h2: '1. Cách Bộ Asset Điều Hướng Nguồn Traffic Google AC',
          intro: 'Đối chiếu từng kênh hiển thị của Google với định dạng Asset bắt buộc và chất lượng người dùng tương ứng.',
          table: {
            headers: ['Kênh Google AC', 'Asset Kích Hoạt', 'Mức CPI', 'Chất Lượng / LTV', 'Phù Hợp Nhất'],
            rows: [
              ['Google Play Search', 'Headlines + Descriptions + ASO', 'Cao', 'Ý định mua & Sub cao nhất', 'Utility, Tài chính, Công cụ'],
              ['YouTube Shorts (9:16)', 'Video dọc 15–30s UGC/Demo', 'Trung bình', 'Scale lớn + Retention tốt', 'Short Drama, App tiêu dùng, Hybrid'],
              ['YouTube Ngang (16:9)', 'Video ngang 20–45s giải thích', 'Trung bình–Cao', 'Hiểu sâu tính năng', 'App chuyên sâu, Game chiến thuật'],
              ['Display / AdMob', 'HTML5 Playable + Banner + 1:1', 'Thấp nhất', 'Sản lượng lớn (cần tROAS)', 'App IAA, Game Hyper/Hybrid'],
            ],
          },
        },
        {
          h2: '2. Vùng An Toàn YouTube Shorts & Cấu Trúc Asset Group',
          intro: 'Giao diện Shorts che phủ cạnh phải và 25% phía dưới bằng nút Like/Comment và mô tả — cần giữ chữ và CTA nằm gọn vùng an toàn.',
          subsections: [
            {
              h3: 'Bộ Asset Tiêu Chuẩn Cho Mỗi Nhóm Chủ Đề',
              body: 'Tách Asset Group theo từng góc nội dung (không tách theo kích thước), cung cấp đủ cả dọc, ngang và vuông trong mỗi nhóm.',
              formula: 'Bộ chuẩn 1 Asset Group:\n5 Headline (<=30 ký tự) + 5 Description (<=90 ký tự) + 5 Video (9:16) + 3 Video (16:9/1:1) + 5 Ảnh',
              bullets: [
                'Giữ chữ phụ đề và giao diện app nằm trong 65% giữa-trên khung hình 1080×1920 (chừa trống 350px đáy và 140px mép phải).',
                'Đặt tên video YouTube rõ mã góc nội dung (`App_Angle_Hook_9x16_20s_VI`) để đọc nhanh báo cáo Asset Report.',
                'Khi AdMob Display ăn quá nhiều ngân sách ở AC 1.0, mở song song chiến dịch AC 2.0 (tCPA) hoặc AC 3.0 (tROAS) thay vì xóa ảnh.',
              ],
            },
          ],
        },
      ],
      mistakesTitle: 'Sai Lầm Điều Hướng Nguồn Traffic Google AC',
      commonMistakes: [
        'Chỉ up video ngang 16:9 rồi thắc mắc tại sao quảng cáo không phân phối trên YouTube Shorts.',
        'Xóa hết ảnh trong Asset Group với hy vọng ép chạy 100% Search — Google sẽ tự lấy ảnh chụp từ Google Play bù vào.',
        'Chỉ nhìn CPI để đánh giá YouTube Shorts mà bỏ qua D7 ROAS; Shorts thường đắt hơn Display 20% nhưng LTV cao gấp đôi.',
      ],
      faqs: [
        {
          q: 'Có chặn được các app AdMob rác hiển thị quảng cáo Google AC không?',
          a: 'Có. Vào Tools -> Content Suitability -> Excluded Placements (cấp tài khoản) để loại trừ các app game trẻ em hoặc app click rác.',
        },
        {
          q: 'Nên chạy Performance Max (PMax) thay cho Google App Campaigns không?',
          a: 'Không. PMax sinh ra cho web/thương mại điện tử; kéo cài đặt mobile app và tối ưu tROAS bắt buộc phải dùng Google App Campaigns chuyên biệt.',
        },
      ],
      conclusion: 'Muốn làm chủ Google AC, hãy làm chủ bộ Asset đa định dạng và tín hiệu đấu thầu: cung cấp video 9:16 sắc nét cùng dữ liệu tROAS sạch để mở khóa kho traffic YouTube & Search khổng lồ.',
    },
  },
  {
    slug: 'ad-fraud-detection-click-injection-sdk-spoofing',
    category: 'attribution-skan',
    readingMinutes: 10,
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    primaryKeyword: {
      en: 'mobile ad fraud detection click injection SDK spoofing',
      vi: 'phát hiện gian lận quảng cáo mobile Click Injection SDK Spoofing',
    },
    keywords: {
      en: ['click injection Android', 'click flooding detection', 'CTIT histogram analysis', 'mobile ad fraud clawback'],
      vi: ['phát hiện Click Injection', 'chặn Click Flooding', 'phân tích biểu đồ CTIT', 'khiếu nại hoàn tiền gian lận Ads'],
    },
    relatedLessonId: '2.4',
    relatedTab: 'mmp-sim',
    relatedKbSlugs: ['sdk-networks-sub-publisher-fraud-blacklist', 'google-play-install-referrer-missing-organic-inflation'],
    en: {
      seoTitle: 'Mobile Ad Fraud Playbook 2026: Detecting Click Injection, Flooding & SDK Spoofing',
      metaDescription: 'How UA teams detect Android Click Injection, Click Flooding, and SDK Spoofing using CTIT histograms, Install Referrer timestamps, and MMP anti-fraud rules.',
      h1: 'Mobile Ad Fraud Playbook: Detect & Block Click Injection, Flooding & SDK Spoofing',
      intro: 'Affiliate networks and shady sub-publishers can steal 15–40% of your organic installs and bill you for them—making fake channels look like your "highest ROAS" traffic source. Knowing how to read CTIT histograms and Referrer logs saves studios tens of thousands of dollars.',
      keyTakeaways: [
        'A healthy organic/paid Android CTIT (Click-to-Install Time) peaks smoothly at 20–90 seconds and drops off sharply; a spike under 10 seconds signals Click Injection, while a flat long tail signals Click Flooding.',
        'Beware of "too good to be true" affiliate sources with 90% D1 Retention and 0.05% CTR—they are almost certainly stealing organic users via background click spamming.',
        'Always turn on MMP Fraud Prevention (Adjust Fraud Prevention / AppsFlyer Protect360) and export rejection logs to claim monthly billing clawbacks.',
      ],
      sections: [
        {
          h2: '1. The 4 Major Mobile Ad Fraud Types & Diagnostic Signatures',
          intro: 'Use this cheat sheet whenever an unknown ad network or affiliate partner suddenly outperforms Meta and Google.',
          table: {
            headers: ['Fraud Type', 'How It Works', 'Red-Flag Signature in MMP', 'Primary Defense'],
            rows: [
              ['Click Injection (Android)', 'Malicious app listens for install broadcast & fires fake click right before open', 'Huge CTIT spike < 10s; Referrer click after install_begin', 'Play Install Referrer timestamp validation'],
              ['Click Flooding / Spam', 'Hidden background clicks sprayed across millions of devices hoping to catch organics', 'CTR > 10% or < 0.05%, flat CTIT tail across 24h, CVR < 0.1%', 'Distribution anomaly filter + cap click window'],
              ['SDK Spoofing', 'Bots forge fake MMP install & event HTTPS requests with real device IDs', 'Zero Play Console installs match; identical OS/IP clusters', 'MMP SDK Signature (SSL Pinning / Signed Requests)'],
              ['Device Farms / Emulators', 'Racks of real/virtual phones clicking & opening apps to earn CPI payouts', '0% IAP, robotic session length, burst installs from 1 ASN', 'ASN/Data-center IP block + D7 ROAS bidding'],
            ],
          },
        },
        {
          h2: '2. Monthly Anti-Fraud Audit & Clawback SOP',
          intro: 'Protect your studio budget with a 20-minute monthly raw-data check before approving ad network invoices.',
          subsections: [
            {
              h3: 'CTIT & Conversion Ratio Health Thresholds',
              body: 'Export raw install logs for all non-SAN partners (affiliates, DSPs, smaller SDK networks) and test against these 3 ratios.',
              formula: 'Healthy Click-to-Install CVR: 0.5% – 8.0%  (CVR < 0.1% => Click Flooding alert)\nHealthy CTIT < 10s share: < 3% of installs (Share > 12% => Click Injection alert)',
              bullets: [
                'Enable Adjust SDK Signature v3 or AppsFlyer Protect360 to cryptographically sign every install request against SDK Spoofing.',
                'Shorten Attribution Click Window for affiliate/DSP partners from 7 days down to 24 hours (or 12 hours) to starve click-flooders.',
                'Include an explicit "MMP-verified post-fraud billing" clause in every Insertion Order (IO) with affiliate agencies.',
              ],
            },
          ],
        },
      ],
      mistakesTitle: 'Fraud Blindspots That Trick Even Experienced UA Managers',
      commonMistakes: [
        'Celebrating an affiliate network’s 150% ROAS without checking whether Organic installs dropped by the exact same volume (cannibalization).',
        'Allowing 7-day click-through and 24-hour view-through windows on unverified DSP/affiliate traffic.',
        'Skipping MMP SDK Signature setup on Android APKs distributed outside Google Play.',
      ],
      faqs: [
        {
          q: 'Can Click Injection happen on iOS?',
          a: 'No—iOS sandboxing prevents other apps from listening to install broadcasts. However, iOS is still vulnerable to Click Flooding (if probabilistic matching is loose) and Device Farms.',
        },
        {
          q: 'If an affiliate steals organic users, why does their D7 ROAS look so high?',
          a: 'Because Organic search users naturally have the highest retention and LTV! Stealing credit for them makes the fraudster look like your best channel until you measure Total Blended Installs.',
        },
      ],
      conclusion: 'Never evaluate non-SAN partners purely on attributed ROAS. Combine CTIT histograms, Play Install Referrer validation, and incremental lift checks to keep 100% of your budget buying real incremental users.',
    },
    vi: {
      seoTitle: 'Phát Hiện & Chặn Gian Lận Quảng Cáo Mobile 2026: Click Injection, Flooding & SDK Spoofing',
      metaDescription: 'Cách đội UA phát hiện và chặn đứng gian lận Click Injection, Click Flooding, SDK Spoofing bằng biểu đồ CTIT, Google Play Install Referrer và luật chống gian lận MMP.',
      h1: 'Phát Hiện & Chặn Gian Lận Quảng Cáo Mobile (Click Injection, Click Flooding, SDK Spoofing)',
      intro: 'Các mạng affiliate hoặc sub-publisher gian lận có thể cướp 15–40% lượt cài Organic của bạn rồi tính tiền như traffic trả phí — thậm chí trông chúng còn có ROAS "đẹp nhất". Biết đọc biểu đồ CTIT và log Install Referrer sẽ giúp Studio tiết kiệm hàng chục nghìn đô la.',
      keyTakeaways: [
        'Biểu đồ CTIT (thời gian từ lúc click đến lúc cài) sạch luôn đạt đỉnh mượt ở 20–90 giây rồi giảm dần; cột vọt lên dưới 10 giây là Click Injection, còn trải phẳng suốt 24h là Click Flooding.',
        'Cảnh giác ngay với nguồn affiliate báo D1 Retention cao bất thường nhưng Click-to-Install CVR dưới 0.1% — gần như chắc chắn đang ăn cắp Organic.',
        'Luôn bật bộ lọc chống gian lận trên MMP (Adjust Fraud Prevention / Protect360) và xuất bằng chứng để trừ tiền đối soát cuối tháng.',
      ],
      sections: [
        {
          h2: '1. 4 Dạng Gian Lận Mobile Ads Phổ Biến & Dấu Hiệu Nhận Diện',
          intro: 'Dùng bảng tra cứu này mỗi khi thấy một nguồn traffic lạ bất ngờ có chỉ số đẹp hơn cả Meta và Google.',
          table: {
            headers: ['Loại Gian Lận', 'Cơ Chế Hoạt Động', 'Dấu Hiệu Đỏ Trên MMP', 'Biện Pháp Chặn Chính'],
            rows: [
              ['Click Injection (Android)', 'App độc hại nghe lén lúc máy tải app rồi bắn click giả ngay trước khi mở', 'CTIT vọt cao dưới 10 giây; click xảy ra sau install_begin', 'Đối chiếu timestamp Play Install Referrer'],
              ['Click Flooding / Spam', 'Bắn hàng triệu click ngầm lên máy người dùng để ăn may cướp Organic', 'CVR < 0.1%, biểu đồ CTIT trải ngang suốt 24h', 'Lọc phân bố bất thường + thu hẹp cửa sổ click'],
              ['SDK Spoofing', 'Bot giả lập request HTTPS gửi thẳng về server MMP để tạo install ảo', 'Số install lệch hoàn toàn Google Play Console', 'Bật SDK Signature (mã hóa chữ ký request)'],
              ['Device Farms / Giả lập', 'Dàn điện thoại thật/ảo chạy tool bấm cài app lấy tiền CPI', '0% IAP, thời gian phiên y hệt nhau, trùng dải IP', 'Chặn IP Data-center + chuyển đấu thầu D7 ROAS'],
            ],
          },
        },
        {
          h2: '2. Quy Trình Kiểm Toán Chống Gian Lận Hàng Tháng',
          intro: 'Dành 20 phút soi dữ liệu thô trước khi duyệt thanh toán hóa đơn cho các đối tác non-SAN (affiliate, DSP, SDK nhỏ).',
          subsections: [
            {
              h3: 'Ngưỡng Sức Khỏe CTIT & Tỷ Lệ Chuyển Đổi Click',
              body: 'Xuất bảng log cài đặt thô của các đối tác non-SAN và kiểm tra đối chiếu 2 ngưỡng cốt lõi dưới đây.',
              formula: 'Click-to-Install CVR sạch: 0.5% – 8.0%  (CVR < 0.1% => Báo động Click Flooding)\nTỷ lệ CTIT < 10 giây sạch: < 3% lượt cài (Trên 12% => Báo động Click Injection)',
              bullets: [
                'Bật bắt buộc Adjust SDK Signature v3 hoặc AppsFlyer Protect360 để khóa chặt lỗi SDK Spoofing.',
                'Rút ngắn cửa sổ quy đổi Click (Click Attribution Window) cho affiliate từ 7 ngày xuống 12–24 giờ.',
                'Ghi rõ điều khoản "Chỉ thanh toán cho lượt cài sạch sau khi trừ lọc gian lận MMP" trong hợp đồng IO với agency.',
              ],
            },
          ],
        },
      ],
      mistakesTitle: 'Điểm Mù Gian Lận Dễ Đánh Lừa Cả Người Làm UA Lâu Năm',
      commonMistakes: [
        'Mừng rỡ khi thấy mạng affiliate đạt ROAS 150% mà không kiểm tra xem lượng Organic có bị sụt đúng bằng số đó không.',
        'Mở cửa sổ View-Through 24h cho các mạng DSP nhỏ chưa kiểm chứng.',
        'Quên bật chữ ký SDK Signature khiến hacker giả mạo sự kiện cài đặt để rút tiền thưởng CPI.',
      ],
      faqs: [
        {
          q: 'Click Injection có xảy ra trên iOS không?',
          a: 'Không, vì cơ chế sandbox của iOS chặn app khác nghe lén sự kiện tải app. Tuy nhiên iOS vẫn có thể bị Click Flooding và dàn máy ảo Device Farms.',
        },
        {
          q: 'Tại sao nguồn ăn cắp Organic lại có D7 ROAS cao ngất ngưởng?',
          a: 'Vì người dùng tự tìm kiếm Organic vốn có tỷ lệ giữ chân và trả tiền cao nhất — kẻ gian chỉ đứng giữa cướp công ghi nhận của MMP.',
        },
      ],
      conclusion: 'Đừng bao giờ đánh giá đối tác non-SAN chỉ qua con số ROAS hiển thị. Kết hợp soi biểu đồ CTIT, Play Install Referrer và kiểm tra tổng lượng cài tăng thêm thực tế để bảo vệ 100% ngân sách.',
    },
  },
  {
    slug: 'app-store-rating-review-aso-velocity-playbook',
    category: 'creative-aso',
    readingMinutes: 8,
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    primaryKeyword: {
      en: 'app store rating optimization review velocity ASO',
      vi: 'tối ưu điểm đánh giá 4.7 sao và review velocity ASO',
    },
    keywords: {
      en: ['In-App Review API timing', 'app rating impact on CPI', 'App Store review velocity', 'handle 1-star app reviews'],
      vi: ['tối ưu In-App Review API', 'ảnh hưởng điểm sao đến CPI', 'xử lý đánh giá 1 sao', 'tăng tốc độ review Google Play'],
    },
    relatedLessonId: '6.3',
    relatedTab: 'aso',
    relatedKbSlugs: ['google-play-rating-drop-after-update-recovery', 'google-play-anr-crash-rate-bad-behavior-aso-penalty'],
    en: {
      seoTitle: 'App Rating & Review Velocity Playbook 2026: Stay Above 4.6★ & Cut Paid CPI',
      metaDescription: 'How store star ratings directly move Paid UA CPI by 25–40% and how to trigger native In-App Review API prompts safely without violating Google/Apple policies.',
      h1: 'App Store Rating & Review Velocity Playbook: Maintain 4.6★+ & Protect Paid CPI',
      intro: 'Your store star rating is the single loudest trust signal on Google Play and the App Store. Dropping from 4.6★ to 3.8★ slashes store conversion rate by 25–35%, which immediately inflates your Paid UA CPI across Meta, Google, and TikTok by +30–50%.',
      keyTakeaways: [
        'Trigger native `SKStoreReviewController` (iOS) / `ReviewManager` (Android) strictly right after a clear "Aha!" value moment—never on app launch or after an ad.',
        'Apple and Google explicitly prohibit review gating (only showing the store prompt to happy users while blocking unhappy ones)—use neutral native timing + accessible in-app support.',
        'Replying politely to 1–2 star reviews within 24 hours converts ~15–20% of frustrated users into updated 4–5 star ratings and visibly reassures new visitors.',
      ],
      sections: [
        {
          h2: '1. Quantified Impact of Star Rating on Store CVR & Paid CPI',
          intro: 'See how a half-star change ripples straight into your UA acquisition cost and organic keyword ranking.',
          table: {
            headers: ['Store Rating Band', 'Relative Store CVR', 'Impact on Paid CPI', 'Google Play / App Store ASO Effect'],
            rows: [
              ['4.7★ – 4.9★', 'Baseline (+10–15% lift)', 'Lowest CPI (Best Efficiency)', 'Strong organic keyword & featuring boost'],
              ['4.3★ – 4.6★', 'Healthy Baseline', 'Standard Market CPI', 'Stable organic ranking'],
              ['3.8★ – 4.2★', '-18% to -28% CVR drop', '+22% to +38% CPI inflation', 'Gradual keyword rank erosion'],
              ['Below 3.7★', '-40%+ CVR collapse', '+65%+ CPI (Unscalable)', 'Algorithmic demotion on Google Play'],
            ],
          },
        },
        {
          h2: '2. Policy-Safe In-App Review Trigger Architecture',
          intro: 'Design review prompts that maximize high-intent 5-star velocity while respecting platform quotas.',
          subsections: [
            {
              h3: 'Optimal Trigger Moments by App Type',
              body: 'iOS caps native review prompts at 3 times per 365 days per user; Android enforces an internal cooldown quota. Never waste a trigger on Session 1 Minute 1.',
              formula: 'Review Trigger Gate: Core_Value_Completed >= 2 AND Session_Count >= 2 AND No_Crash_In_Session',
              bullets: [
                'Utility App: Immediately after exporting the 2nd scanned PDF, finishing a fast-charge test, or saving a downloaded video.',
                'Short Drama / Media: After finishing Episode 2 or bookmarking a favorite series.',
                'Provide a prominent "Send Feedback / Report Bug" button inside Settings so frustrated users message support instead of venting in 1-star store reviews.',
              ],
            },
          ],
        },
      ],
      mistakesTitle: 'Rating Mistakes That Get Apps Penalized or Suspended',
      commonMistakes: [
        'Buying fake 5-star review farms—Google Play’s anti-spam ML wipes fake reviews and can suspend the app or developer account.',
        'Showing a custom 5-star pre-popup that blocks 1–3 star taps from reaching Google Play (violates Google Play Ratings & Reviews Policy).',
        'Triggering the review dialog right after showing a full-screen Interstitial ad or paywall rejection.',
      ],
      faqs: [
        {
          q: 'How fast does Google Play recalculate ratings after a bad update?',
          a: 'Google Play weights recent ratings heavily (especially on the latest version/device). Pushing a hotfix + healthy review velocity can recover 0.4–0.6 stars within 10–14 days.',
        },
        {
          q: 'Should we reset our App Store rating on iOS with a new version?',
          a: 'Only after fixing a severe bug that caused a temporary 1-star wave—resetting wipes your review count, which can lower social proof if you had thousands of 5-star ratings.',
        },
      ],
      conclusion: 'Every 0.3★ gain is free CPI compression across every ad channel you run. Pair well-timed native In-App Review triggers with fast customer support replies.',
    },
    vi: {
      seoTitle: 'Chiến Lược Tăng Rating 4.7★+, Review Velocity & Giảm CPI Paid UA 2026',
      metaDescription: 'Tác động trực tiếp của điểm sao Google Play/App Store lên giá CPI, thời điểm bật In-App Review API chuẩn chính sách và cách phục hồi khi bị bão 1 sao.',
      h1: 'Chiến Lược Tăng Rating 4.7★+, Review Velocity & Xử Lý Đánh Giá 1 Sao Không Vi Phạm Policy',
      intro: 'Điểm số sao là tín hiệu niềm tin mạnh nhất trên Google Play và App Store. Khi app tụt từ 4.6★ xuống 3.8★, tỷ lệ chuyển đổi trang Store (CVR) lập tức rơi 25–35%, kéo theo giá CPI trên Meta, Google và TikTok đội thêm +30% đến +50%.',
      keyTakeaways: [
        'Chỉ gọi hộp thoại `SKStoreReviewController` (iOS) / `ReviewManager` (Android) ngay sau khoảnh khắc người dùng hoàn thành tác vụ giá trị ("Aha! moment") — tuyệt đối không bật khi vừa mở app.',
        'Apple và Google nghiêm cấm lọc đánh giá (Review Gating — chỉ cho 5 sao lên Store, chặn 1–3 sao) — hãy tối ưu thời điểm bật tự nhiên và đặt nút Góp ý rõ ràng trong Cài đặt.',
        'Phản hồi lịch sự các đánh giá 1–2 sao trong vòng 24 giờ giúp kéo lại 15–20% người dùng sửa lên 4–5 sao và tăng uy tín cho khách mới.',
      ],
      sections: [
        {
          h2: '1. Tác Động Định Lượng Của Điểm Sao Lên CVR & Giá CPI',
          intro: 'Chỉ cần chênh lệch nửa sao cũng tác động mạnh vào chi phí mua user và thứ hạng từ khóa tự nhiên.',
          table: {
            headers: ['Mức Điểm Sao', 'Tác Động Lên Store CVR', 'Tác Động Lên Paid CPI', 'Hiệu Ứng ASO Tự Nhiên'],
            rows: [
              ['4.7★ – 4.9★', 'Tăng +10–15% so với chuẩn', 'CPI rẻ nhất (tối ưu nhất)', 'Đẩy mạnh thứ hạng từ khóa & đề xuất'],
              ['4.3★ – 4.6★', 'Ngưỡng khỏe mạnh', 'CPI chuẩn thị trường', 'Giữ hạng ổn định'],
              ['3.8★ – 4.2★', 'Tụt -18% đến -28% CVR', 'Đội +22% đến +38% CPI', 'Tụt hạng từ khóa dần dần'],
              ['Dưới 3.7★', 'Rơi > 40% CVR', 'Đội > 65% CPI (khó scale)', 'Thuật toán Google Play giảm hiển thị'],
            ],
          },
        },
        {
          h2: '2. Kiến Trúc Kích Hoạt In-App Review Đúng Chính Sách',
          intro: 'Tận dụng tối đa hạn mức hiển thị của iOS (3 lần/năm) và Android bằng cách chọn đúng thời điểm người dùng hài lòng nhất.',
          subsections: [
            {
              h3: 'Thời Điểm Vàng Theo Từng Dòng App',
              body: 'Không lãng phí lượt gọi In-App Review ở phiên mở đầu tiên khi người dùng chưa hiểu app làm được gì.',
              formula: 'Điều kiện gọi Review: Hoàn_thành_tác_vụ_chính >= 2 VÀ Session >= 2 VÀ Không_Crash',
              bullets: [
                'App Tiện ích: Ngay sau khi người dùng xuất xong file PDF thứ 2, tải video xong hoặc kiểm tra xong tốc độ sạc.',
                'App Short Drama / Giải trí: Ngay sau khi xem hết Tập 2 hoặc bấm lưu phim yêu thích.',
                'Đặt sẵn mục "Báo lỗi / Gửi góp ý" dễ thấy trong Cài đặt để người dùng gặp sự cố gửi email thay vì ra Store đánh 1 sao.',
              ],
            },
          ],
        },
      ],
      mistakesTitle: 'Sai Lầm Về Đánh Giá Dễ Khiến App Bị Phạt Nặng',
      commonMistakes: [
        'Mua buff review 5 sao ảo — hệ thống chống spam của Google Play sẽ quét sạch review và có thể khóa cả tài khoản Developer.',
        'Làm popup 5 sao giả để chặn người bấm 1–3 sao không cho ra Google Play (vi phạm trực tiếp Ratings & Reviews Policy).',
        'Bật hộp thoại xin đánh giá ngay sau khi vừa ép người dùng xem quảng cáo Interstitial hoặc bấm tắt Paywall.',
      ],
      faqs: [
        {
          q: 'Sau khi sửa lỗi bản cập nhật bị 1 sao, mất bao lâu để điểm Google Play hồi phục?',
          a: 'Google Play ưu tiên trọng số rất lớn cho đánh giá gần đây theo phiên bản mới nhất. Nếu tung hotfix sạch lỗi và có lượng review tự nhiên đều, điểm có thể hồi 0.4–0.6 sao trong 10–14 ngày.',
        },
        {
          q: 'Trên iOS có nên bấm Reset Rating khi ra bản mới không?',
          a: 'Chỉ nên reset nếu vừa dính một đợt bão 1 sao nặng do lỗi kỹ thuật; tránh reset khi app đã tích lũy hàng nghìn đánh giá tốt vì mất bằng chứng xã hội.',
        },
      ],
      conclusion: 'Tăng thêm 0.3 sao là cách giảm CPI miễn phí trên mọi kênh quảng cáo. Hãy chăm chút thời điểm gọi In-App Review tự nhiên và tốc độ phản hồi khách hàng.',
    },
  },
  {
    slug: 'ua-team-daily-weekly-ops-sop-and-dashboard',
    category: 'monetization-pnl',
    readingMinutes: 10,
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    primaryKeyword: {
      en: 'UA team daily weekly SOP and studio P&L dashboard',
      vi: 'quy trình vận hành UA hàng ngày và báo cáo P&L CEO',
    },
    keywords: {
      en: ['UA manager daily checklist', 'stop loss scale up rules UA', 'mobile studio cashflow net 30', 'UA weekly CEO P&L report'],
      vi: ['quy trình UA hàng ngày', 'ngưỡng cắt lỗ tăng ngân sách UA', 'quản trị dòng tiền Net 30 Net 60', 'báo cáo P&L UA cho CEO'],
    },
    relatedLessonId: '7.2',
    relatedTab: 'ua-academy',
    relatedKbSlugs: ['ua-cashflow-net-30-net-60-credit-line-planning', 'scale-daily-budget-without-breaking-roas'],
    en: {
      seoTitle: 'UA Team Daily & Weekly Ops SOP 2026: Stop-Loss Rules, Cashflow & CEO P&L',
      metaDescription: 'Production operating system for mobile UA managers: 9 AM daily check routine, objective Stop-Loss / Scale-Up rules, Net-30/60 cashflow planning, and weekly CEO P&L reports.',
      h1: 'UA Operations SOP: Daily Routine, Stop-Loss Rules, Cashflow & CEO P&L Reporting',
      intro: 'Profitable UA scaling is 20% strategy and 80% operational discipline. Without fixed daily checks, objective stop-loss thresholds, and Net-30/Net-60 cashflow visibility, fast-scaling studios either panic-kill winning campaigns or run out of credit card limit mid-month.',
      keyTakeaways: [
        'Follow a strict 9:00 AM daily check: Spend Pacing -> Technical/Postback Health -> D1/D3 Cohort ROAS -> Bid/Budget Adjustments (max ±20% per 48h).',
        'Never make bid or budget edits inside a campaign’s first 48 hours unless Spend is runaway (> 3x target CPI with 0 conversions).',
        'Track Working Capital Gap explicitly: Meta/Google bill weekly or instantly while AdMob/Apple/Google pay out on Net-30 to Net-60 cycles.',
      ],
      sections: [
        {
          h2: '1. Objective Daily Stop-Loss & Scale-Up Decision Matrix',
          intro: 'Remove emotional guesswork by enforcing clear mathematical rules across every UA specialist.',
          table: {
            headers: ['Campaign Status (D3/D7 Cohort)', 'Signal Condition', 'Required UA Action', 'Cooldown Window'],
            rows: [
              ['Strong Scale', 'ROAS >= 120% Target & Spend >= 85% Cap', 'Raise Budget +20% (or loosen bid +5%)', 'Wait 48h before next edit'],
              ['Healthy Cruise', 'ROAS 95% – 119% Target', 'Do NOT touch bid/budget; add fresh creatives', 'Monitor daily'],
              ['Mild Underperform', 'ROAS 75% – 94% Target (3 days straight)', 'Trim Bid -10% OR Budget -15%; pause worst assets', 'Wait 48–72h'],
              ['Hard Stop-Loss', 'ROAS < 65% Target & Spend > 5x Target CPA', 'Pause campaign / creative; audit store & postbacks', 'Re-test with new angle'],
            ],
          },
        },
        {
          h2: '2. Weekly CEO P&L & Cashflow Formula',
          intro: 'Ad ROAS > 100% does NOT guarantee Studio Net Profit once you include agency fees, MMP costs, creative payroll, and payout lag.',
          subsections: [
            {
              h3: 'Studio Net Contribution Profit & Working Capital Formula',
              body: 'Report both Cohort Projected Profit (for UA decisions) and Cashflow Balance (for Finance/CEO planning) every Monday morning.',
              formula: 'Weekly Net Profit = (Net_IAA + Net_IAP_Sub) - Ad_Spend - MMP_Tools - Creative_Cost\nWorking Capital Needed = Daily_Ad_Spend x (Payout_Lag_Days - Credit_Card_Grace_Days)',
              bullets: [
                'Example Cashflow Trap: At $3,000/day spend with Net-45 AdMob/Apple payouts and 15-day card billing, you need ~$90,000 working capital even at 130% ROAS!',
                'Separate Paid Cohort ROAS from Blended eCPI / Total Studio Revenue so leadership sees Organic K-Factor lift clearly.',
                'Hold a 30-minute Monday Creative & UA Sync: review Top 3 Winners, Bottom 3 Losers, and lock next week’s 6 new creative briefs.',
              ],
            },
          ],
        },
      ],
      mistakesTitle: 'Operational Habits That Sabotage UA Teams',
      commonMistakes: [
        'Micro-managing bids every morning at 10 AM and evening at 8 PM—keeping Google/Meta perpetually stuck in Learning Limited.',
        'Scaling daily spend 3x in one week without confirming credit card limits or Net-60 cash runway.',
        'Reporting only Ad-Network dashboard ROAS to the CEO without reconciling against real bank/AdMob/Play Console net payouts.',
      ],
      faqs: [
        {
          q: 'What is the best time of day to increase budgets on Meta and Google?',
          a: 'At 00:00 account timezone (or early morning before 08:00) so the daily pacing algorithm distributes the new budget smoothly across all 24 hours instead of spiking afternoon CPMs.',
        },
        {
          q: 'How do studios solve the Net-30/Net-60 cashflow gap when scaling profitable apps?',
          a: 'Use Google/Meta Monthly Invoicing (Net-30 credit line once eligible), corporate charge cards with 30–45 day grace periods, or non-dilutive UA financing facilities tied to verified store receivables.',
        },
      ],
      conclusion: 'World-class UA teams win through calm, repeatable operating rhythms: daily health checks, objective 48-hour scaling rules, weekly creative sprints, and crystal-clear Studio P&L.',
    },
    vi: {
      seoTitle: 'Quy Trình Vận Hành UA Hàng Ngày (Daily SOP), Ngưỡng Cắt Lỗ & Báo Cáo P&L CEO',
      metaDescription: 'Hệ thống vận hành chuẩn cho team UA Mobile: lịch kiểm tra 9h sáng, bảng quy tắc Cắt lỗ / Scale ngân sách 48h, tính dòng tiền Net-30/60 và báo cáo P&L CEO.',
      h1: 'Quy Trình Vận Hành UA Hàng Ngày/Tuần (Daily SOP), Ngưỡng Cắt Lỗ & Báo Cáo P&L CEO',
      intro: 'Scale UA có lãi gồm 20% chiến lược và 80% kỷ luật vận hành. Nếu không có lịch kiểm tra cố định, ngưỡng cắt lỗ rõ ràng và bài toán dòng tiền Net-30/Net-60, Studio rất dễ tắt nhầm camp tốt vì tâm lý hoặc đứt dòng tiền thẻ tín dụng giữa tháng.',
      keyTakeaways: [
        'Duy trì thói quen 9h sáng hàng ngày: Tốc độ tiêu tiền (Pacing) → Sức khỏe kỹ thuật/Postback → Cohort ROAS D1/D3 → Điều chỉnh Bid/Budget (tối đa ±20% mỗi 48h).',
        'Không động vào Bid hay Budget trong 48 giờ đầu mở camp trừ khi tiêu tiền vượt kiểm soát (> 3x Target CPI mà 0 chuyển đổi).',
        'Luôn tính trước khoảng trống dòng tiền: Meta/Google thu tiền ngay hoặc hàng tuần trong khi AdMob/Apple/Google trả tiền chậm 30–60 ngày (Net-30/60).',
      ],
      sections: [
        {
          h2: '1. Bảng Quy Tắc Cắt Lỗ & Tăng Ngân Sách Định Lượng',
          intro: 'Loại bỏ hoàn toàn cảm tính bằng bộ quy tắc thống nhất cho mọi nhân sự UA trong Studio.',
          table: {
            headers: ['Trạng Thái Camp (Cohort D3/D7)', 'Điều Kiện Tín Hiệu', 'Hành Động Bắt Buộc', 'Thời Gian Chờ'],
            rows: [
              ['Scale Mạnh', 'ROAS >= 120% Mục tiêu & Tiêu >= 85% Cap', 'Tăng ngân sách +20% (hoặc nới bid +5%)', 'Chờ đủ 48h mới sửa tiếp'],
              ['Chạy Ổn Định', 'ROAS 95% – 119% Mục tiêu', 'GIỮ NGUYÊN bid/budget; nạp thêm Creative mới', 'Theo dõi hàng ngày'],
              ['Suy Giảm Nhẹ', 'ROAS 75% – 94% (3 ngày liên tiếp)', 'Hạ Bid -10% HOẶC Budget -15%; tắt asset yếu', 'Chờ 48–72h'],
              ['Cắt Lỗ Cứng', 'ROAS < 65% & Chi tiêu > 5x Target CPA', 'Tắt camp / creative; kiểm tra lại Store & Postback', 'Test lại góc mới'],
            ],
          },
        },
        {
          h2: '2. Công Thức Báo Cáo P&L Tuần & Vốn Lưu Động Cho CEO',
          intro: 'ROAS trên dashboard > 100% KHÔNG đồng nghĩa Studio có lãi ròng khi chưa trừ phí MMP, lương làm Creative, phí thẻ và độ trễ dòng tiền.',
          subsections: [
            {
              h3: 'Công Thức Lãi Ròng & Vốn Lưu Động UA',
              body: 'Sáng thứ Hai hàng tuần cần báo cáo song song 2 bảng: Lợi nhuận dự phóng theo Cohort (cho quyết định UA) và Dòng tiền thực (cho CEO/Tài chính).',
              formula: 'Lãi Ròng Tuần = (Net_IAA + Net_IAP_Sub) - Chi_Phí_Ads - Phí_MMP_Tools - Chi_Phí_Creative\nVốn Lưu Động Cần Có = Chi_Tiêu_Ads_Ngày x (Ngày_Chờ_Tiền_Về - Ngày_Ân_Hạn_Thẻ)',
              bullets: [
                'Ví dụ bẫy dòng tiền: Chạy $3,000/ngày, tiền AdMob/Apple về sau 45 ngày còn thẻ thanh toán mỗi 15 ngày → Bạn cần sẵn $90,000 vốn lưu động ngay cả khi ROAS đạt 130%!',
                'Tách rõ Paid Cohort ROAS với Blended eCPI (gồm cả Organic) để CEO thấy rõ hiệu ứng kéo Organic K-Factor.',
                'Họp đồng bộ UA & Creative 30 phút sáng thứ Hai: chốt Top 3 Winner, Bottom 3 Loser và 6 brief Creative cho tuần mới.',
              ],
            },
          ],
        },
      ],
      mistakesTitle: 'Thói Quen Vận Hành Phá Hỏng Hiệu Quả Team UA',
      commonMistakes: [
        'Sáng 10h chỉnh bid, tối 8h lại chỉnh tiếp — làm tài khoản Google/Meta kẹt mãi trong Learning Limited.',
        'Đẩy ngân sách tăng gấp 3 lần trong 1 tuần mà quên kiểm tra hạn mức thẻ và lịch tiền AdMob về.',
        'Báo cáo CEO số doanh thu lấy từ dashboard Meta/Google mà không đối soát với doanh thu thực nhận trên AdMob / Play Console.',
      ],
      faqs: [
        {
          q: 'Nên tăng ngân sách Meta và Google vào khung giờ nào trong ngày?',
          a: 'Tốt nhất là 00:00 theo múi giờ tài khoản quảng cáo (hoặc đầu giờ sáng trước 08:00) để hệ thống chia đều ngân sách mới cho trọn 24 tiếng, tránh dồn tiền đắt vào buổi tối.',
        },
        {
          q: 'Làm sao giải quyết bài toán thiếu vốn lưu động Net-30/Net-60 khi app đang lãi?',
          a: 'Xin hạn mức trả sau Monthly Invoicing của Google/Meta (Net-30), dùng thẻ doanh nghiệp miễn lãi 45 ngày, hoặc kiểm soát tốc độ tăng ngân sách theo chu kỳ tiền về.',
        },
      ],
      conclusion: 'Đội UA mạnh chiến thắng bằng nhịp vận hành điềm tĩnh và có hệ thống: kiểm tra sức khỏe mỗi sáng, tuân thủ kỷ luật 48h, họp sprint Creative hàng tuần và minh bạch P&L từng đồng.',
    },
  },
];
