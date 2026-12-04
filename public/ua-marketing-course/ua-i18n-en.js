/* ==========================================================================
   UA Growth Academy — Full Global English (EN) Localization Pack
   Losslessly toggles between Global English (EN) and Vietnamese (VI)
   across the Header, Tabs, 7 Modules, 29 Lessons, Milestone Exams & Quizzes.
   ========================================================================== */
(function () {
  'use strict';

  const EN_MODULE_TITLES = {
    0: 'Module 0: UA Foundations & Core Metrics',
    1: 'Module 1: Attribution, MMP & Tracking Setup',
    2: 'Module 2: Competitor Spy & Winning Video Creatives',
    3: 'Module 3: Launching Campaigns Across 4 Ad Networks',
    4: 'Module 4: Data Reading, Cohort LTV & Optimization',
    5: 'Module 5: Store ASO, A/B Testing & Media Planning',
    6: 'Module 6: iOS SKAN 4.0, Creative Lab & Studio P&L',
  };

  function buildLessonHtml(spec) {
    const kpiHtml = spec.metrics && spec.metrics.length
      ? `<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">${spec.metrics.map(m => `
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">${m.label}</div>
            <div class="text-lg font-extrabold font-mono text-slate-900">${m.value}</div>
            <div class="text-xs text-slate-600">${m.note}</div>
          </div>`).join('')}</div>`
      : '';

    const sectionsHtml = (spec.sections || []).map(sec => `
      <div class="p-6 rounded-2xl bg-white border border-slate-200 space-y-3.5 shadow-2xs">
        <h4 class="text-base font-bold text-slate-900">${sec.heading}</h4>
        <p class="text-sm text-slate-700 leading-relaxed">${sec.body}</p>
        ${sec.formula ? `<pre class="p-3.5 rounded-xl bg-slate-900 text-emerald-300 font-mono text-xs overflow-x-auto leading-relaxed"><code>${sec.formula}</code></pre>` : ''}
        ${sec.bullets ? `<ul class="list-disc pl-5 space-y-1.5 text-sm text-slate-700">${sec.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
      </div>`).join('');

    const checklistHtml = spec.checklist && spec.checklist.length
      ? `<div class="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2.5">
          <div class="text-xs font-extrabold uppercase tracking-wider text-emerald-800">Production Studio Checklist</div>
          <ul class="list-disc pl-5 space-y-1.5 text-sm text-emerald-950">${spec.checklist.map(c => `<li>${c}</li>`).join('')}</ul>
        </div>`
      : '';

    const pitfallHtml = spec.pitfall
      ? `<div class="p-5 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-1.5">
          <div class="text-xs font-extrabold uppercase tracking-wider text-rose-800">Common Mistake to Avoid</div>
          <p class="text-sm text-rose-950 leading-relaxed">${spec.pitfall}</p>
        </div>`
      : '';

    return `<div class="ua-lesson-body"><div class="space-y-6">
      <div class="p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white space-y-2.5">
        <div class="text-[11px] font-mono uppercase tracking-widest text-indigo-300">AI Software Studio · Global UA Curriculum</div>
        <p class="text-sm sm:text-base text-slate-100 leading-relaxed">${spec.intro}</p>
      </div>
      ${kpiHtml}
      ${sectionsHtml}
      ${checklistHtml}
      ${pitfallHtml}
    </div></div>`;
  }

  const EN_LESSONS = {
    '0.1': {
      title: 'Mobile UA Ecosystem, App Funnel & Monetization Architecture',
      time: '15 mins',
      skillGroup: 'UA Foundations',
      toolName: 'Funnel Architecture',
      spec: {
        intro: 'User Acquisition (UA) is the engine that buys profitable mobile app installs at scale. Every dollar spent on Google, Meta, TikTok, or SDK networks must return more Net Lifetime Value (LTV) than its Customer Acquisition Cost (CAC) within the studio payback window.',
        metrics: [
          { label: 'Core Rule', value: 'LTV > CAC', note: 'Net revenue after store fees must beat CPI' },
          { label: 'Payback Target', value: 'D30 – D90', note: 'Cashflow breakeven horizon for apps' },
          { label: 'Blended Growth', value: 'Paid + Organic', note: 'Paid UA lifts store rank via K-Factor' },
        ],
        sections: [
          {
            heading: '1. End-to-End Mobile App Growth Funnel',
            body: 'A UA manager diagnoses performance by isolating every single conversion step from ad impression to net cash in the bank.',
            formula: 'Impressions -> (CTR) -> Clicks -> (CVR) -> Installs -> (Activation) -> Retained Users (D1/D7/D30) -> (ARPDAU / IAP) -> Net LTV',
            bullets: [
              'Top of Funnel (Creative): CPM, Thumbstop Rate (3s view / Impressions), CTR, and IPM.',
              'Mid Funnel (Store Listing): Store Page Views -> Installs (CVR) driven by icon, title, rating, and screenshots.',
              'Bottom of Funnel (Product & Monetization): Onboarding completion, D1/D7 retention, Ad eCPM, and Subscription/IAP conversion.',
            ],
          },
          {
            heading: '2. Three Studio Monetization Models',
            body: 'Your monetization model determines which ad network bidding strategy (tCPI, tCPA, or tROAS) you must select.',
            bullets: [
              'IAA (In-App Advertising): Utilities, hyper-casual, short-drama apps monetized via AdMob / AppLovin MAX (App Open, Interstitial, Rewarded, Native).',
              'IAP / Subscriptions: Productivity, AI tools, health, and mid-core games monetized via Google Play / App Store billing (15%–30% platform cut).',
              'Hybrid Monetization: Combines Rewarded/Interstitial ads for non-payers with VIP subscriptions / coin packs for whales — fastest payback window.',
            ],
          },
        ],
        checklist: [
          'Map your app monetization model (IAA, IAP, or Hybrid) before launching any campaign.',
          'Always calculate Net Revenue = Ad Revenue + (Gross IAP × 0.85) under Small Business Program.',
        ],
        pitfall: 'Judging campaigns solely by cheap CPI. A $0.08 Tier-3 install with $0.02 LTV loses money, while a $2.50 US install with $4.20 LTV scales profitably.',
      },
    },
    '0.2': {
      title: 'Core UA Metrics Dictionary & Industry Benchmarks (CPI, IPM, ROAS, LTV)',
      time: '20 mins',
      skillGroup: 'UA Unit Economics',
      toolName: 'Benchmark Sheet',
      spec: {
        intro: 'Mastering the exact mathematical relationship between CPM, CTR, CVR, IPM, CPI, and ROAS lets you diagnose why a campaign failed within 30 seconds of opening an ad dashboard.',
        metrics: [
          { label: 'IPM Formula', value: 'CTR × CVR × 1000', note: 'Installs per 1,000 impressions' },
          { label: 'CPI Formula', value: 'CPM / IPM', note: 'Lower CPI via higher IPM or lower CPM' },
          { label: 'ROAS D7', value: 'Rev D7 / Spend', note: 'Target 35%–70%+ depending on payback' },
        ],
        sections: [
          {
            heading: '1. The Golden Equation of Mobile User Acquisition',
            body: 'CPI is never a magic number — it is strictly the ratio of media price (CPM) divided by creative + store conversion power (IPM).',
            formula: 'CTR = Clicks / Impressions\nCVR = Installs / Clicks\nIPM = (Installs / Impressions) × 1,000 = CTR × CVR × 1,000\nCPI = Spend / Installs = CPM / IPM\nROAS Dn = (Cohort Net Revenue by Day N / Campaign Spend) × 100%',
          },
          {
            heading: '2. Typical Mobile App Benchmarks by GEO Tier',
            body: 'Never mix Tier 1 and Tier 3 in the same tCPI campaign because their clearing prices differ by 10x–20x.',
            bullets: [
              'Tier 1 (US, UK, CA, AU, DE, JP): CPM $12–$35 | CPI $1.20–$4.50 | Strong IAP & high AdMob eCPM ($15–$40).',
              'Tier 2 (KR, TW, FR, BR, MX, TH, MY): CPM $3–$10 | CPI $0.25–$1.10 | Balanced volume and hybrid monetization.',
              'Tier 3 (IN, ID, VN, PH, PK, EG): CPM $0.60–$2.50 | CPI $0.05–$0.25 | Great for soft-launch crash testing and high install volume.',
            ],
          },
        ],
        checklist: [
          'Always inspect IPM alongside CPI — if CPM rises during Q4 holidays, high IPM protects your margins.',
          'Track Cohort ROAS (D0, D1, D3, D7, D30), never confuse blended daily revenue with cohort payback.',
        ],
        pitfall: 'Comparing D7 ROAS of an IAP subscription app (slow payback, high D30 LTV) against a hyper-casual IAA game (fast D1/D3 payback).',
      },
    },
    '0.3': {
      title: 'Campaign Diagnostic Decision Tree & Daily Optimization SOP',
      time: '15 mins',
      skillGroup: 'UA Troubleshooting',
      toolName: 'Optimization Flowchart',
      spec: {
        intro: 'Professional UA managers do not guess when CPI spikes or ROAS drops. They run a strict diagnostic decision tree separating Media Auction, Creative, Store Listing, and Product Monetization.',
        metrics: [
          { label: 'High CTR + Low CVR', value: 'Store / Mislead', note: 'Ad clicks well, Store fails to convert' },
          { label: 'Low CTR + High CVR', value: 'Weak Creative', note: 'Fix 3-second hook immediately' },
          { label: 'Good CPI + Low ROAS', value: 'Monetization/Geo', note: 'Check D1 retention & ad show rate' },
        ],
        sections: [
          {
            heading: '1. Four-Quadrant Diagnostic Matrix',
            body: 'Isolate the single broken link before editing bids or pausing campaigns:',
            bullets: [
              'Zero Spend after 24h -> Bid below auction floor, Daily Budget < 50x tCPI, or disapproved assets.',
              'High CTR (>2%) + Low CVR (<15%) -> Clickbait creative mismatch or unlocalized Play Store screenshots/low rating (<3.8 stars).',
              'Low CTR (<0.7%) + Normal CVR -> Weak opening 3-second hook or Ad Fatigue (Frequency > 3.5).',
              'Healthy CPI + Poor D7 ROAS -> Low D1 Retention (<25%), broken onboarding paywall, or bad sub-publishers.',
            ],
          },
          {
            heading: '2. Safe Daily Optimization Cadence',
            body: 'Modern ML algorithms (Google AC, Meta AAA) punish frequent erratic edits by resetting the learning phase.',
            formula: 'Max Bid / Budget Edit Rule: +/- 15% to 20% per 48-72 hours\nMinimum Statistical Threshold: >= 1,500 impressions or >= 3x target CPA before cutting an ad',
          },
        ],
        checklist: [
          'Audit campaigns at the same time every morning using yesterday’s settled MMP cohort data.',
          'Document every bid, budget, and creative swap in a change log to correlate cause and effect.',
        ],
        pitfall: 'Pausing a new campaign after 6 hours because morning CPI looks high — always evaluate after at least 48–72 hours of ML calibration.',
      },
    },
    '1.1': {
      title: 'MMP Attribution Architecture: Adjust, AppsFlyer & Last-Touch Deduplication',
      time: '20 mins',
      skillGroup: 'MMP & Attribution',
      toolName: 'MMP Simulator',
      spec: {
        intro: 'A Mobile Measurement Partner (MMP) such as Adjust, AppsFlyer, or Singular acts as the single source of truth that deduplicates installs across Google, Meta, TikTok, and SDK ad networks.',
        metrics: [
          { label: 'Click Window', value: '7 Days', note: 'Standard deterministic click attribution' },
          { label: 'View Window', value: '24 Hours', note: 'View-through attribution (VTA)' },
          { label: 'Discrepancy Norm', value: '5% – 15%', note: 'Expected gap between Ad Network & MMP' },
        ],
        sections: [
          {
            heading: '1. Why You Cannot Trust Self-Reporting Networks Alone',
            body: 'If a user clicks a Meta ad, watches a TikTok video, and then searches on Google Play, all three networks may claim the same install inside their own dashboards. The MMP enforces Last-Touch Attribution so you never double-count revenue.',
            bullets: [
              'Android Deterministic Matching: Uses Google Play Install Referrer API + GAID (Google Advertising ID).',
              'iOS Privacy-Safe Attribution: Combines Apple SKAdNetwork (SKAN 4.0) with ATT-consented IDFA matching.',
              'Fraud Prevention: Filters click injection, click spamming, and SDK spoofing before paying partners.',
            ],
          },
        ],
        checklist: [
          'Integrate MMP SDK at app launch (`onCreate`) and verify test installs on a sandbox device.',
          'Align Attribution Windows across Ad Network dashboards and your MMP (7d click / 1d view).',
        ],
        pitfall: 'Looking at Google Ads dashboard installs instead of MMP deduplicated installs when calculating true studio blended ROAS.',
      },
    },
    '1.2': {
      title: 'In-App Event Taxonomy, Firebase Linking & S2S Postbacks',
      time: '25 mins',
      skillGroup: 'Tracking & Postbacks',
      toolName: 'MMP & Firebase',
      spec: {
        intro: 'Bidding algorithms are only as smart as the conversion signals you feed them. Properly configured Server-to-Server (S2S) postbacks let Google AC, Meta, and TikTok optimize for paying users and high-value ad watchers.',
        metrics: [
          { label: 'Core Event', value: 'ad_impression', note: 'Passes real-time ILRD ad revenue' },
          { label: 'IAP Signal', value: 'af_purchase', note: 'Server-validated receipt value' },
          { label: 'Target Volume', value: '50+ / week', note: 'Minimum events for ML stability' },
        ],
        sections: [
          {
            heading: '1. Essential UA Event Schema',
            body: 'Keep your event map clean and focused on signals that happen within D0–D3 so ad networks learn quickly:',
            formula: '1. first_open / install (Base funnel)\n2. onboarding_complete (Activation proxy)\n3. ad_impression_revenue (ILRD — Impression-Level Ad Revenue)\n4. start_trial / in_app_purchase (Verified currency + amount)\n5. retention_d1 / core_action_3x (High-intent proxy event)',
          },
          {
            heading: '2. Verifying HTTP 200 Postbacks',
            body: 'Always test your event postbacks before funding AC 2.0 (tCPA) or tROAS campaigns.',
            bullets: [
              'Link Firebase directly to Google Ads for zero-latency Android `ad_impression` and `in_app_purchase` signals.',
              'Enable Partner Postbacks inside Adjust/AppsFlyer for Meta, TikTok, AppLovin, and Mintegral.',
              'Always pass revenue value and ISO currency (`USD`) on purchase and ad revenue events.',
            ],
          },
        ],
        checklist: [
          'Verify that AdMob / MAX Impression-Level Revenue Data (ILRD) fires cleanly to Firebase & MMP.',
          'Confirm Purchase events are server-validated against Google Play / Apple receipts to prevent spoofed fake ROAS.',
        ],
        pitfall: 'Sending unverified client-side purchase events — hacked APKs will fire fake $999 purchases and poison your tROAS model.',
      },
    },
    '1.3': {
      title: 'Unit Economics Modeling: Cohort LTV Curve vs CAC & Mediation Floor',
      time: '20 mins',
      skillGroup: 'Unit Economics',
      toolName: 'LTV Calculator',
      spec: {
        intro: 'Before scaling past $100/day, build a Cohort LTV Curve to know your exact Maximum Allowable CPI (Max Bid) for each country and platform.',
        metrics: [
          { label: 'LTV Formula', value: 'ARPDAU × LT', note: 'Average revenue per daily user × Lifetime days' },
          { label: 'D30 Multiplier', value: 'D7 × 1.8–2.5', note: 'Typical utility/drama LTV extension' },
          { label: 'Margin Buffer', value: '20% – 30%', note: 'Target profit above breakeven CAC' },
        ],
        sections: [
          {
            heading: '1. Calculating Max Allowable CPI',
            body: 'Never guess your tCPI bid. Derive it backwards from your real D7 and D30 LTV:',
            formula: 'Expected Lifetime Days (LT D30) = 1 + Sum(Retention D1..D30)\nLTV D30 = ARPDAU × LT D30 + Net IAP per Install\nMax Profitable CPI = LTV D30 × (1 - Target Profit Margin)',
          },
        ],
        checklist: [
          'Build separate LTV models for Android vs iOS and for Tier 1 vs Tier 2 vs Tier 3.',
          'Re-calibrate LTV multipliers every month after any major app UI or ad frequency update.',
        ],
        pitfall: 'Using overall blended ARPDAU to set bids in a new country whose eCPM is 5x lower than the US.',
      },
    },
    '2.1': {
      title: 'Competitor Ad Spy Research: Meta Ad Library, TikTok Creative Center & Google Ads Transparency',
      time: '20 mins',
      skillGroup: 'Creative Research',
      toolName: 'Ad Spy Workflow',
      spec: {
        intro: 'Creative drives 70%+ of performance in modern automated app campaigns. Top UA teams never brainstorm from scratch — they systematically reverse-engineer proven winners running for 30+ days.',
        metrics: [
          { label: 'Winner Signal', value: '30+ Days Live', note: 'Ads running >30 days are profitable' },
          { label: 'Free Spy Tools', value: '3 Official Hubs', note: 'Meta Library, TikTok CC, Google Transparency' },
          { label: 'Weekly Cadence', value: '10–15 Ads', note: 'Log hooks, angles, CTAs in a spy sheet' },
        ],
        sections: [
          {
            heading: '1. Three Free Official Spy Libraries Every UA Specialist Uses',
            body: 'Filter by active duration and country to uncover your competitors’ highest-spend concepts:',
            bullets: [
              'Meta Ad Library: Search competitor Page name -> filter Active Ads -> sort oldest active start date first.',
              'TikTok Creative Center (Top Ads): Filter by App Installs objective, region (US/Global), and 30-day CTR/CVR top 1%.',
              'Google Ads Transparency Center: Inspect competitor advertiser names to see their active YouTube Shorts & Play Display assets.',
            ],
          },
        ],
        checklist: [
          'Deconstruct every winning competitor video into: First 3s Visual Hook, Core Pain Point, App Demo, and End-Card CTA.',
          'Never copy 1:1 — adapt the psychological angle and pacing to your own app’s authentic UI.',
        ],
        pitfall: 'Testing creatives that only look "pretty" to designers instead of hooks proven to stop thumbs in social feeds.',
      },
    },
    '2.2': {
      title: 'Analyzing Winning Video Mechanics: Hook Rate, Hold Rate & IPM',
      time: '20 mins',
      skillGroup: 'Creative Analytics',
      toolName: 'Creative Diagnostics',
      spec: {
        intro: 'Data turns creative production from subjective art into repeatable science. By tracking Thumbstop Rate (3s View) and Hold Rate (ThruPlay / 15s), you know whether to fix the opening hook or the middle app demo.',
        metrics: [
          { label: 'Thumbstop Target', value: '>= 30% – 40%', note: '3-second video views / Impressions' },
          { label: 'Hold Rate Target', value: '>= 12% – 18%', note: '15s / ThruPlay views / Impressions' },
          { label: 'Video Ratios', value: '9:16, 1:1, 16:9', note: 'Mandatory full placement coverage' },
        ],
        sections: [
          {
            heading: '1. How to Diagnose a Video by Funnel Metrics',
            body: 'Read the three creative KPIs sequentially:',
            formula: 'Thumbstop Rate (Hook) = 3-Second Video Plays / Impressions\nHold Rate (Body) = ThruPlays (or 15s Views) / Impressions\nClick-to-Install (CVR) = Installs / Outbound Clicks',
            bullets: [
              'Low Hook (<25%) -> Replace the first 3 seconds with stronger motion, bold problem caption, or native UGC face-cam.',
              'High Hook (>35%) + Low Hold (<8%) -> The hook worked, but the middle demo is slow or boring. Cut faster (1.5–2s per shot).',
              'High Hook + High Hold + Low CTR -> Weak Call-to-Action or unclear app benefit at seconds 10–15.',
            ],
          },
        ],
        checklist: [
          'Always design videos for sound-off viewing first with high-contrast dynamic captions.',
          'Show real app UI or core emotional payoff within the first 5 seconds.',
        ],
        pitfall: 'Throwing away an entire winning video body when only the first 3-second hook has fatigued.',
      },
    },
    '2.3': {
      title: 'Writing Production-Grade Creative Briefs: 3s Hook + 9s Core + 3s CTA',
      time: '20 mins',
      skillGroup: 'Creative Production',
      toolName: 'Creative Brief Spec',
      spec: {
        intro: 'A clear 1-page Creative Brief aligns UA managers and video editors so every sprint produces testable, modular variations rather than random one-off videos.',
        metrics: [
          { label: 'Optimal Length', value: '15s – 25s', note: 'Sweet spot for Shorts, Reels & TikTok' },
          { label: 'Modular Matrix', value: '3H × 2B × 2C', note: '12 testable ads from minimal editing' },
          { label: 'Refresh Cycle', value: '7 – 14 Days', note: 'Prevent Ad Fatigue before CPI spikes' },
        ],
        sections: [
          {
            heading: '1. The 3s – 9s – 3s Winning Script Blueprint',
            body: 'Structure every performance video brief around three exact time blocks:',
            bullets: [
              '0:00 – 0:03 (Scroll-Stopper Hook): Visual pattern interrupt + painful relatable question or dramatic transformation.',
              '0:03 – 0:12 (Core Value Demo): Fast-paced proof showing the app solving the problem in 2–3 taps.',
              '0:12 – 0:15 (Actionable CTA): Clear app icon, store badge, and direct command ("Scan in 1 tap — Free on Google Play").',
            ],
          },
        ],
        checklist: [
          'Include safe-zone overlays (avoid bottom 20% and right edge where TikTok/Reels icons sit).',
          'Name every file cleanly: `App_Concept_HookA_9x16_EN_v1.mp4` for easy cross-network reporting.',
        ],
        pitfall: 'Putting a 3-second studio logo intro at the start of a performance ad — 70% of users scroll away before the ad even begins.',
      },
    },
    '3.1': {
      title: 'Launching Google App Campaigns (UAC): AC 1.0 (tCPI), AC 2.0 (tCPA) & tROAS',
      time: '30 mins',
      skillGroup: 'Google App Campaigns',
      toolName: 'Google Ads Console',
      spec: {
        intro: 'Google App Campaigns distribute automatically across Google Play Search, YouTube, YouTube Shorts, Discover, and AdMob Display. Success depends on disciplined campaign structure, proper budget-to-bid ratios, and rich themed Asset Groups.',
        metrics: [
          { label: 'AC 1.0 Budget', value: '>= 50 × tCPI', note: 'Required daily budget for ML learning' },
          { label: 'AC 2.0 Budget', value: '>= 10 × tCPA', note: 'Needs 10+ in-app events per day' },
          { label: 'Asset Diversity', value: '5H + 5D + 20V', note: 'Fill all portrait, square & landscape slots' },
        ],
        sections: [
          {
            heading: '1. Choosing the Right Google AC Campaign Type',
            body: 'Progress through Google’s maturity ladder as your conversion volume grows:',
            bullets: [
              'Install Volume (AC 1.0 / tCPI): Launch phase to gather initial installs, test store CVR, and warm up Firebase signals.',
              'In-App Actions (AC 2.0 / tCPA): Optimize for `onboarding_complete`, `start_trial`, or `ad_watch_3x` once hitting 30–50 events/day.',
              'Target ROAS (AC 3.0 / tROAS): Bid directly on Ad Revenue (AdMob/ILRD) or IAP value once generating 50+ value events/week.',
            ],
          },
          {
            heading: '2. Structuring Themed Asset Groups',
            body: 'Group assets by distinct user intent/angle (e.g., AG1: Speed & Utility, AG2: Pain-Point UGC, AG3: Feature Demo) rather than dumping 40 unrelated assets into one group.',
          },
        ],
        checklist: [
          'Separate Tier 1, Tier 2, and Tier 3 GEOs into independent campaigns.',
          'Exclude low-value languages or set exact language targeting matching your creative language.',
          'Practice setting up a full campaign in the 1:1 Google Ads Console simulator tab above.',
        ],
        pitfall: 'Changing tCPI bids by more than 20% in a single day or editing campaigns twice within 24 hours, which triggers a full learning reset.',
      },
    },
    '3.2': {
      title: 'Launching Meta Advantage+ App Campaigns (AAA) & Scaling Rules',
      time: '25 mins',
      skillGroup: 'Meta App Ads',
      toolName: 'Meta Ads Manager',
      spec: {
        intro: 'Meta Advantage+ App Campaigns (formerly Automated App Ads) use broad audience targeting and aggressive machine learning across Facebook Feed, Instagram Reels, Stories, and Audience Network.',
        metrics: [
          { label: 'Exit Learning', value: '50 Events / 7d', note: 'Per Ad Set to stabilize CPA/ROAS' },
          { label: 'Creative Cap', value: '3 – 6 Active Ads', note: 'Test in Sandbox, graduate winners to Scale' },
          { label: 'Scale Limit', value: '+20% / 48h', note: 'Protect learning phase stability' },
        ],
        sections: [
          {
            heading: '1. Studio 2-Campaign Architecture (Sandbox + Scale)',
            body: 'Never dump 10 untested videos directly into a $1,000/day scaling AAA campaign:',
            bullets: [
              'Campaign 1 — Creative Testing Sandbox: Dedicated daily budget (e.g. $100/day) testing 3–5 new concepts fairly until each reaches 2,000+ impressions.',
              'Campaign 2 — Scaling AAA (MAI / AEO / VO): Receives only proven winning Post IDs that beat KPI targets in Sandbox.',
              'Always preserve social proof (likes/comments) by transferring winning ads via Post ID.',
            ],
          },
        ],
        checklist: [
          'Verify Meta SDK / App Events Manager receives `fb_mobile_activate_app` and purchase/ad-revenue events.',
          'Practice launching an AAA campaign in the 1:1 Meta Ads Manager simulator tab above.',
        ],
        pitfall: 'Over-segmenting by narrow interests and ages — broad targeting (country + OS + age 18+) consistently outperforms micro-targeting on Meta AAA.',
      },
    },
    '3.3': {
      title: 'Launching TikTok App Promotion & Spark Ads Playbook',
      time: '25 mins',
      skillGroup: 'TikTok App Ads',
      toolName: 'TikTok Ads Manager',
      spec: {
        intro: 'TikTok is the fastest creative-velocity channel in mobile UA. Authentic, creator-style native videos (Spark Ads) dramatically outperform polished corporate commercials, but creatives fatigue within 7–14 days.',
        metrics: [
          { label: 'Ad Format', value: '9:16 Native', note: 'Full-screen vertical with native audio' },
          { label: 'Creative Lifespan', value: '7 – 14 Days', note: 'Requires weekly hook refreshes' },
          { label: 'Optimization', value: 'MAI -> AEO -> VBO', note: 'Progress from Installs to Value Bidding' },
        ],
        sections: [
          {
            heading: '1. Why Spark Ads Outperform Standard Dark Posts',
            body: 'Spark Ads boost real organic TikTok posts with creator handle, comments, and shares intact, typically lifting CTR by 25%–40% and lowering CPI.',
            bullets: [
              'Disable Pangle placement during initial TikTok-only creative tests to avoid skewed CTR/low retention traffic.',
              'Set initial Ad Group daily budget >= 20x target CPA (or >= $50/day minimum) to exit TikTok learning phase quickly.',
              'Launch 3–5 distinct hooks per Ad Group and rotate fresh hook variations every 5–7 days.',
            ],
          },
        ],
        checklist: [
          'Enable Smart Performance Campaign (SPC) once you have 3+ proven winning vertical videos.',
          'Practice configuring a TikTok campaign in the 1:1 TikTok Ads Manager simulator tab above.',
        ],
        pitfall: 'Running horizontal 16:9 YouTube creatives on TikTok — users immediately recognize it as an ad and swipe past in < 1 second.',
      },
    },
    '3.4': {
      title: 'Apple Search Ads (ASA): Exact Match, Brand Defense & Discovery Campaigns',
      time: '20 mins',
      skillGroup: 'Apple Search Ads (iOS)',
      toolName: 'ASA Architecture',
      spec: {
        intro: 'Apple Search Ads captures the highest-intent users in the iOS ecosystem right at the moment they search the App Store. Its 4-campaign keyword structure keeps CPA low and prevents wasted spend on irrelevant terms.',
        metrics: [
          { label: 'Avg Tap-Through', value: '6% – 12%', note: 'High search intent on App Store' },
          { label: 'Avg Store CVR', value: '45% – 65%', note: '2x–3x higher than social feeds' },
          { label: 'Structure', value: '4 Campaigns', note: 'Brand, Generic, Competitor, Discovery' },
        ],
        sections: [
          {
            heading: '1. The Standard 4-Campaign ASA Architecture',
            body: 'Separate keyword intent strictly so bids reflect true conversion value:',
            bullets: [
              '1. Brand (Exact Match): Protect your own app name so competitors cannot steal your organic searches.',
              '2. Generic / Category (Exact Match): Core feature terms (e.g., "pdf scanner", "iptv player", "short drama").',
              '3. Competitor (Exact Match): Direct rival app names — monitor CPT and ROAS closely.',
              '4. Discovery (Broad Match + Search Match): Harvests new winning keywords; ALWAYS add all Exact Match keywords from Campaigns 1–3 as Negative Keywords here!',
            ],
          },
        ],
        checklist: [
          'Pair Custom Product Pages (CPPs) with specific ASA ad groups so screenshots match the exact keyword searched.',
          'Check AdServices / MMP attribution weekly because ASA installs are not subject to SKAN delays.',
        ],
        pitfall: 'Forgetting to add Exact Match terms as Negative Keywords inside your Discovery campaign — you end up bidding against yourself.',
      },
    },
    '4.1': {
      title: 'Reading Cohort Retention (D1/D7/D30) & LTV Payback Curves',
      time: '20 mins',
      skillGroup: 'Cohort Analytics',
      toolName: 'MMP Cohort View',
      spec: {
        intro: 'Daily revenue charts hide losses when you are scaling spend. Cohort analysis groups users by their install date (e.g. Nov 1 cohort) so you see the exact truth of Retention and ROAS maturity.',
        metrics: [
          { label: 'Healthy D1 Ret', value: '30% – 45%', note: 'Below 20% signals product/traffic issue' },
          { label: 'Healthy D7 Ret', value: '10% – 18%', note: 'Predicts sustainable D30 LTV' },
          { label: 'Breakeven Rule', value: 'ROAS >= 100%', note: 'Within studio cashflow window' },
        ],
        sections: [
          {
            heading: '1. How to Spot Hidden Churn Early',
            body: 'Always slice cohorts by Country, Ad Network, Campaign, and Creative ID:',
            bullets: [
              'If D0 -> D1 drop is > 75%, audit onboarding friction, crash rates, or misleading clickbait ads.',
              'If D1 is strong (38%) but D7 collapses (< 5%), content depth or push notification re-engagement is lacking.',
              'Compare Paid Cohort Retention against Organic Cohort Retention — paid users should reach at least 75%–85% of organic retention.',
            ],
          },
        ],
        checklist: [
          'Never evaluate D7 ROAS on installs from 2 days ago — filter only fully matured cohorts (at least 7 full days old).',
        ],
        pitfall: 'Mistaking high blended daily cashflow during a spend freeze for healthy campaign ROAS.',
      },
    },
    '4.2': {
      title: 'Ad Mediation Optimization: In-App Bidding vs Waterfall & Show Rate',
      time: '20 mins',
      skillGroup: 'Ad Monetization',
      toolName: 'AdMob / MAX Mediation',
      spec: {
        intro: 'Even a 15% lift in Ad ARPDAU unlocks 15% higher CPI bids across every UA channel, letting you outbid competitors and double scale.',
        metrics: [
          { label: 'Match Rate', value: '>= 85% – 95%', note: 'Matched requests / Ad requests' },
          { label: 'Show Rate', value: '>= 70% – 85%', note: 'Impressions / Matched requests' },
          { label: 'Bidding Share', value: '70%+ Bidders', note: 'Real-time auction beats static floors' },
        ],
        sections: [
          {
            heading: '1. Why In-App Bidding Beats Legacy Waterfalls',
            body: 'In a traditional waterfall, ad networks are queried one-by-one sequentially, causing latency and missed impressions. In-App Bidding (AdMob, AppLovin MAX, Meta Audience Network, Mintegral, Liftoff/Vungle, Pangle) holds a simultaneous real-time auction for every impression.',
            bullets: [
              'Monitor Show Rate carefully — if Show Rate drops below 50%, you are pre-loading ads too aggressively and hurting eCPM.',
              'Balance Interstitial capping (e.g., 1 per 45–60s) with high-eCPM Rewarded Video placements to protect D1/D7 retention.',
            ],
          },
        ],
        checklist: [
          'Always verify `app-ads.txt` is live and crawled cleanly on your developer domain (`aisoftwarestudio.co/app-ads.txt`).',
          'Enable Impression-Level Ad Revenue (ILRD) callbacks so MMP & Firebase receive exact per-impression revenue.',
        ],
        pitfall: 'Stuffing aggressive interstitials on first launch — short-term D0 eCPM spikes while D1 retention crashes by 40%, destroying D30 LTV.',
      },
    },
    '4.3': {
      title: 'Safe Budget Scaling SOP (00:00 Window) & Automated Risk Rules',
      time: '20 mins',
      skillGroup: 'Scaling & Risk Control',
      toolName: 'Scaling Playbook',
      spec: {
        intro: 'Scaling a winning campaign from $100/day to $2,000/day without crashing ROAS requires gradual vertical increments combined with horizontal expansion across new GEOs, creatives, and networks.',
        metrics: [
          { label: 'Vertical Step', value: '+20% / 48–72h', note: 'Avoids resetting ML learning phase' },
          { label: 'Edit Timing', value: '00:00 Account TZ', note: 'Prevents intraday morning spend spikes' },
          { label: 'Stop-Loss Rule', value: 'ROAS < -25%', note: 'Auto-alert or cap runaway spend' },
        ],
        sections: [
          {
            heading: '1. Vertical vs Horizontal Scaling',
            body: 'Combine both dimensions once a campaign maintains >110% of target ROAS for 5 consecutive days:',
            bullets: [
              'Vertical Scaling: Increase daily budget by 15%–20% every 48–72 hours at midnight account timezone.',
              'Horizontal Scaling: Duplicate winning creative concepts into new GEOs (CA, UK, AU, DE, JP), new optimization goals (tCPI -> tROAS), and additional ad networks (TikTok, AppLovin, Mintegral).',
            ],
          },
        ],
        checklist: [
          'Set automated Spend/CPI guardrails in Google Ads & Meta Ads Manager to notify you if daily CPI spikes > 40%.',
        ],
        pitfall: 'Doubling daily budget from $200 to $500 overnight — the algorithm aggressively buys expensive low-intent inventory to exhaust the new budget.',
      },
    },
    '5.1': {
      title: 'App Store Optimization (ASO) & Google Play Store Listing A/B Testing',
      time: '25 mins',
      skillGroup: 'ASO & Store CVR',
      toolName: 'ASO Keyword Sniper',
      spec: {
        intro: 'ASO is your free multiplier for every paid campaign. Lifting Play Store Conversion Rate (CVR) from 25% to 35% cuts your paid CPI by nearly 29% overnight without spending an extra dollar on creatives.',
        metrics: [
          { label: 'Title Limit', value: '30 Characters', note: 'Highest keyword ranking weight' },
          { label: 'Short Desc', value: '80 Characters', note: 'High weight + visible above fold' },
          { label: 'A/B Test Min', value: '7–14 Days', note: '90%+ statistical confidence' },
        ],
        sections: [
          {
            heading: '1. High-Impact ASO Metadata Hierarchy',
            body: 'Optimize keywords in order of algorithm ranking weight on Google Play & Apple App Store:',
            bullets: [
              '1. App Title (30 chars): Brand Name + highest-volume exact core keyword.',
              '2. Short Description (80 chars on Android) / Subtitle (30 chars on iOS): Secondary keywords + value hook.',
              '3. Long Description (Android): Natural 2%–3% keyword density across structured sections.',
              '4. Visual Assets (Icon + First 3 Screenshots): Drive 80% of Store CVR — always A/B test one element at a time using Google Play Store Listing Experiments.',
            ],
          },
        ],
        checklist: [
          'Use the built-in ASO Keyword Sniper tab above to inspect real Google Play SERP title gaps and competitor density.',
          'Localize Title, Screenshots, and Captions for top non-English markets (ES, PT-BR, JP, KR, DE, VI).',
        ],
        pitfall: 'Ending a Store Listing A/B test after 2 days when only 150 visitors saw each variant — wait for 90%+ statistical confidence across a full weekday + weekend cycle.',
      },
    },
    '5.2': {
      title: 'K-Factor & Paid-to-Organic Uplift Flywheel',
      time: '15 mins',
      skillGroup: 'Organic Growth',
      toolName: 'Organic Multiplier',
      spec: {
        intro: 'Paid UA does not live in isolation. High-velocity paid installs push your app up Category & Keyword charts, generating free organic installs that lower your Blended eCPI.',
        metrics: [
          { label: 'K-Factor', value: 'Organic / Paid', note: '0.30 means 30 free installs per 100 paid' },
          { label: 'Blended eCPI', value: 'Spend / Total Inst.', note: 'True cost including organic lift' },
          { label: 'ASO Synergy', value: 'Velocity + Rating', note: '4.5+ stars maximizes organic rank lift' },
        ],
        sections: [
          {
            heading: '1. Measuring True Blended Economics',
            body: 'A campaign with 90% Paid ROAS can be highly profitable for the studio if it drives a 0.35 organic uplift ratio:',
            formula: 'Blended eCPI = Total Paid Spend / (Paid Installs + Incremental Organic Installs)\nOrganic Uplift Multiplier = 1 + (Incremental Organic / Paid Installs)',
          },
        ],
        checklist: [
          'Prompt happy users for an In-App Review right after a "wow" moment (never on first open) to keep rating >= 4.4 stars.',
        ],
        pitfall: 'Assuming ALL organic installs are caused by paid UA — always establish your pre-campaign baseline organic run rate first.',
      },
    },
    '5.3': {
      title: 'Building an Executive Media Plan & Studio P&L Forecast',
      time: '25 mins',
      skillGroup: 'Media Planning & P&L',
      toolName: 'Executive P&L Sheet',
      spec: {
        intro: 'Senior-ready UA managers translate ad metrics into CFO language: Cashflow Outlay, Payback Period, Net Contribution Margin, and Monthly Scaling Forecasts.',
        metrics: [
          { label: 'Net IAP', value: 'Gross × 0.85', note: 'After 15% Small Business Store Fee' },
          { label: 'Contribution', value: 'Net Rev - Spend', note: 'Gross marketing profit before opex' },
          { label: 'Cashflow Lag', value: 'Net 30 – 60', note: 'AdMob/Store payout delay vs Card bill' },
        ],
        sections: [
          {
            heading: '1. Core Studio P&L Equation',
            body: 'Always account for store commissions, server/API costs, and payout cycles before committing to a $50k/month scale plan:',
            formula: 'Net Revenue = AdMob/MAX Revenue + (Gross IAP × 0.85)\nMarketing Contribution = Net Revenue - Total UA Ad Spend\nStudio Net Profit = Marketing Contribution - (Team + Server + MMP + Creative Costs)',
          },
        ],
        checklist: [
          'Model 3 scenarios (Conservative, Base, Aggressive) in every monthly UA budget proposal.',
          'Align scaling velocity with available working capital (Ad spend is charged weekly, while AdMob/Play payouts arrive 21–45 days later).',
        ],
        pitfall: 'Scaling spend 5x in one month on a 60-day payback app without checking whether the studio has enough cash reserves to bridge the 45-day payout lag.',
      },
    },
    '6.1': {
      title: 'iOS SKAdNetwork (SKAN 4.0): Crowd Anonymity, LockWindow & Conversion Values',
      time: '25 mins',
      skillGroup: 'iOS Privacy & SKAN 4.0',
      toolName: 'SKAN 4.0 Blueprint',
      spec: {
        intro: 'On iOS, Apple ATT limits IDFA visibility to ~25%–35% of users. SKAN 4.0 is Apple’s deterministic, privacy-preserving attribution framework featuring 3 postback windows, Coarse vs Fine Conversion Values, and Crowd Anonymity tiers.',
        metrics: [
          { label: 'Postback 1', value: '0 – 2 Days', note: 'Fine (0–63) or Coarse (Low/Med/High)' },
          { label: 'Postback 2', value: '3 – 7 Days', note: 'Coarse value only (3-tier signal)' },
          { label: 'Postback 3', value: '8 – 35 Days', note: 'Long-term retention / subscription signal' },
        ],
        sections: [
          {
            heading: '1. Understanding Crowd Anonymity Tiers (Why Values Return Null)',
            body: 'Apple suppresses Fine Conversion Values (0–63) if a campaign generates too few daily installs per Campaign ID:',
            bullets: [
              'Tier 0 (Low volume): Null Conversion Value + 2-digit Source Identifier -> Ad network ML becomes blind.',
              'Tier 1 (Medium-low): Coarse Value (Low/Med/High) + 2-digit Source ID.',
              'Tier 2 & Tier 3 (High volume — >= 60–88+ installs/day per Campaign ID): Unlocks full Fine Conversion Value (0–63) + 3-to-4-digit Source ID.',
            ],
          },
          {
            heading: '2. Fixing Null SKAN Values Immediately',
            body: 'Consolidate fragmented iOS campaigns into fewer, higher-budget campaigns so every active campaign crosses Apple’s privacy threshold daily, and configure Coarse values as a safety fallback.',
          },
        ],
        checklist: [
          'Always map Fine values (0–63) to D0–D2 revenue buckets AND configure Coarse (Low/Med/High) fallback rules.',
          'Use `lockWindow` selectively when high-value events occur early (e.g. trial start within 24h) to speed up Postback 1 delivery.',
        ],
        pitfall: 'Running 8 tiny $20/day iOS campaigns in parallel — every campaign stays in Tier 0 and returns 90%+ Null conversion values.',
      },
    },
    '6.2': {
      title: 'Creative Testing Lab: Modular Iteration & Beating Ad Fatigue',
      time: '25 mins',
      skillGroup: 'Creative Lab Operations',
      toolName: 'Creative Matrix',
      spec: {
        intro: 'Sustained studio scale requires a repeatable Creative Factory. Instead of praying for 1 viral hit per quarter, Modular Iteration turns 1 winning core body into 12+ fresh high-IPM ads every week.',
        metrics: [
          { label: 'Modular Ratio', value: '3H × 2B × 2C', note: '12 variants from minimal shoots' },
          { label: 'Win Rate Norm', value: '10% – 20%', note: '1–2 scale winners per 10 tests' },
          { label: 'Fatigue Trigger', value: 'Freq > 3.5', note: 'Swap hooks once CTR drops 25%' },
        ],
        sections: [
          {
            heading: '1. The 4-Stage Creative Sprint Workflow',
            body: 'Run weekly creative sprints so your scaling campaigns never run dry:',
            bullets: [
              'Monday (Analyze): Pull last week’s Thumbstop, Hold, IPM, and D7 ROAS; tag Winners vs Losers.',
              'Tuesday (Brief): Write 3–5 new Hook variations on top of your best converting Body + 2 net-new Concepts.',
              'Wednesday–Thursday (Produce): Deliver 9:16, 1:1, and 16:9 exports with clean naming conventions.',
              'Friday (Launch Sandbox): Deploy fair-spend tests; graduate winners into main Scale campaigns on Monday.',
            ],
          },
        ],
        checklist: [
          'Track Win Rate (% of tested concepts that beat control IPM/ROAS) as a primary Creative Team KPI.',
        ],
        pitfall: 'Testing 10 variables inside one video at once so you never learn whether the Hook, the Music, or the CTA drove the lift.',
      },
    },
    '6.3': {
      title: 'SDK Ad Networks (AppLovin, Mintegral, Unity) & Full Studio P&L',
      time: '25 mins',
      skillGroup: 'SDK Networks & Studio P&L',
      toolName: 'SDK Optimization & P&L',
      spec: {
        intro: 'Once Google and Meta approach diminishing returns, SDK Ad Networks (AppLovin, Mintegral, Unity Ads, Liftoff/Vungle, ironSource) unlock massive incremental scale via full-screen Rewarded Video and Playable Ads inside other mobile apps.',
        metrics: [
          { label: 'Top Formats', value: 'Video + Playable', note: 'Interactive end-cards lift IPM 25%+' },
          { label: 'Weekly Audit', value: 'Sub-Publisher', note: 'Blacklist low-retention Source App IDs' },
          { label: 'Blended Goal', value: 'ROAS >= 120%', note: 'Covers UA + Opex + Net Studio Profit' },
        ],
        sections: [
          {
            heading: '1. Sub-Publisher Optimization on SDK Networks',
            body: 'Unlike Meta or TikTok, SDK networks buy inventory across tens of thousands of third-party apps. Every week, pull a Sub-Publisher (`source_app_id`) breakdown in Adjust/AppsFlyer:',
            bullets: [
              'Whitelist / Bid Up: Top 10% source apps delivering strong D1/D7 retention and >100% ROAS.',
              'Blacklist / Suppress: Source apps showing abnormal CTR (>15%), 0% D1 retention, or suspicious <2s click-to-install times (click injection fraud).',
            ],
          },
          {
            heading: '2. Complete Weekly Studio P&L Formula',
            body: 'Review full-studio profitability every Monday morning:',
            formula: 'Weekly Net Revenue = AdMob/MAX Net + (Gross IAP × 0.85)\nBlended ROAS = (Weekly Net Revenue / Total Ad Spend) × 100%\nNet Studio Profit = Weekly Net Revenue - Total Ad Spend - Fixed Opex',
          },
        ],
        checklist: [
          'Always attach an interactive HTML5 Playable or crisp End-Card after every 15s–30s SDK Rewarded Video.',
          'Automate weekly Sub-Publisher fraud checks via your MMP Fraud Prevention suite.',
        ],
        pitfall: 'Running broad SDK campaigns on "set and forget" without auditing Sub-Publisher quality — 20% of bad placements often burn 50% of your budget.',
      },
    },
    'M0.EXAM': { title: 'Module 0 Milestone Exam: Funnel Audit & Metrics Diagnosis', time: '15 mins' },
    'M1.EXAM': { title: 'Module 1 Milestone Exam: MMP Attribution & Tracking Audit', time: '15 mins' },
    'M2.EXAM': { title: 'Module 2 Milestone Exam: Winning Creative & Hook Analysis', time: '15 mins' },
    'M3.EXAM': { title: 'Module 3 Milestone Exam: Multi-Channel Campaign Setup', time: '20 mins' },
    'M4.EXAM': { title: 'Module 4 Milestone Exam: Cohort Optimization & Scaling', time: '20 mins' },
    'M5.EXAM': { title: 'Module 5 Milestone Exam: ASO & Executive Media Planning', time: '20 mins' },
    'M6.EXAM': { title: 'Module 6 Milestone Exam: SKAN 4.0, Creative Lab & Studio P&L', time: '20 mins' },
  };

  const EN_QUIZZES = {
    '0.1': [
      {
        type: 'theory',
        typeLabel: 'Core Economics',
        question: 'What is the fundamental condition for scaling a Mobile App User Acquisition campaign profitably?',
        options: [
          { id: 'a', text: 'Net Cohort LTV (after store fees) must exceed CAC / CPI within the studio payback window', isCorrect: true, feedback: 'Correct! Profitable scale requires Net LTV > CAC inside your target payback window.' },
          { id: 'b', text: 'Always achieve the lowest possible CPI under $0.10 regardless of country', isCorrect: false, feedback: 'Incorrect. Cheap Tier-3 installs with near-zero LTV still lose money.' },
          { id: 'c', text: 'Maximize total ad impressions without tracking retention', isCorrect: false, feedback: 'Incorrect.' },
          { id: 'd', text: 'Avoid paid ads completely and rely only on luck', isCorrect: false, feedback: 'Incorrect.' },
        ],
      },
    ],
    '0.2': [
      {
        type: 'math',
        typeLabel: 'UA Math',
        question: 'An ad achieves CPM = $12.00, CTR = 2.0%, and Store CVR = 40.0%. What are the IPM and CPI?',
        options: [
          { id: 'a', text: 'IPM = 8.0 and CPI = $1.50', isCorrect: true, feedback: 'Exact! IPM = 0.02 × 0.40 × 1000 = 8.0; CPI = $12.00 / 8.0 = $1.50.' },
          { id: 'b', text: 'IPM = 80.0 and CPI = $0.15', isCorrect: false, feedback: 'Check decimals: 2% × 40% = 0.008, times 1000 = 8.0.' },
          { id: 'c', text: 'IPM = 4.0 and CPI = $3.00', isCorrect: false, feedback: 'Incorrect.' },
          { id: 'd', text: 'IPM = 12.0 and CPI = $1.00', isCorrect: false, feedback: 'Incorrect.' },
        ],
      },
    ],
    '0.3': [
      {
        type: 'scenario',
        typeLabel: 'Diagnosis',
        question: 'Your Meta campaign has strong CTR (3.2%) but Store CVR is only 11%, pushing CPI 2x above target. Where is the bottleneck?',
        options: [
          { id: 'a', text: 'Store Listing mismatch, misleading creative hook, or weak ratings/screenshots on the Store page', isCorrect: true, feedback: 'Spot on! Users are clicking the ad (high CTR) but bouncing when they see the Store listing.' },
          { id: 'b', text: 'The 3-second opening hook is too boring', isCorrect: false, feedback: 'A 3.2% CTR means the hook is already attracting clicks.' },
          { id: 'c', text: 'AdMob mediation floor is too high', isCorrect: false, feedback: 'Ad monetization happens after install, not before.' },
          { id: 'd', text: 'Daily budget is too high', isCorrect: false, feedback: 'Incorrect.' },
        ],
      },
    ],
    '1.1': [
      {
        type: 'theory',
        typeLabel: 'MMP Attribution',
        question: 'Why do mobile studios use an MMP (Adjust / AppsFlyer) instead of summing installs directly from Google, Meta, and TikTok dashboards?',
        options: [
          { id: 'a', text: 'To enforce Last-Touch deduplication as a single source of truth and prevent double-counting installs across networks', isCorrect: true, feedback: 'Correct! Without an MMP, multiple self-reporting networks claim the same user install.' },
          { id: 'b', text: 'Because Google Ads cannot run without AppsFlyer', isCorrect: false, feedback: 'Google can use Firebase, but multi-network deduplication requires an MMP.' },
          { id: 'c', text: 'To make ad creative videos automatically', isCorrect: false, feedback: 'Incorrect.' },
          { id: 'd', text: 'To waive Google Play 15% billing fees', isCorrect: false, feedback: 'Incorrect.' },
        ],
      },
    ],
    '3.1': [
      {
        type: 'theory',
        typeLabel: 'Google AC Rules',
        question: 'What is Google’s recommended minimum Daily Budget ratio for a Google App Campaign optimizing for Installs (tCPI)?',
        options: [
          { id: 'a', text: 'At least 50× your Target CPI (tCPI) per day', isCorrect: true, feedback: 'Correct! >= 50x tCPI gives Google ML enough daily installs to exit learning.' },
          { id: 'b', text: 'Exactly 2× your Target CPI per day', isCorrect: false, feedback: 'Too low — the campaign will stall with 0 or erratic impressions.' },
          { id: 'c', text: '$5 per day for US campaigns', isCorrect: false, feedback: 'Incorrect.' },
          { id: 'd', text: 'Always $10,000 per day minimum', isCorrect: false, feedback: 'Incorrect.' },
        ],
      },
    ],
    '6.1': [
      {
        type: 'theory',
        typeLabel: 'SKAN 4.0',
        question: 'Your iOS SKAN 4.0 campaign returns mostly Null Conversion Values even though the SDK mapping is correct. What is the #1 root cause?',
        options: [
          { id: 'a', text: 'Daily installs per Campaign ID are too low to pass Apple Crowd Anonymity Tier 1/2 privacy thresholds', isCorrect: true, feedback: 'Correct! Consolidate budget into fewer iOS campaigns to cross Apple’s daily privacy threshold.' },
          { id: 'b', text: 'You forgot to upload 16:9 videos', isCorrect: false, feedback: 'Incorrect.' },
          { id: 'c', text: 'Android GAID is disabled', isCorrect: false, feedback: 'GAID is Android-only, not iOS SKAN.' },
          { id: 'd', text: 'You set app-ads.txt incorrectly', isCorrect: false, feedback: 'Incorrect.' },
        ],
      },
    ],
    '6.2': [
      {
        type: 'math',
        typeLabel: 'Creative KPIs',
        question: 'A video ad delivers 200,000 impressions, 76,000 3-second views, and 1,800 installs. What are its Thumbstop Rate and IPM?',
        options: [
          { id: 'a', text: 'Thumbstop Rate = 38.0% and IPM = 9.0', isCorrect: true, feedback: 'Correct! 76,000 / 200,000 = 38.0%; (1,800 / 200,000) × 1,000 = 9.0 IPM.' },
          { id: 'b', text: 'Thumbstop Rate = 3.8% and IPM = 90.0', isCorrect: false, feedback: 'Recheck decimals.' },
          { id: 'c', text: 'Thumbstop Rate = 38.0% and IPM = 0.9', isCorrect: false, feedback: 'Incorrect.' },
          { id: 'd', text: 'Thumbstop Rate = 18.0% and IPM = 4.5', isCorrect: false, feedback: 'Incorrect.' },
        ],
      },
    ],
    '6.3': [
      {
        type: 'math',
        typeLabel: 'Studio P&L',
        question: 'This week your app generated $4,500 AdMob revenue + $2,000 Gross IAP (15% store fee) on $4,000 total UA Ad Spend. What are Net Revenue and Blended ROAS?',
        options: [
          { id: 'a', text: 'Net Revenue = $6,200; Blended ROAS = 155.0%', isCorrect: true, feedback: 'Exact! Net IAP = $2,000 × 0.85 = $1,700 -> Net Rev = $6,200 -> ROAS = $6,200 / $4,000 = 155%.' },
          { id: 'b', text: 'Net Revenue = $6,500; Blended ROAS = 162.5%', isCorrect: false, feedback: 'Remember to deduct the 15% store fee ($300) on Gross IAP.' },
          { id: 'c', text: 'Net Revenue = $4,500; Blended ROAS = 112.5%', isCorrect: false, feedback: 'Incorrect.' },
          { id: 'd', text: 'Net Revenue = $3,500; Blended ROAS = 87.5%', isCorrect: false, feedback: 'Incorrect.' },
        ],
      },
    ],
  };

  // Snapshots of original Vietnamese data so toggling EN <-> VI is 100% lossless
  var viBackup = null;
  var currentLang = 'en';

  function detectInitialLang() {
    try {
      var path = window.location.pathname.toLowerCase();
      if (path === '/ua-marketing-course/vi' || path.startsWith('/ua-marketing-course/vi/')) return 'vi';
      if (path === '/ua-marketing-course/en' || path.startsWith('/ua-marketing-course/en/')) return 'en';
      var params = new URLSearchParams(window.location.search);
      var qLang = params.get('lang');
      if (qLang === 'en' || qLang === 'vi') return qLang;
      var cookieMatch = document.cookie.match(/(?:^|;\s*)ua_locale=(en|vi)/);
      if (cookieMatch) return cookieMatch[1];
      var navLang = (navigator.language || 'en').toLowerCase();
      return navLang.startsWith('vi') ? 'vi' : 'en';
    } catch (e) {
      return 'en';
    }
  }

  var EN_MILESTONE_EXAMS = {
    'M0.EXAM': {
      title: 'Module 0 Exam: Funnel Audit & Metrics Diagnosis',
      levelBadge: 'Level: Trainee / Intern UA',
      certificateName: 'Certified UA Foundations Specialist',
      scenario: 'You just joined AI Software Studio as a UA Analyst. Review the 7-day multi-channel performance table below across 4 live campaigns (Google AC, Meta AAA, TikTok, and SDK) and answer the diagnostic questions to decide which campaigns to scale, fix, or pause.',
      questions: [
        {
          type: 'math',
          typeLabel: 'Unit Economics',
          question: 'A campaign spends $1,200, delivers 120,000 impressions, 2,400 clicks, and 800 installs. What are its IPM and CPI?',
          options: [
            { id: 'a', text: 'IPM = 6.67 and CPI = $1.50', isCorrect: true, feedback: 'Exact! IPM = (800 / 120,000) × 1,000 = 6.67; CPI = $1,200 / 800 = $1.50.' },
            { id: 'b', text: 'IPM = 20.0 and CPI = $0.50', isCorrect: false, feedback: 'Check formula: IPM uses Installs / Impressions × 1,000.' },
            { id: 'c', text: 'IPM = 66.7 and CPI = $15.00', isCorrect: false, feedback: 'Incorrect decimal placement.' },
            { id: 'd', text: 'IPM = 3.33 and CPI = $3.00', isCorrect: false, feedback: 'Incorrect.' },
          ],
        },
        {
          type: 'scenario',
          typeLabel: 'Funnel Diagnosis',
          question: 'Campaign B has a strong 3.4% CTR, but Play Store CVR is only 12% and D1 Retention is 14%. What is the root cause?',
          options: [
            { id: 'a', text: 'Misleading / clickbait ad creative that fails Store expectations and attracts low-intent users', isCorrect: true, feedback: 'Spot on! High CTR + collapsing Store CVR & D1 Retention is the classic signature of misleading creatives.' },
            { id: 'b', text: 'Auction CPM is too low', isCorrect: false, feedback: 'Incorrect.' },
            { id: 'c', text: 'The 3-second opening hook is too weak', isCorrect: false, feedback: '3.4% CTR proves the hook already attracts clicks.' },
            { id: 'd', text: 'Google Play billing fees are too high', isCorrect: false, feedback: 'Incorrect.' },
          ],
        },
      ],
    },
    'M1.EXAM': {
      title: 'Module 1 Exam: MMP Attribution & Tracking Audit',
      levelBadge: 'Level: Hands-On Fresher UA',
      certificateName: 'Certified Mobile Attribution & MMP Specialist',
      scenario: 'Your studio runs Android & iOS campaigns simultaneously on Google Ads, Meta, and TikTok. Total installs reported by the three ad networks sum to 14,200, while Adjust reports 11,400 paid installs. Diagnose the discrepancy and validate S2S event postbacks.',
      questions: [
        {
          type: 'theory',
          typeLabel: 'Deduplication',
          question: 'Why does the sum of installs across Google, Meta, and TikTok dashboards (14,200) exceed Adjust’s deduplicated total (11,400)?',
          options: [
            { id: 'a', text: 'Self-reporting ad networks claim overlapping multi-touch users, while the MMP applies Last-Touch deduplication', isCorrect: true, feedback: 'Correct! Every ad network claims credit if it touched the user, whereas the MMP awards each install only once.' },
            { id: 'b', text: 'Adjust deletes 20% of installs randomly', isCorrect: false, feedback: 'Incorrect.' },
            { id: 'c', text: 'Google Play blocks Adjust SDK on Android', isCorrect: false, feedback: 'Incorrect.' },
            { id: 'd', text: 'Because CPM changed overnight', isCorrect: false, feedback: 'Incorrect.' },
          ],
        },
        {
          type: 'theory',
          typeLabel: 'Revenue Postbacks',
          question: 'What is the biggest risk of sending unverified client-side `in_app_purchase` events to ad networks for tROAS bidding?',
          options: [
            { id: 'a', text: 'Cracked APKs or emulator fraudsters can fire fake $999 purchases and poison the tROAS algorithm', isCorrect: true, feedback: 'Exactly! Always validate Google Play / App Store receipts server-side before firing purchase postbacks.' },
            { id: 'b', text: 'It slows down video playback', isCorrect: false, feedback: 'Incorrect.' },
            { id: 'c', text: 'It removes app icons from Google Play', isCorrect: false, feedback: 'Incorrect.' },
            { id: 'd', text: 'It resets app-ads.txt', isCorrect: false, feedback: 'Incorrect.' },
          ],
        },
      ],
    },
    'M2.EXAM': {
      title: 'Module 2 Exam: Creative Spy, Video Hooks & Brief Spec',
      levelBadge: 'Level: Hands-On Fresher UA',
      certificateName: 'Certified Performance Creative Strategist',
      scenario: 'Your top scaling video on Meta & TikTok has dropped from 39% Thumbstop Rate to 19% after 3 weeks, causing CPI to double. Design a high-velocity modular creative recovery brief.',
      questions: [
        {
          type: 'scenario',
          typeLabel: 'Creative Recovery',
          question: 'What is the fastest, highest-ROI way to revive a winning ad whose Thumbstop Rate just dropped from 39% to 19%?',
          options: [
            { id: 'a', text: 'Keep the proven 9-second core demo body and test 3–5 fresh 3-second visual hooks + captions', isCorrect: true, feedback: 'Correct! Modular hook swaps restore novelty at 20% of the production cost of a full reshoot.' },
            { id: 'b', text: 'Add a 3-second animated studio logo at the start of the video', isCorrect: false, feedback: 'Logo intros destroy 3-second Thumbstop Rate.' },
            { id: 'c', text: 'Delete the campaign and lower the budget to $5/day', isCorrect: false, feedback: 'Incorrect.' },
            { id: 'd', text: 'Switch the video from 9:16 vertical to 16:9 horizontal on TikTok', isCorrect: false, feedback: 'Incorrect.' },
          ],
        },
      ],
    },
    'M3.EXAM': {
      title: 'Module 3 Exam: Multi-Channel Campaign Architecture',
      levelBadge: 'Level: Junior UA Specialist',
      certificateName: 'Certified Multi-Channel UA Operator',
      scenario: 'You have $1,500/day to scale a global hybrid mobile app across Google App Campaigns, Meta AAA, TikTok Spark Ads, and Apple Search Ads. Validate each platform’s mandatory launch rules.',
      questions: [
        {
          type: 'theory',
          typeLabel: 'ASA Architecture',
          question: 'When running Apple Search Ads with 4 campaigns (Brand, Generic, Competitor, Discovery), what is mandatory inside the Discovery campaign?',
          options: [
            { id: 'a', text: 'Add all Exact Match keywords from Brand, Generic, and Competitor campaigns as Negative Keywords', isCorrect: true, feedback: 'Spot on! This prevents your Discovery campaign from cannibalizing and inflating your Exact Match bids.' },
            { id: 'b', text: 'Turn off Search Match permanently', isCorrect: false, feedback: 'Incorrect.' },
            { id: 'c', text: 'Bid $0.05 on every keyword', isCorrect: false, feedback: 'Incorrect.' },
            { id: 'd', text: 'Merge all countries into one global campaign', isCorrect: false, feedback: 'Incorrect.' },
          ],
        },
      ],
    },
    'M4.EXAM': {
      title: 'Module 4 Exam: Cohort ROAS, Mediation & Budget Scaling',
      levelBadge: 'Level: Junior UA Specialist',
      certificateName: 'Certified UA Optimization & Mediation Analyst',
      scenario: 'Your US Android campaign achieved 68% D7 ROAS (target 55%) for 5 consecutive days at $300/day, while AdMob Show Rate recently dipped to 42%. Decide your exact scaling and mediation actions.',
      questions: [
        {
          type: 'scenario',
          typeLabel: 'Safe Scaling',
          question: 'How should you scale this winning $300/day campaign without breaking its learning phase?',
          options: [
            { id: 'a', text: 'Increase daily budget by +15% to +20% (to ~$350–$360/day) at 00:00 account timezone and hold for 48–72 hours', isCorrect: true, feedback: 'Correct! Controlled 15%–20% steps at midnight preserve ML stability and ROAS.' },
            { id: 'b', text: 'Jump immediately from $300/day to $1,500/day mid-afternoon', isCorrect: false, feedback: 'A 5x jump mid-day forces the algorithm into expensive low-intent auctions.' },
            { id: 'c', text: 'Pause all winning assets to reset the algorithm', isCorrect: false, feedback: 'Incorrect.' },
            { id: 'd', text: 'Change the target bid 4 times in one day', isCorrect: false, feedback: 'Incorrect.' },
          ],
        },
      ],
    },
    'M5.EXAM': {
      title: 'Module 5 Exam: ASO Store Experiments & Executive P&L',
      levelBadge: 'Level: Senior-Ready Junior UA',
      certificateName: 'Certified ASO & Mobile Media Planner',
      scenario: 'Your Play Store Listing Experiment shows Variant B lifting CVR from 26% to 34% after 12 days at 95% confidence, and leadership requests a $30,000 monthly P&L forecast.',
      questions: [
        {
          type: 'math',
          typeLabel: 'ASO Impact on CPI',
          question: 'If Play Store CVR increases from 25% to 35% while CPM and CTR remain constant, how does your Paid CPI change?',
          options: [
            { id: 'a', text: 'Paid CPI drops by ~28.6% because IPM increases by 40%', isCorrect: true, feedback: 'Exact! CPI = CPM / IPM; when CVR rises by 35/25 = 1.4x, CPI becomes 1 / 1.4 = 0.714x (-28.6%).' },
            { id: 'b', text: 'Paid CPI increases by 10%', isCorrect: false, feedback: 'Higher Store CVR lowers CPI.' },
            { id: 'c', text: 'Paid CPI does not change at all', isCorrect: false, feedback: 'Incorrect.' },
            { id: 'd', text: 'Paid CPI drops by 90%', isCorrect: false, feedback: 'Incorrect.' },
          ],
        },
      ],
    },
    'M6.EXAM': {
      title: 'Module 6 Exam: iOS SKAN 4.0, Creative Lab & Studio P&L',
      levelBadge: 'Level: Senior-Ready Junior UA',
      certificateName: 'Certified Senior-Ready UA Growth Manager',
      scenario: 'Final Studio Assessment: Audit an iOS SKAN 4.0 account returning 78% Null values, build a weekly modular creative cadence, and verify full-studio Blended ROAS after Google Play / Apple 15% store fees.',
      questions: [
        {
          type: 'theory',
          typeLabel: 'SKAN 4.0 + P&L',
          question: 'Which pair of actions solves 78% SKAN 4.0 Null values AND protects Studio P&L accuracy?',
          options: [
            { id: 'a', text: 'Consolidate fragmented iOS campaigns to pass Crowd Anonymity thresholds + deduct 15%–30% Store Fees on Gross IAP before computing Blended ROAS', isCorrect: true, feedback: 'Master-level answer! Consolidating volume unlocks Fine/Coarse values, and net-of-fee revenue keeps Studio P&L honest.' },
            { id: 'b', text: 'Split iOS budget into 12 tiny campaigns and calculate ROAS on Gross IAP', isCorrect: false, feedback: 'Both actions hurt performance and distort P&L.' },
            { id: 'c', text: 'Disable Coarse Conversion Values completely', isCorrect: false, feedback: 'Incorrect.' },
            { id: 'd', text: 'Stop tracking Sub-Publishers on SDK networks', isCorrect: false, feedback: 'Incorrect.' },
          ],
        },
      ],
    },
  };

  var EN_WEEKS_SYLLABUS = [
    { title: 'Week 1: UA Foundations & Core Math', objective: 'Master app monetization models, CPI/IPM/ROAS equations, and funnel diagnostics.', deliverableSummary: 'Completed Funnel & Benchmark Sheet' },
    { title: 'Week 2: MMP Attribution & Event Postbacks', objective: 'Configure Adjust/AppsFlyer attribution windows, Firebase linking & ILRD revenue.', deliverableSummary: 'Verified Tracking & S2S Postback Map' },
    { title: 'Week 3: Competitor Spy & Creative Mechanics', objective: 'Analyze 30+ day winning ads on Meta Library & TikTok CC; master 3s Hook + Hold Rate.', deliverableSummary: 'Top-10 Competitor Creative Spy Deck' },
    { title: 'Week 4: Creative Briefs & Google App Campaigns', objective: 'Write 3s–9s–3s briefs and launch tCPI / tCPA / tROAS Google AC campaigns.', deliverableSummary: 'Live Google AC Setup + Asset Groups' },
    { title: 'Week 5: Meta AAA, TikTok Spark Ads & ASA', objective: 'Build Sandbox + Scale Meta AAA, TikTok Spark Ads, and 4-campaign Apple Search Ads.', deliverableSummary: 'Multi-Channel Launch Blueprint' },
    { title: 'Week 6: Cohort Retention, Mediation & Scaling', objective: 'Read D1/D7/D30 cohorts, optimize AdMob/MAX In-App Bidding & 00:00 scaling.', deliverableSummary: 'Cohort & Mediation Optimization Audit' },
    { title: 'Week 7: ASO Keyword Sniper & Executive P&L', objective: 'Find Title Gap keywords, design Store A/B tests, and forecast monthly Studio P&L.', deliverableSummary: 'ASO Metadata Spec & Studio P&L Sheet' },
    { title: 'Week 8: iOS SKAN 4.0, Creative Lab & SDK Scale', objective: 'Eliminate SKAN Null postbacks, run modular sprints & audit SDK Sub-Publishers.', deliverableSummary: 'Senior-Ready UA Certification' },
  ];

  // Fill English quizzes for ALL remaining lessons so zero lessons fall back to Vietnamese quizzes
  Object.assign(EN_QUIZZES, {
    '1.2': [{ type: 'theory', typeLabel: 'Tracking', question: 'Why should you pass real-time ILRD (Impression-Level Ad Revenue) events to Firebase and your MMP?', options: [
      { id: 'a', text: 'So Google AC and Meta/TikTok tROAS models can bid directly on ad-monetization revenue per user', isCorrect: true, feedback: 'Correct! Without ILRD, tROAS algorithms cannot distinguish high-eCPM ad watchers from zero-value installs.' },
      { id: 'b', text: 'To reduce APK download size', isCorrect: false, feedback: 'Incorrect.' },
      { id: 'c', text: 'To bypass Google Play review', isCorrect: false, feedback: 'Incorrect.' },
      { id: 'd', text: 'To change your app icon', isCorrect: false, feedback: 'Incorrect.' },
    ]}],
    '1.3': [{ type: 'math', typeLabel: 'Unit Economics', question: 'If your projected D30 Net LTV is $2.00 and your studio requires a 25% profit margin above breakeven, what is your Maximum Allowable CPI?', options: [
      { id: 'a', text: '$1.50', isCorrect: true, feedback: 'Exact! Max CPI = $2.00 × (1 - 0.25) = $1.50.' },
      { id: 'b', text: '$2.50', isCorrect: false, feedback: 'Bidding above LTV guarantees a loss.' },
      { id: 'c', text: '$0.50', isCorrect: false, feedback: 'Incorrect.' },
      { id: 'd', text: '$2.00', isCorrect: false, feedback: '$2.00 is 0% margin (breakeven), not 25% margin.' },
    ]}],
    '2.1': [{ type: 'theory', typeLabel: 'Ad Spy', question: 'When researching competitor ads in Meta Ad Library, what is the strongest signal that an ad creative is profitably scaling?', options: [
      { id: 'a', text: 'The exact ad concept has been running actively for 30+ days with multiple iterations', isCorrect: true, feedback: 'Correct! Studios quickly pause losing ads; concepts running 30+ days are proven profit winners.' },
      { id: 'b', text: 'The ad launched 2 hours ago', isCorrect: false, feedback: 'Too early to know if it is profitable.' },
      { id: 'c', text: 'The ad uses a 5-second black logo screen', isCorrect: false, feedback: 'Incorrect.' },
      { id: 'd', text: 'The advertiser has only 1 active ad total', isCorrect: false, feedback: 'Incorrect.' },
    ]}],
    '2.2': [{ type: 'scenario', typeLabel: 'Creative Math', question: 'Your video achieves a strong 42% Thumbstop Rate (3s view) but only a 5% Hold Rate (15s view). Which part of the video needs fixing?', options: [
      { id: 'a', text: 'The middle body (seconds 3–12): speed up pacing and show clear app value faster', isCorrect: true, feedback: 'Spot on! 42% Thumbstop proves the hook works; users drop because the middle demo loses momentum.' },
      { id: 'b', text: 'Replace the first 1 second completely', isCorrect: false, feedback: 'Your 3s hook is already strong at 42%.' },
      { id: 'c', text: 'Raise your tCPI bid by 50%', isCorrect: false, feedback: 'Incorrect.' },
      { id: 'd', text: 'Turn off captions', isCorrect: false, feedback: 'Incorrect.' },
    ]}],
    '2.3': [{ type: 'theory', typeLabel: 'Creative Brief', question: 'Which structure is the studio benchmark for high-IPM 15-second performance mobile app videos?', options: [
      { id: 'a', text: '3s Scroll-Stopper Hook + 9s Fast App Value Demo + 3s Clear CTA End-Card', isCorrect: true, feedback: 'Correct! Captures attention immediately, proves utility visually, and drives store clicks.' },
      { id: 'b', text: '5s Company Logo + 8s Text Disclaimer + 2s Fade Out', isCorrect: false, feedback: 'Incorrect.' },
      { id: 'c', text: '60-second slow corporate interview', isCorrect: false, feedback: 'Incorrect.' },
      { id: 'd', text: 'Static black screen with voiceover only', isCorrect: false, feedback: 'Incorrect.' },
    ]}],
    '3.2': [{ type: 'theory', typeLabel: 'Meta AAA', question: 'When graduating a winning video from your Meta Creative Sandbox into your Scaling AAA campaign, what is the best practice?', options: [
      { id: 'a', text: 'Transfer the ad using its existing Post ID to preserve likes, comments, and social proof', isCorrect: true, feedback: 'Correct! Keeping the original Post ID preserves engagement proof and boosts CTR.' },
      { id: 'b', text: 'Split the scaling campaign into 12 tiny interest ad sets', isCorrect: false, feedback: 'Broad targeting works best on Meta AAA.' },
      { id: 'c', text: 'Delete the Sandbox campaign immediately', isCorrect: false, feedback: 'Incorrect.' },
      { id: 'd', text: 'Turn off Meta SDK tracking', isCorrect: false, feedback: 'Incorrect.' },
    ]}],
    '3.3': [{ type: 'theory', typeLabel: 'TikTok Ads', question: 'Why do TikTok Spark Ads typically deliver higher CTR and lower CPI than standard dark ads?', options: [
      { id: 'a', text: 'They boost real organic TikTok posts with native creator identity, comments, and shares intact', isCorrect: true, feedback: 'Correct! Native social proof blends seamlessly into the For You feed.' },
      { id: 'b', text: 'They are completely free with $0 CPM', isCorrect: false, feedback: 'Incorrect.' },
      { id: 'c', text: 'They only run on desktop browsers', isCorrect: false, feedback: 'Incorrect.' },
      { id: 'd', text: 'They never experience creative fatigue', isCorrect: false, feedback: 'Incorrect.' },
    ]}],
    '3.4': [{ type: 'theory', typeLabel: 'Apple Search Ads', question: 'Which keyword match type should you use in your Apple Search Ads Brand, Generic, and Competitor scaling campaigns?', options: [
      { id: 'a', text: 'Exact Match (with Discovery running Broad/Search Match plus Exact terms as Negatives)', isCorrect: true, feedback: 'Spot on! Exact Match gives strict bid control per keyword intent.' },
      { id: 'b', text: 'Broad Match everywhere with zero Negative Keywords', isCorrect: false, feedback: 'Causes wasted spend and self-competition.' },
      { id: 'c', text: 'No keywords at all', isCorrect: false, feedback: 'Incorrect.' },
      { id: 'd', text: 'Android package names only', isCorrect: false, feedback: 'Incorrect.' },
    ]}],
    '4.1': [{ type: 'theory', typeLabel: 'Cohort Analysis', question: 'Why should UA managers evaluate D7 ROAS using Cohort tables instead of dividing today’s total app revenue by today’s ad spend?', options: [
      { id: 'a', text: 'Daily revenue includes older users from prior months and masks whether today’s new installs are actually profitable', isCorrect: true, feedback: 'Correct! Cohort ROAS isolates exact revenue generated by each install date group.' },
      { id: 'b', text: 'Cohort tables ignore ad spend', isCorrect: false, feedback: 'Incorrect.' },
      { id: 'c', text: 'Daily revenue does not include IAP', isCorrect: false, feedback: 'Incorrect.' },
      { id: 'd', text: 'Cohort tables only work on iOS', isCorrect: false, feedback: 'Incorrect.' },
    ]}],
    '4.2': [{ type: 'scenario', typeLabel: 'AdMob Mediation', question: 'Your AdMob Match Rate is 92% but Show Rate has fallen to 35%. What is the most likely technical cause?', options: [
      { id: 'a', text: 'Your app is pre-loading too many ads on startup or on screens users rarely reach', isCorrect: true, feedback: 'Correct! Load interstitials just-in-time before the actual transition to keep Show Rate >= 75%.' },
      { id: 'b', text: 'Your eCPM is too high', isCorrect: false, feedback: 'Incorrect.' },
      { id: 'c', text: 'Users are watching too many rewarded videos', isCorrect: false, feedback: 'Incorrect.' },
      { id: 'd', text: 'In-App Bidding is enabled', isCorrect: false, feedback: 'Incorrect.' },
    ]}],
    '4.3': [{ type: 'theory', typeLabel: 'Scaling SOP', question: 'What is the safest vertical budget increase rhythm for a profitable Google AC or Meta AAA campaign?', options: [
      { id: 'a', text: '+15% to +20% every 48–72 hours at 00:00 account timezone', isCorrect: true, feedback: 'Correct! Gradual steps protect machine learning calibration.' },
      { id: 'b', text: '+200% every morning at 10:00 AM', isCorrect: false, feedback: 'Resets learning and spikes CPI.' },
      { id: 'c', text: 'Toggle campaign Off and On every 6 hours', isCorrect: false, feedback: 'Incorrect.' },
      { id: 'd', text: 'Lower budget to $1 overnight', isCorrect: false, feedback: 'Incorrect.' },
    ]}],
    '5.1': [{ type: 'theory', typeLabel: 'ASO Metadata', question: 'Which Google Play metadata field carries the single highest keyword ranking weight?', options: [
      { id: 'a', text: 'The 30-character App Title', isCorrect: true, feedback: 'Correct! Always place your Brand + highest-value exact core keyword in the 30-char App Title.' },
      { id: 'b', text: 'The release notes (What’s New)', isCorrect: false, feedback: 'Incorrect.' },
      { id: 'c', text: 'Your privacy policy URL', isCorrect: false, feedback: 'Incorrect.' },
      { id: 'd', text: 'Developer physical address', isCorrect: false, feedback: 'Incorrect.' },
    ]}],
    '5.2': [{ type: 'math', typeLabel: 'K-Factor', question: 'If 1,000 paid installs at $1.00 CPI generate 250 incremental organic installs (K-Factor = 0.25), what is your Blended eCPI?', options: [
      { id: 'a', text: '$0.80', isCorrect: true, feedback: 'Exact! $1,000 total spend / 1,250 total installs = $0.80 Blended eCPI.' },
      { id: 'b', text: '$1.25', isCorrect: false, feedback: 'Organic uplift lowers Blended eCPI.' },
      { id: 'c', text: '$0.25', isCorrect: false, feedback: 'Incorrect.' },
      { id: 'd', text: '$1.00', isCorrect: false, feedback: 'Incorrect.' },
    ]}],
    '5.3': [{ type: 'theory', typeLabel: 'Cashflow & P&L', question: 'Why can a studio with positive 130% D60 ROAS still run out of cash if it scales spend 5× in one month?', options: [
      { id: 'a', text: 'Ad networks bill weekly while AdMob and App Store payouts arrive 21–45+ days later (working capital lag)', isCorrect: true, feedback: 'Correct! Always match scaling velocity to working capital and payback window.' },
      { id: 'b', text: 'Because Google Analytics stops counting after 10,000 users', isCorrect: false, feedback: 'Incorrect.' },
      { id: 'c', text: 'Because ROAS 130% means losing money', isCorrect: false, feedback: 'Incorrect.' },
      { id: 'd', text: 'Because Android apps have 0% retention', isCorrect: false, feedback: 'Incorrect.' },
    ]}],
  });

  function snapshotVietnamese() {
    if (viBackup) return;
    viBackup = {
      lessons: {},
      pedagogy: {},
      quizzes: {},
      exams: {},
      weeks: [],
    };
    if (typeof ACADEMY_LESSONS !== 'undefined') {
      Object.keys(ACADEMY_LESSONS).forEach(function (k) {
        viBackup.lessons[k] = Object.assign({}, ACADEMY_LESSONS[k]);
      });
    }
    if (typeof LESSON_PEDAGOGY !== 'undefined') {
      Object.keys(LESSON_PEDAGOGY).forEach(function (k) {
        viBackup.pedagogy[k] = Object.assign({}, LESSON_PEDAGOGY[k]);
      });
    }
    if (typeof LESSON_MULTI_QUIZZES_DB !== 'undefined') {
      Object.keys(LESSON_MULTI_QUIZZES_DB).forEach(function (k) {
        viBackup.quizzes[k] = LESSON_MULTI_QUIZZES_DB[k];
      });
    }
    if (typeof MODULE_MILESTONE_EXAMS_DB !== 'undefined') {
      Object.keys(MODULE_MILESTONE_EXAMS_DB).forEach(function (k) {
        viBackup.exams[k] = Object.assign({}, MODULE_MILESTONE_EXAMS_DB[k]);
      });
    }
    if (typeof EIGHT_WEEKS_SYLLABUS_DB !== 'undefined' && Array.isArray(EIGHT_WEEKS_SYLLABUS_DB)) {
      viBackup.weeks = EIGHT_WEEKS_SYLLABUS_DB.map(function (w) { return Object.assign({}, w); });
    }
  }

  function applyDataLocale(lang) {
    snapshotVietnamese();
    if (!viBackup) return;

    if (lang === 'vi') {
      if (typeof ACADEMY_LESSONS !== 'undefined') {
        Object.keys(viBackup.lessons).forEach(function (k) {
          ACADEMY_LESSONS[k] = Object.assign({}, viBackup.lessons[k]);
        });
      }
      if (typeof LESSON_PEDAGOGY !== 'undefined') {
        Object.keys(viBackup.pedagogy).forEach(function (k) {
          LESSON_PEDAGOGY[k] = Object.assign({}, viBackup.pedagogy[k]);
        });
      }
      if (typeof LESSON_MULTI_QUIZZES_DB !== 'undefined') {
        Object.keys(viBackup.quizzes).forEach(function (k) {
          LESSON_MULTI_QUIZZES_DB[k] = viBackup.quizzes[k];
        });
      }
      if (typeof MODULE_MILESTONE_EXAMS_DB !== 'undefined') {
        Object.keys(viBackup.exams).forEach(function (k) {
          MODULE_MILESTONE_EXAMS_DB[k] = Object.assign({}, viBackup.exams[k]);
        });
      }
      if (typeof EIGHT_WEEKS_SYLLABUS_DB !== 'undefined' && viBackup.weeks.length) {
        viBackup.weeks.forEach(function (w, idx) {
          if (EIGHT_WEEKS_SYLLABUS_DB[idx]) Object.assign(EIGHT_WEEKS_SYLLABUS_DB[idx], w);
        });
      }
      return;
    }

    // Apply English Pack across ALL lessons, exams, weeks, and quizzes
    if (typeof ACADEMY_LESSONS !== 'undefined') {
      Object.keys(EN_LESSONS).forEach(function (k) {
        var en = EN_LESSONS[k];
        if (!ACADEMY_LESSONS[k]) return;
        ACADEMY_LESSONS[k] = Object.assign({}, viBackup.lessons[k], {
          title: en.title,
          time: en.time || viBackup.lessons[k].time,
          contentHtml: en.spec ? buildLessonHtml(en.spec) : viBackup.lessons[k].contentHtml,
        });
      });
    }
    if (typeof LESSON_PEDAGOGY !== 'undefined') {
      Object.keys(EN_LESSONS).forEach(function (k) {
        var en = EN_LESSONS[k];
        if (!LESSON_PEDAGOGY[k]) return;
        LESSON_PEDAGOGY[k] = Object.assign({}, viBackup.pedagogy[k], {
          skillGroup: en.skillGroup || viBackup.pedagogy[k].skillGroup,
          toolName: en.toolName || viBackup.pedagogy[k].toolName,
        });
      });
    }
    if (typeof MODULE_MILESTONE_EXAMS_DB !== 'undefined') {
      Object.keys(EN_MILESTONE_EXAMS).forEach(function (k) {
        if (!MODULE_MILESTONE_EXAMS_DB[k]) return;
        MODULE_MILESTONE_EXAMS_DB[k] = Object.assign({}, viBackup.exams[k], EN_MILESTONE_EXAMS[k]);
      });
    }
    if (typeof EIGHT_WEEKS_SYLLABUS_DB !== 'undefined' && Array.isArray(EIGHT_WEEKS_SYLLABUS_DB)) {
      EN_WEEKS_SYLLABUS.forEach(function (w, idx) {
        if (EIGHT_WEEKS_SYLLABUS_DB[idx]) Object.assign(EIGHT_WEEKS_SYLLABUS_DB[idx], w);
      });
    }
    if (typeof LESSON_MULTI_QUIZZES_DB !== 'undefined') {
      Object.keys(EN_QUIZZES).forEach(function (k) {
        LESSON_MULTI_QUIZZES_DB[k] = EN_QUIZZES[k];
      });
      Object.keys(EN_MILESTONE_EXAMS).forEach(function (k) {
        if (EN_MILESTONE_EXAMS[k].questions) {
          LESSON_MULTI_QUIZZES_DB[k] = EN_MILESTONE_EXAMS[k].questions;
        }
      });
    }
  }

  var KOFI_URL = 'https://ko-fi.com/aisoftwarestudio';
  var VIETQR_IMG = 'https://img.vietqr.io/image/TCB-19034420181011-compact2.png?addInfo=Ung%20ho%20UA%20Academy&accountName=NGUYEN%20DINH%20PHU';
  var BANK_ACCOUNT_NO = '19034420181011';
  var donateOpen = false;
  var donateNudgeDismissed = false;
  try { donateNudgeDismissed = sessionStorage.getItem('ua_donate_nudge_closed') === '1'; } catch (e) {}

  function ensureDonateStyles() {
    if (document.getElementById('uaDonatePremiumStyles')) return;
    var style = document.createElement('style');
    style.id = 'uaDonatePremiumStyles';
    style.textContent = [
      '@keyframes uaShimmerSweep { 0% { transform: translateX(-140%) skewX(-22deg); } 35%, 100% { transform: translateX(240%) skewX(-22deg); } }',
      '@keyframes uaPulseRing { 0% { transform: scale(0.95); opacity: 0.75; } 70% { transform: scale(1.65); opacity: 0; } 100% { transform: scale(1.65); opacity: 0; } }',
      '@keyframes uaPopSpring { 0% { opacity: 0; transform: translateY(14px) scale(0.96); } 100% { opacity: 1; transform: translateY(0) scale(1); } }',
      '#uaDonateFabBtn { position:relative; overflow:hidden; display:inline-flex; align-items:center; gap:8px; padding:6px 12px 6px 7px; border-radius:9999px; border:1px solid rgba(251,191,36,0.6); background:linear-gradient(135deg,#0b1020 0%,#151b33 55%,#1f1429 100%); color:#ffffff; cursor:pointer; box-shadow:0 12px 28px rgba(2,6,23,0.38),0 0 0 1px rgba(255,255,255,0.08) inset,0 0 22px rgba(245,158,11,0.28); transition:transform 0.2s cubic-bezier(.22,1,.36,1),box-shadow 0.2s ease,border-color 0.2s ease; }',
      '#uaDonateFabBtn:hover { transform:translateY(-2px) scale(1.02); border-color:rgba(252,211,77,0.95); box-shadow:0 16px 34px rgba(2,6,23,0.48),0 0 30px rgba(245,158,11,0.45); }',
      '#uaDonateFabBtn::after { content:""; position:absolute; top:0; left:0; width:42%; height:100%; background:linear-gradient(90deg,transparent,rgba(255,255,255,0.22),transparent); animation:uaShimmerSweep 4.2s ease-in-out infinite; pointer-events:none; }',
      '.ua-donate-icon-wrap { position:relative; width:28px; height:28px; border-radius:9999px; background:linear-gradient(135deg,#fbbf24 0%,#f97316 60%,#ec4899 100%); display:flex; align-items:center; justify-content:center; flex-shrink:0; box-shadow:0 4px 12px rgba(249,115,22,0.45); }',
      '.ua-donate-icon-wrap::before { content:""; position:absolute; inset:-3px; border-radius:9999px; border:2px solid rgba(251,191,36,0.65); animation:uaPulseRing 2.6s cubic-bezier(0,0,0.2,1) infinite; }',
      '#uaDonatePopoverCard { width:min(380px,calc(100vw - 28px)); background:rgba(9,13,24,0.96); backdrop-filter:blur(24px); -webkit-backdrop-filter:blur(24px); color:#f8fafc; border:1px solid rgba(251,191,36,0.38); border-radius:22px; box-shadow:0 30px 70px rgba(2,6,23,0.62),0 0 0 1px rgba(255,255,255,0.06) inset,0 0 40px rgba(245,158,11,0.14); overflow:hidden; animation:uaPopSpring 0.24s cubic-bezier(.22,1,.36,1); }',
      '.ua-kofi-cta { position:relative; overflow:hidden; display:flex; align-items:center; justify-content:center; gap:9px; width:100%; padding:13px 16px; border-radius:14px; background:linear-gradient(135deg,#fbbf24 0%,#f97316 55%,#ea580c 100%); color:#090d16; font-weight:800; font-size:13.5px; text-decoration:none; box-shadow:0 10px 24px rgba(249,115,22,0.35); transition:transform 0.16s ease,filter 0.16s ease; }',
      '.ua-kofi-cta:hover { transform:translateY(-1px); filter:brightness(1.06); }',
      '.ua-donate-nudge { display:flex; align-items:center; gap:8px; padding:7px 10px 7px 12px; border-radius:12px; background:rgba(15,23,42,0.94); color:#e2e8f0; border:1px solid rgba(251,191,36,0.35); font-size:11.5px; font-weight:600; box-shadow:0 10px 25px rgba(2,6,23,0.32); animation:uaPopSpring 0.28s ease; }',
    ].join('\n');
    document.head.appendChild(style);
  }

  function renderFloatingDonateWidget(lang) {
    ensureDonateStyles();
    var isEn = lang === 'en';
    var root = document.getElementById('uaFloatingDonateRoot');
    if (!root) {
      root = document.createElement('div');
      root.id = 'uaFloatingDonateRoot';
      root.style.cssText = 'position:fixed;bottom:84px;right:18px;z-index:9990;display:flex;flex-direction:column;align-items:flex-end;gap:8px;font-family:Inter,-apple-system,BlinkMacSystemFont,sans-serif;';
      document.body.appendChild(root);
    }

    var donatePageHref = isEn ? '/ua-marketing-course/donate' : '/ua-marketing-course/vi/donate';

    var cupSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0b1020" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>';
    var heartSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="#090d16" stroke="#090d16" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>';
    var arrowUpSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>';
    var extSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>';

    var cardHtml = donateOpen ? (
      '<div id="uaDonatePopoverCard">' +
        '<div style="height:3px;width:100%;background:linear-gradient(90deg,#fbbf24,#f97316,#ec4899,#38bdf8);"></div>' +
        '<div style="padding:16px 18px 14px;background:radial-gradient(circle at top right,rgba(245,158,11,0.18),transparent 65%);border-bottom:1px solid rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:space-between;gap:10px;">' +
          '<div style="display:flex;align-items:center;gap:11px;">' +
            '<img src="/ai-software-studio-logo.png" alt="AI Software Studio" style="width:38px;height:38px;border-radius:12px;border:1px solid rgba(251,191,36,0.35);box-shadow:0 6px 16px rgba(0,0,0,0.4);" />' +
            '<div>' +
              '<div style="font-size:14px;font-weight:800;color:#ffffff;letter-spacing:-0.01em;line-height:1.25;">' + (isEn ? 'Support UA Growth Academy' : 'Ủng Hộ UA Growth Academy') + '</div>' +
              '<div style="font-size:11.5px;color:#fcd34d;font-weight:600;margin-top:2px;">' + (isEn ? 'Keep all 29 labs &amp; simulators 100% free' : 'Giữ 29 bài học &amp; giả lập Ads miễn phí 100%') + '</div>' +
            '</div>' +
          '</div>' +
          '<button type="button" id="uaDonateCloseBtn" aria-label="Close" style="width:30px;height:30px;border-radius:10px;border:1px solid rgba(255,255,255,0.14);background:rgba(255,255,255,0.06);color:#cbd5e1;font-size:18px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;">&times;</button>' +
        '</div>' +
        '<div style="padding:16px 18px 18px;display:flex;flex-direction:column;gap:14px;">' +
          '<div style="display:flex;flex-direction:column;gap:6px;">' +
            '<div style="font-size:10.5px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#94a3b8;">' + (isEn ? 'International · Visa / Mastercard / PayPal' : 'Quốc tế · Thẻ Visa / Mastercard / PayPal') + '</div>' +
            '<a href="' + KOFI_URL + '" target="_blank" rel="noopener noreferrer" class="ua-kofi-cta">' +
              heartSvg +
              '<span>' + (isEn ? 'Support on Ko-fi (1-Click)' : 'Ủng hộ ngay qua Ko-fi (1 chạm)') + '</span>' +
              extSvg +
            '</a>' +
          '</div>' +
          '<div style="padding:14px;border-radius:16px;background:linear-gradient(145deg,rgba(16,185,129,0.08),rgba(255,255,255,0.03));border:1px solid rgba(52,211,153,0.28);display:flex;align-items:center;gap:14px;">' +
            '<img src="' + VIETQR_IMG + '" alt="VietQR Techcombank" style="width:104px;height:104px;border-radius:12px;background:#ffffff;padding:5px;object-fit:contain;flex-shrink:0;box-shadow:0 8px 20px rgba(0,0,0,0.35);" />' +
            '<div style="min-width:0;flex:1;display:flex;flex-direction:column;gap:4px;">' +
              '<div style="display:inline-flex;align-items:center;gap:5px;font-size:10px;font-weight:800;letter-spacing:0.07em;text-transform:uppercase;color:#34d399;">' +
                '<span style="width:6px;height:6px;border-radius:9999px;background:#34d399;display:inline-block;"></span>' +
                '<span>' + (isEn ? 'Vietnam · VietQR 24/7' : 'Việt Nam · VietQR 24/7') + '</span>' +
              '</div>' +
              '<div style="font-size:13px;font-weight:800;color:#ffffff;">Techcombank</div>' +
              '<div style="font-size:11.5px;color:#cbd5e1;font-weight:600;">NGUYEN DINH PHU</div>' +
              '<div style="font-family:JetBrains Mono,monospace;font-size:13px;font-weight:800;color:#6ee7b7;letter-spacing:0.02em;">1903 4420 1810 11</div>' +
              '<button type="button" id="uaDonateCopyStkBtn" style="margin-top:4px;align-self:flex-start;padding:5px 11px;border-radius:9px;border:1px solid rgba(52,211,153,0.5);background:rgba(16,185,129,0.2);color:#d1fae5;font-size:11px;font-weight:700;cursor:pointer;">' + (isEn ? 'Copy Account No.' : 'Sao chép STK') + '</button>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;font-size:11px;color:#94a3b8;padding-top:2px;border-top:1px solid rgba(255,255,255,0.06);">' +
            '<span>' + (isEn ? '100% voluntary · No paywalls' : 'Tự nguyện 100% · Không thu phí học') + '</span>' +
            '<a href="' + donatePageHref + '" style="color:#fcd34d;font-weight:700;text-decoration:underline;text-underline-offset:3px;">' + (isEn ? 'Full Support Page' : 'Trang tài trợ đầy đủ') + '</a>' +
          '</div>' +
        '</div>' +
      '</div>'
    ) : '';

    var nudgeHtml = (!donateOpen && !donateNudgeDismissed) ? (
      '<div class="ua-donate-nudge">' +
        '<span>' + (isEn ? 'Enjoying the free 1:1 Ads labs?' : 'Thấy khóa học &amp; giả lập hữu ích?') + '</span>' +
        '<button type="button" id="uaDonateNudgeClose" aria-label="Dismiss" style="border:none;background:transparent;color:#94a3b8;font-size:14px;line-height:1;cursor:pointer;padding:0 2px;">&times;</button>' +
      '</div>'
    ) : '';

    var triggerHtml =
      '<button type="button" id="uaDonateFabBtn">' +
        '<span class="ua-donate-icon-wrap">' + cupSvg + '</span>' +
        '<span style="display:flex;flex-direction:column;align-items:flex-start;text-align:left;line-height:1.15;">' +
          '<span style="font-size:12px;font-weight:800;letter-spacing:-0.01em;color:#ffffff;">' + (isEn ? 'Buy a Coffee' : 'Ủng Hộ') + '</span>' +
          '<span style="font-size:9.5px;font-weight:700;color:#fcd34d;margin-top:1px;">Ko-fi &middot; VietQR</span>' +
        '</span>' +
        '<span style="width:20px;height:20px;border-radius:9999px;background:rgba(255,255,255,0.09);color:#fde68a;display:flex;align-items:center;justify-content:center;transform:' + (donateOpen ? 'rotate(180deg)' : 'rotate(0deg)') + ';transition:transform 0.2s ease;">' + arrowUpSvg + '</span>' +
      '</button>';

    root.innerHTML = cardHtml + nudgeHtml + triggerHtml;

    var fab = document.getElementById('uaDonateFabBtn');
    if (fab) {
      fab.onclick = function () {
        donateOpen = !donateOpen;
        donateNudgeDismissed = true;
        try { sessionStorage.setItem('ua_donate_nudge_closed', '1'); } catch (e) {}
        renderFloatingDonateWidget(currentLang);
      };
    }
    var closeBtn = document.getElementById('uaDonateCloseBtn');
    if (closeBtn) {
      closeBtn.onclick = function () {
        donateOpen = false;
        renderFloatingDonateWidget(currentLang);
      };
    }
    var nudgeClose = document.getElementById('uaDonateNudgeClose');
    if (nudgeClose) {
      nudgeClose.onclick = function (e) {
        e.stopPropagation();
        donateNudgeDismissed = true;
        try { sessionStorage.setItem('ua_donate_nudge_closed', '1'); } catch (err) {}
        renderFloatingDonateWidget(currentLang);
      };
    }
    var copyBtn = document.getElementById('uaDonateCopyStkBtn');
    if (copyBtn) {
      copyBtn.onclick = function () {
        try {
          navigator.clipboard.writeText(BANK_ACCOUNT_NO);
          copyBtn.textContent = isEn ? '✓ Copied!' : '✓ Đã sao chép!';
          setTimeout(function () {
            if (copyBtn) copyBtn.textContent = isEn ? 'Copy Account No.' : 'Sao chép STK';
          }, 1800);
        } catch (e) {}
      };
    }
  }

  function translateStaticDom(lang) {
    var isEn = lang === 'en';
    document.documentElement.lang = lang;
    document.title = isEn
      ? 'UA Growth Academy & 1:1 Ads Manager Simulators | AI Software Studio'
      : 'UA Growth Academy & Trình Giả Lập Ads Manager 1:1 | AI Software Studio';

    // Update top nav links & switcher active state
    var btnEn = document.getElementById('uaLangBtn-en');
    var btnVi = document.getElementById('uaLangBtn-vi');
    if (btnEn && btnVi) {
      btnEn.className = isEn
        ? 'px-2.5 py-1 rounded-md bg-indigo-600 text-white font-bold text-[11px] cursor-pointer transition'
        : 'px-2.5 py-1 rounded-md text-slate-600 hover:text-slate-900 font-semibold text-[11px] cursor-pointer transition';
      btnVi.className = !isEn
        ? 'px-2.5 py-1 rounded-md bg-indigo-600 text-white font-bold text-[11px] cursor-pointer transition'
        : 'px-2.5 py-1 rounded-md text-slate-600 hover:text-slate-900 font-semibold text-[11px] cursor-pointer transition';
    }

    // Update cross-links so EN stays on /kb /guides /donate and VI stays on /vi/...
    document.querySelectorAll('a[data-ua-link="kb"]').forEach(function (a) {
      a.setAttribute('href', isEn ? '/ua-marketing-course/kb' : '/ua-marketing-course/vi/kb');
      a.textContent = isEn ? 'UA Q&A Knowledge' : 'Kho Q&A Lỗi UA';
    });
    document.querySelectorAll('a[data-ua-link="guides"]').forEach(function (a) {
      a.setAttribute('href', isEn ? '/ua-marketing-course/guides' : '/ua-marketing-course/vi/guides');
      a.textContent = isEn ? 'UA Deep Guides' : 'Cẩm Nang SEO UA';
    });
    document.querySelectorAll('a[data-ua-link="donate"]').forEach(function (a) {
      a.setAttribute('href', isEn ? '/ua-marketing-course/donate' : '/ua-marketing-course/vi/donate');
      a.textContent = isEn ? '☕ Donate' : '☕ Ủng hộ';
      if (!a.__uaDonatePopupBound) {
        a.addEventListener('click', function (ev) {
          ev.preventDefault();
          donateOpen = true;
          renderFloatingDonateWidget(currentLang);
        });
        a.__uaDonatePopupBound = true;
      }
    });

    // Translate key chrome buttons
    var tabCourse = document.querySelector('#tabBtn-ua-academy span');
    if (tabCourse) tabCourse.textContent = isEn ? 'UA Curriculum' : 'Khóa học UA';

    var tabAso = document.querySelector('#tabBtn-aso span');
    if (tabAso) tabAso.textContent = isEn ? 'ASO Keywords' : 'ASO Từ khóa';

    var certSpan = document.querySelector('#btnViewCertificate span');
    if (certSpan) certSpan.textContent = isEn ? 'Certificate' : 'Chứng chỉ';

    // Two-way lossless translation for Career Roadmap, Sidebar & Chrome labels
    var exactMap = [
      ['Lộ trình năng lực nghề nghiệp User Acquisition', 'User Acquisition Career Roadmap'],
      ['Mô hình tích luỹ năng lực chuẩn Studio: Đi từ nền tảng đến Chuyên viên UA độc lập vận hành và tối ưu chiến dịch đa kênh', 'Studio-grade competency track: Go from UA fundamentals to independently scaling multi-channel mobile ad budgets.'],
      ['Nắm vững mô hình kiếm tiền App, 6 format AdMob, thiết lập MMP Adjust/AppsFlyer & lấy GAID.', 'Master app monetization models, 6 AdMob formats, Adjust/AppsFlyer MMP setup & GAID testing.'],
      ['Tự chạy camp Google AC $50-$100/ngày, spy SocialPeta, dựng video 15s Hook 3s & bắt bệnh camp chết.', 'Launch $50–$100/day Google AC campaigns, spy competitor winners, brief 3s hooks & diagnose 0-spend issues.'],
      ['Tối ưu Mediation eCPM, scale ngân sách $200-$500 lúc 00:00, A/B Testing Store & Báo cáo P&L Ban Giám Đốc.', 'Optimize Mediation eCPM, scale budgets at 00:00 safely, run Store A/B tests & present Studio P&L reports.'],
      ['Mục tiêu: Đạt chuẩn Fresher', 'Goal: Fresher UA Ready'],
      ['Mục tiêu: Độc lập chạy & tối ưu camp', 'Goal: Independent Campaign Ops'],
      ['Mục tiêu: Tối ưu ROAS & Scale ngân sách', 'Goal: ROAS Optimization & Scaling'],
      ['Fresher UA Thực Chiến', 'Hands-On Fresher UA'],
      ['Tuần 1 - 2', 'Week 1 – 2'],
      ['Tuần 3 - 4', 'Week 3 – 4'],
      ['Tuần 5 - 8', 'Week 5 – 8'],
      ['Tiến độ tích luỹ năng lực:', 'Competency Progress:'],
      ['Tiến độ tích lũy năng lực:', 'Competency Progress:'],
      ['Mục lục tài liệu đào tạo', 'Course Syllabus'],
      ['Mô hình đào tạo chuẩn quốc tế cho Chuyên viên UA', 'Global Studio-Standard UA Curriculum'],
      ['7 Chuyên đề', '7 Modules'],
      ['Lộ trình 8 tuần', '8-Week Track'],
      ['Giả lập 1:1', '1:1 Sandboxes'],
      ['Tài Nguyên Sát Hạch & Thực Chiến', 'Assessment & Studio Resources'],
      ['Bộ câu hỏi phỏng vấn tuyển dụng', 'UA Hiring Interview Bank'],
      ['15 Câu Sát Sườn', '15 Real Q&A'],
      ['Quy trình chuẩn Studio (5 giai đoạn)', '5-Stage Studio UA SOP'],
      ['SOP Thực Tế', 'Production SOP'],
      ['Kỳ thi sát hạch chuẩn quốc tế', 'Global UA Certification Exam'],
      ['Bài kiểm tra cuối chương (10 câu)', 'Module Milestone Exam'],
      ['Làm bài →', 'Start Exam →'],
      ['✓ Đạt chuẩn', '✓ Passed'],
      ['✓ Đã xong', '✓ Done'],
      ['Mục tiêu tuần:', 'Weekly Goal:'],
      ['Sản phẩm đầu ra:', 'Deliverable:'],
      ['Bài trước', 'Previous Lesson'],
      ['← Bài Trước', '← Previous Lesson'],
      ['Bài tiếp theo', 'Next Lesson'],
      ['Bài Tiếp Theo →', 'Next Lesson →'],
    ];

    document.querySelectorAll('#tabContent-ua-academy h3, #tabContent-ua-academy p, #tabContent-ua-academy span, #tabContent-ua-academy div, #tabContent-ua-academy button, header span').forEach(function (el) {
      if (el.children.length > 0) return;
      if (!isEn) {
        if (el.dataset && el.dataset.uaViOrig !== undefined) {
          el.textContent = el.dataset.uaViOrig;
        }
        return;
      }
      var raw = el.dataset && el.dataset.uaViOrig !== undefined ? el.dataset.uaViOrig : (el.textContent || '');
      var txt = raw.trim();
      if (!txt) return;
      var translated = null;
      for (var i = 0; i < exactMap.length; i++) {
        if (txt === exactMap[i][0]) {
          translated = exactMap[i][1];
          break;
        }
      }
      if (!translated) {
        if (txt.startsWith('Tất Cả (')) translated = txt.replace('Tất Cả', 'All');
        else if (/^\d+\s+Bài$/.test(txt)) translated = txt.replace('Bài', 'Lessons');
        else if (/^Bài\s+\d+\s*\/\s*\d+$/.test(txt)) translated = txt.replace(/^Bài/, 'Lesson');
        else if (txt === 'Lý thuyết') translated = 'Theory';
        else if (txt === 'Thực hành') translated = 'Lab';
        else if (txt.startsWith('Cấp độ: Trainee') || txt.startsWith('Trạng thái: Trainee')) translated = 'Track: Trainee / Intern UA (Month 1)';
        else if (txt.startsWith('Cấp độ: Fresher')) translated = 'Track: Hands-On Fresher UA (Month 1–2)';
        else if (txt.startsWith('Cấp độ: Certified')) translated = 'Track: Certified Junior UA (Month 2–3)';
        else if (txt.indexOf('Cần thêm ') === 0 || txt.indexOf('Cần 500 XP') === 0) translated = 'Earn XP from lessons & quizzes to unlock the next UA milestone';
      }
      if (translated !== null) {
        if (el.dataset && el.dataset.uaViOrig === undefined) {
          el.dataset.uaViOrig = raw;
        }
        el.textContent = translated;
      }
    });

    if (isEn) {
      var tree = document.getElementById('academySyllabusTree');
      if (tree) {
        Object.keys(EN_MODULE_TITLES).forEach(function (id) {
          var prefix = 'Module ' + id + ':';
          tree.querySelectorAll('span, div, h3, h4').forEach(function (el) {
            if (el.children.length === 0 && el.textContent && el.textContent.trim().startsWith(prefix)) {
              el.textContent = EN_MODULE_TITLES[id];
            }
          });
        });
      }

      var progressText = document.getElementById('academyProgressText');
      if (progressText && progressText.textContent) {
        progressText.textContent = progressText.textContent.replace('Bài', 'Lessons');
      }

      // Translate common static labels inside lesson header
      var hdr = document.getElementById('academyLessonHeader');
      if (hdr) {
        hdr.innerHTML = hdr.innerHTML
          .replace(/Tài liệu lý thuyết nền tảng/g, 'Core Theory & Architecture')
          .replace(/Hướng dẫn thực hành tác nghiệp/g, 'Hands-On Production Lab')
          .replace(/BÀI TEST THỰC HÀNH &amp; ĐÁNH GIÁ CUỐI CHƯƠNG/g, 'MODULE MILESTONE ASSESSMENT')
          .replace(/✓ ĐÃ HOÀN THÀNH/g, '✓ COMPLETED')
          .replace(/✓ ĐÃ ĐẠT CHUẨN/g, '✓ PASSED')
          .replace(/>Đang học</g, '>In Progress<')
          .replace(/>Đang thực hiện</g, '>In Progress<')
          .replace(/<b>Chuyên đề:<\/b>/g, '<b>Track:</b>')
          .replace(/<b>Nhóm kỹ năng:<\/b>/g, '<b>Skill Group:</b>')
          .replace(/<b>Công cụ:<\/b>/g, '<b>Tool:</b>')
          .replace(/<b>Định dạng:<\/b>/g, '<b>Format:</b>')
          .replace(/Giáo trình bài bản, chi tiết cụ thể từng phần/g, 'Structured Studio-Grade Curriculum')
          .replace(/<b>Mục tiêu kiểm định:<\/b>/g, '<b>Assessment Goal:</b>')
          .replace(/Đánh giá chuẩn năng lực làm việc thực tế tại Studio/g, 'Real-world mobile UA studio competency benchmark')
          .replace(/<b>Chứng chỉ:<\/b>/g, '<b>Certificate:</b>');
      }

      // Ensure non-exam EN lessons render clean 100% English content without Vietnamese prereq wrappers
      if (typeof uaAcademyState !== 'undefined' && typeof ACADEMY_LESSONS !== 'undefined') {
        var activeId = uaAcademyState.currentLessonId || '0.1';
        var enSpec = EN_LESSONS[activeId];
        var contentEl = document.getElementById('academyLessonContent');
        if (enSpec && enSpec.spec && contentEl) {
          contentEl.innerHTML = buildLessonHtml(enSpec.spec);
        } else if (contentEl && activeId && activeId.indexOf('EXAM') !== -1) {
          contentEl.innerHTML = contentEl.innerHTML
            .replace(/BỐI CẢNH TÁC CHIẾN THỰC TẾ TẠI STUDIO \(SCENARIO BRIEFING\)/g, 'REAL STUDIO SCENARIO BRIEFING')
            .replace(/BẢNG DỮ LIỆU HIỆU QUẢ 7 NGÀY \(4 CHIẾN DỊCH THỰC TẾ\)/g, '7-DAY MULTI-CHANNEL PERFORMANCE DATA (4 LIVE CAMPAIGNS)')
            .replace(/⇄ Cuộn ngang để xem đủ 13 cột số liệu/g, '⇄ Scroll horizontally to inspect all 13 metrics')
            .replace(/Gợi ý phân tích của Lead UA:/g, 'Lead UA Diagnostic Hint:')
            .replace(/Chứng chỉ mở khóa khi đạt chuẩn/g, 'Certificate Unlocked Upon Passing')
            .replace(/Chiến Dịch/g, 'Campaign')
            .replace(/Kênh \(Platform\)/g, 'Platform');
        }
      }

      // Translate Quiz Card chrome completely to English
      var quizEl = document.getElementById('academyLessonQuizCard');
      if (quizEl) {
        quizEl.innerHTML = quizEl.innerHTML
          .replace(/Bài kiểm tra đánh giá năng lực/g, 'Competency Assessment Quiz')
          .replace(/Kiểm tra tổng hợp chương/g, 'Module Milestone Assessment')
          .replace(/Cấp độ Junior UA/g, 'Junior UA Level')
          .replace(/Cấp độ Fresher UA/g, 'Fresher UA Level')
          .replace(/Lý thuyết cốt lõi/g, 'Core Theory')
          .replace(/Hoàn thành đúng <b>(\d+) câu hỏi<\/b> theo đúng nội dung bài học để nghiệm thu/g, 'Answer all <b>$1 questions</b> correctly to complete this lesson')
          .replace(/Đã đúng:/g, 'Correct:')
          .replace(/Câu (\d+) \/ (\d+)/g, 'Question $1 / $2')
          .replace(/Hoàn thành bài kiểm tra đánh giá năng lực/g, 'Competency Assessment Completed')
          .replace(/Bạn đã trả lời chính xác toàn bộ/g, 'You accurately answered all')
          .replace(/câu hỏi \(/g, 'questions (')
          .replace(/ĐẠT CHUẨN 100%/g, '100% PASSED')
          .replace(/Đạt ✓/g, 'Pass ✓')
          .replace(/Làm lại bài kiểm tra/g, 'Retake Quiz')
          .replace(/Chuyển sang bài tiếp theo →/g, 'Continue to Next Lesson →')
          .replace(/Chính xác!/g, 'Correct!')
          .replace(/Chưa chính xác/g, 'Not quite right')
          .replace(/Câu tiếp theo →/g, 'Next Question →')
          .replace(/Hoàn thành bài học/g, 'Complete Lesson')
          .replace(/Nghiệm thu &amp; Nhận/g, 'Complete &amp; Claim');
      }
    }

    renderFloatingDonateWidget(lang);
  }

  function setUaCourseLanguage(lang, updateUrl) {
    currentLang = lang === 'vi' ? 'vi' : 'en';
    try {
      document.cookie = 'ua_locale=' + currentLang + '; path=/; max-age=31536000; samesite=lax';
      if (updateUrl && window.history && window.history.replaceState) {
        var targetPath = currentLang === 'vi' ? '/ua-marketing-course/vi' : '/ua-marketing-course';
        var search = window.location.search;
        window.history.replaceState({}, '', targetPath + search);
      }
    } catch (e) {}

    applyDataLocale(currentLang);
    if (typeof renderAcademyHeader === 'function') renderAcademyHeader();
    if (typeof renderAcademySyllabusTree === 'function') renderAcademySyllabusTree();
    if (typeof renderAcademyLesson === 'function' && typeof uaAcademyState !== 'undefined') {
      renderAcademyLesson(uaAcademyState.currentLessonId || '0.1');
    }
    translateStaticDom(currentLang);
  }

  // Expose global switcher for navbar buttons
  window.setUaCourseLanguage = setUaCourseLanguage;

  // Wrap render functions so re-renders preserve English chrome labels
  function installRenderHooks() {
    if (typeof window.renderAcademySyllabusTree === 'function' && !window.__uaI18nTreeHooked) {
      var origTree = window.renderAcademySyllabusTree;
      window.renderAcademySyllabusTree = function () {
        var res = origTree.apply(this, arguments);
        translateStaticDom(currentLang);
        return res;
      };
      window.__uaI18nTreeHooked = true;
    }
    if (typeof window.renderAcademyLesson === 'function' && !window.__uaI18nLessonHooked) {
      var origLesson = window.renderAcademyLesson;
      window.renderAcademyLesson = function () {
        var res = origLesson.apply(this, arguments);
        translateStaticDom(currentLang);
        return res;
      };
      window.__uaI18nLessonHooked = true;
    }
    if (typeof window.renderAcademyHeader === 'function' && !window.__uaI18nHeaderHooked) {
      var origHeader = window.renderAcademyHeader;
      window.renderAcademyHeader = function () {
        var res = origHeader.apply(this, arguments);
        translateStaticDom(currentLang);
        return res;
      };
      window.__uaI18nHeaderHooked = true;
    }
    if (typeof window.renderLessonQuizCard === 'function' && !window.__uaI18nQuizHooked) {
      var origQuiz = window.renderLessonQuizCard;
      window.renderLessonQuizCard = function () {
        var res = origQuiz.apply(this, arguments);
        translateStaticDom(currentLang);
        return res;
      };
      window.__uaI18nQuizHooked = true;
    }
  }

  function boot() {
    installRenderHooks();
    var initial = detectInitialLang();
    setUaCourseLanguage(initial, false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      setTimeout(boot, 0);
    });
  } else {
    setTimeout(boot, 0);
  }
})();
