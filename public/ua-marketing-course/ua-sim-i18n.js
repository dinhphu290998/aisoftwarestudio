(function () {
  'use strict';

  var VI_RE = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/;
  var MONTH_SHORT = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONTH_LONG = ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  // 1) Comprehensive Exact String Dictionary (Meta Ads, Google Ads, TikTok Ads, MMP, ASO, Modals)
  var EXACT_MAP = {
    // === TOP HEADER & GENERAL ===
    '0 / 29 Bài': '0 / 29 Lessons',
    'Chứng chỉ': 'Certificate',
    'Khóa học UA': 'UA Curriculum',
    'Giả lập 1:1': '1:1 Sandboxes',
    'ASO Từ khóa': 'ASO Keywords',
    'Điểm kinh nghiệm tích lũy': 'Earned XP',
    'Đặt lại tiến độ học tập': 'Reset learning progress',
    'Đóng': 'Close',
    'Hủy': 'Cancel',
    'Thoát': 'Exit',
    'Tiếp tục': 'Continue',
    'Tiếp tục →': 'Continue →',
    'Tiếp theo →': 'Next →',
    '← Quay lại': '← Back',
    'Áp dụng': 'Apply',
    'Áp dụng ngay': 'Apply now',
    'Đã áp dụng ✓': 'Applied ✓',
    'Chỉnh sửa': 'Edit',
    'Nhân bản': 'Duplicate',
    'Sao chép': 'Copy',
    'Tạo': 'Create',
    'Đăng': 'Publish',
    'Xóa': 'Delete',
    'Tìm kiếm': 'Search',
    'Làm mới': 'Refresh',
    'Làm mới dữ liệu': 'Refresh data',
    'Thông báo': 'Notifications',
    'Trợ giúp': 'Help',
    'Tất cả': 'All',
    'Đang bật': 'Enabled',
    'Đã tắt': 'Off',
    'Đang tắt': 'Off',
    'Đang hoạt động': 'Active',
    'Đang phân phối': 'Delivering',
    'Đã tạm dừng': 'Paused',
    'Tạm dừng': 'Pause',
    'Bật lại': 'Resume',
    'Đang tạo': 'Creating',
    'Sẵn sàng': 'Ready',
    'Sẵn sàng đăng': 'Ready to publish',
    'Xuất CSV': 'Export CSV',
    'Xuất báo cáo CSV': 'Export CSV Report',
    '✕ Đóng': '✕ Close',
    'Đóng cửa sổ': 'Close Window',
    'Đóng Lại': 'Close',
    '✓ Đã Copy!': '✓ Copied!',

    // === META ADS MANAGER ===
    'Tất cả công cụ Meta': 'All Meta Tools',
    'Tất cả công cụ': 'All tools',
    'Trình quản lý quảng cáo': 'Ads Manager',
    'Tổng quan tài khoản': 'Account Overview',
    'Tổng quan về tài khoản': 'Account Overview',
    'Báo cáo quảng cáo': 'Ads Reporting',
    'Báo cáo quảng cáo (Ads Reporting)': 'Ads Reporting',
    'Đối tượng (Audiences)': 'Audiences',
    'Đối tượng': 'Audiences',
    'Lập hóa đơn & thanh toán': 'Billing & Payments',
    'Lập hóa đơn và thanh toán': 'Billing & Payments',
    'Cài đặt tài khoản': 'Account Settings',
    'Cài đặt tài khoản quảng cáo': 'Ad Account Settings',
    'Chiến dịch': 'Campaigns',
    'Nhóm quảng cáo': 'Ad sets',
    'Quảng cáo': 'Ads',
    'Điểm cơ hội': 'Opportunity score',
    'Điểm cơ hội tài khoản': 'Account opportunity score',
    'DƯ NỢ:': 'BALANCE DUE:',
    'NGƯỠNG:': 'THRESHOLD:',
    'Bỏ bản nháp': 'Discard drafts',
    'Tất cả quảng cáo': 'All ads',
    '● Có phân phối': '● Active',
    '○ Đang tắt': '○ Off',
    'Biểu đồ hiệu suất': 'Performance chart',
    'Xem biểu đồ': 'View charts',
    'Thử nghiệm A/B': 'A/B Test',
    'Thử nghiệm A/B (A/B Test)': 'A/B Test',
    '||| Cột: Hiệu quả & Cài đặt ứng dụng (App UA)': '||| Columns: Performance & App Installs (App UA)',
    '||| Cột: Tương tác video (Thumbstop / Hold Rate)': '||| Columns: Video Engagement (Thumbstop / Hold Rate)',
    '||| Cột: ROAS & Doanh thu in-app (VO)': '||| Columns: ROAS & In-App Revenue (VO)',
    'Số liệu chia nhỏ ▾': 'Breakdown ▾',
    'App Installs & CPI (7 ngày gần nhất)': 'App Installs & CPI (Last 7 days)',
    '↑ +6.2% vs tuần trước': '↑ +6.2% vs last week',
    'CPI trung bình': 'Avg. CPI',
    'CPI trung bình: $0.22': 'Avg. CPI: $0.22',
    '↓ Giảm 14% nhờ AAA': '↓ Down 14% via AAA',
    'Tắt/Bật': 'Off/On',
    'Chiến dịch ⇅': 'Campaign ⇅',
    'Nhóm quảng cáo ⇅': 'Ad Set ⇅',
    'Quảng cáo ⇅': 'Ad ⇅',
    'Phân phối ⇅': 'Delivery ⇅',
    'Ngân sách ⇅': 'Budget ⇅',
    'Số tiền đã chi tiêu ⇅': 'Amount spent ⇅',
    'Người tiếp cận ⇅': 'Reach ⇅',
    'Lượt hiển thị ⇅': 'Impressions ⇅',
    'Kết quả (Installs) ⇅': 'Results (Installs) ⇅',
    'Chi phí / kết quả (CPI) ⇅': 'Cost per result (CPI) ⇅',
    'Sự kiện App ⇅': 'App Events ⇅',
    'Lượt cài đặt App': 'App Installs',
    'Cho mỗi lượt cài đặt...': 'Per app install...',
    'Tổng ngân sách': 'Total budget',
    'Tổng chi tiêu': 'Total spend',
    'Tài khoản Meta': 'Meta Account',
    'Tổng': 'Total',
    'Tổng Installs': 'Total Installs',
    'Về bảng Chiến dịch': 'Back to Campaigns',
    'UA App Studio Global (880893620967813) · Dữ liệu 7 ngày gần nhất': 'UA App Studio Global (880893620967813) · Last 7 days',
    'Tối ưu chuẩn Advantage+ App': 'Advantage+ App optimized',
    'Tổng chi tiêu 7 ngày': '7-Day Total Spend',
    'Tổng lượt cài đặt App': 'Total App Installs',
    'Trạng thái Học máy': 'Learning Status',
    'Đang hoạt động tốt': 'Performing well',
    'Khuyến nghị tối ưu hóa tài khoản': 'Account Optimization Recommendations',
    'Bật SKAdNetwork 4.0 cho ứng dụng iOS': 'Enable SKAdNetwork 4.0 for iOS Apps',
    'Kết nối Conversion Value Schema từ Adjust MMP để cải thiện đo lường ROAS D7 trên iOS 16+.': 'Connect Conversion Value Schema from Adjust MMP to improve D7 ROAS measurement on iOS 16+.',
    'Tự động hóa Vị trí quảng cáo Advantage+ (Reels + Audience Network)': 'Automate Advantage+ Placements (Reels + Audience Network)',
    'Ước tính giảm 18%–23% CPI bằng cách mở rộng nguồn tồn kho video dọc 9:16.': 'Estimated 18%–23% CPI reduction by expanding 9:16 vertical video inventory.',
    'Thông báo tài khoản quảng cáo': 'Ad Account Notifications',
    'Thông báo tài khoản': 'Account notifications',
    'Quảng cáo đã được phê duyệt': 'Ad Approved',
    'Quảng cáo "VID01_9x16_WaterEject165Hz" trong chiến dịch [AAA] US Tier 1 đã vượt qua kiểm duyệt và đang phân phối.': 'Ad "VID01_9x16_WaterEject165Hz" in campaign [AAA] US Tier 1 passed review and is now delivering.',
    'Đã duyệt': 'Approved',
    'Chiến dịch đã thoát giai đoạn Học máy (Learning Phase)': 'Campaign Exited Learning Phase',
    'Nhóm quảng cáo "US_Broad_18-55_Android10Plus" đã đạt đủ 50 lượt cài đặt ứng dụng trong tuần qua.': 'Ad set "US_Broad_18-55_Android10Plus" reached 50 app installs over the past 7 days.',
    'Hiệu suất': 'Performance',
    'Thanh toán tự động thành công': 'Automatic Payment Succeeded',
    'Hóa đơn 2,500,000 ₫ đã được thanh toán qua thẻ Visa •••• 4242. Ngưỡng thanh toán mới được nâng lên 2,622,177 ₫.': 'Invoice of 2,500,000 ₫ was paid via Visa •••• 4242. Billing threshold raised to 2,622,177 ₫.',
    'Thanh toán': 'Billing',
    'Phân rã số liệu theo Vị trí hiển thị (Placement) & Quốc gia (Country)': 'Performance breakdown by Placement & Country',
    'Vị trí hiển thị (Placement)': 'Placement',
    'Chi tiêu': 'Spend',
    'Hiển thị': 'Impressions',
    'Cài đặt App': 'App Installs',
    'Quản lý Đối tượng tùy chỉnh từ Meta SDK / MMP & Đối tượng tương tự (Lookalike)': 'Manage Custom Audiences from Meta SDK / MMP & Lookalike Audiences',
    '+ Tạo đối tượng mới': '+ Create audience',
    'Tên đối tượng': 'Audience Name',
    'Loại': 'Type',
    'Loại:': 'Type:',
    'Nguồn dữ liệu': 'Data Source',
    'Quy mô ước tính': 'Estimated Size',
    'Trạng thái': 'Status',
    'Đối tượng tùy chỉnh (App Activity)': 'Custom Audience (App Activity)',
    'Đối tượng tương tự (Lookalike)': 'Lookalike Audience',
    'Thanh toán ngay': 'Pay now',
    'Số dư hiện tại': 'Current balance',
    'Tự động trừ khi đạt ngưỡng': 'Charged automatically at threshold',
    'Ngưỡng thanh toán hiện tại': 'Current payment threshold',
    'Chu kỳ lập hóa đơn: Ngày 1 hàng tháng': 'Billing cycle: 1st of every month',
    'Phương thức thanh toán chính': 'Primary payment method',
    'Đang hoạt động · Hết hạn 08/2029': 'Active · Expires 08/2029',
    'Lịch sử giao dịch gần đây': 'Recent Transaction History',
    'Mã giao dịch': 'Transaction ID',
    'Ngày': 'Date',
    'Số tiền': 'Amount',
    'Phương thức': 'Payment Method',
    'Đã thanh toán': 'Paid',
    'Tên tài khoản quảng cáo': 'Ad account name',
    'ID tài khoản quảng cáo': 'Ad account ID',
    'Múi giờ báo cáo': 'Reporting time zone',
    'Đơn vị tiền tệ': 'Currency',
    'VND (₫) / Quy đổi USD': 'VND (₫) / USD Equivalent',
    'Kết nối Ứng dụng & Đối tác đo lường (MMP)': 'Connected Apps & MMP Partners',
    'Đang kết nối': 'Connected',
    'Tạo chiến dịch mới': 'Create new campaign',
    'Sử dụng chiến dịch có sẵn': 'Use existing campaign',
    'Cách mua (Buying Type)': 'Buying Type',
    'Cách mua': 'Buying Type',
    'Đấu giá mang lại sự lựa chọn, hiệu quả và tính linh hoạt cho chiến dịch App.': 'Auction offers more choice, efficiency, and flexibility for App campaigns.',
    'Đấu giá (Auction)': 'Auction',
    'Đặt trước (Reservation)': 'Reservation',
    'Chọn mục tiêu chiến dịch': 'Choose a campaign objective',
    'Mức độ nhận biết': 'Awareness',
    'Mức độ nhận biết (Awareness)': 'Awareness',
    'Awareness • Tiếp cận tối đa': 'Awareness • Maximum reach',
    'Lưu lượng truy cập': 'Traffic',
    'Lưu lượng truy cập (Traffic)': 'Traffic',
    'Traffic • Lượt nhấp liên kết': 'Traffic • Link clicks',
    'Lượt tương tác': 'Engagement',
    'Lượt tương tác (Engagement)': 'Engagement',
    'Engagement • Tin nhắn, Video views': 'Engagement • Messages, Video views',
    'Khách hàng tiềm năng': 'Leads',
    'Khách hàng tiềm năng (Leads)': 'Leads',
    'Leads • Biểu mẫu tức thì': 'Leads • Instant forms',
    'Quảng bá ứng dụng': 'App Promotion',
    'Quảng bá ứng dụng (App Promotion)': 'App Promotion',
    'App Promotion • Lượt cài đặt & Sự kiện App': 'App Promotion • Installs & App Events',
    'Doanh số': 'Sales',
    'Doanh số (Sales)': 'Sales',
    'Sales • Chuyển đổi, Doanh số danh mục': 'Sales • Conversions, Catalog sales',
    'Tìm những người mới có khả năng cao sẽ cài đặt ứng dụng di động của bạn từ Google Play / App Store và tiếp tục thực hiện hành động tạo doanh thu (IAP / IAA).': 'Find new people likely to install your mobile app from Google Play / App Store and drive revenue events (IAP / IAA).',
    'Hiển thị quảng cáo cho những người có khả năng nhớ đến ứng dụng hoặc thương hiệu của bạn nhất.': 'Show ads to people most likely to remember your app or brand.',
    'Đưa người dùng đến một đích đến như trang web, sự kiện Facebook hoặc liên kết tải app.': 'Send people to a destination like a website, Facebook event, or app store link.',
    'Thu hút thêm tin nhắn, lượt xem video, lượt tương tác với bài viết hoặc thích Trang.': 'Get more messages, video views, post engagement, or Page likes.',
    'Thu thập thông tin khách hàng tiềm năng qua biểu mẫu tức thì, tin nhắn hoặc cuộc gọi.': 'Collect leads via instant forms, messages, or calls.',
    'Tìm những người có khả năng mua sản phẩm hoặc dịch vụ của bạn qua chuyển đổi web hoặc danh mục.': 'Find people likely to purchase your product or service via web conversions or catalog.',
    'Phù hợp với:': 'Good for:',
    '✓ Lượt cài đặt ứng dụng (MAI)': '✓ Mobile App Installs (MAI)',
    '✓ Sự kiện trong ứng dụng (AEO)': '✓ App Event Optimization (AEO)',
    '✓ Tối ưu giá trị (VO / tROAS)': '✓ Value Optimization (VO / tROAS)',
    'Chọn thiết lập chiến dịch ứng dụng:': 'Choose app campaign setup:',
    '⚡ Chiến dịch ứng dụng Advantage+ (AAA)': '⚡ Advantage+ App Campaign (AAA)',
    'Đề xuất': 'Recommended',
    'Tự động hóa phân phối & đối tượng bằng AI, giảm trung bình 18–25% CPI.': 'AI-automated delivery & audience targeting, lowering CPI by 18–25% on average.',
    'Chiến dịch ứng dụng thủ công (Manual App Ads)': 'Manual App Campaign',
    'Toàn quyền tùy chỉnh nhóm quảng cáo, hệ điều hành, Wi-Fi, tệp Lookalike & vị trí.': 'Full manual control over ad sets, OS versions, Wi-Fi, Lookalikes & placements.',
    'Đặt tên cho chiến dịch của bạn (Không bắt buộc)': 'Name your campaign (Optional)',
    'Mục tiêu Quảng bá ứng dụng hỗ trợ kết nối Meta SDK & MMP (Adjust / AppsFlyer).': 'App Promotion supports Meta SDK & MMP (Adjust / AppsFlyer) attribution.',
    'Google Play • MAI • $100/ngày': 'Google Play • MAI • $100/day',
    'Cấu trúc chuẩn UA App': 'Standard App UA Structure',
    '1 Chiến dịch AAA ➔ 1 Nhóm QC Broad ➔ 3 Creative Video dọc 9:16 khác hook để Meta AI tự tối ưu.': '1 AAA Campaign ➔ 1 Broad Ad Set ➔ 3 Vertical 9:16 Video Hooks for Meta AI optimization.',
    '+ Nhân bản thêm Quảng cáo': '+ Duplicate Ad',
    '1 Nhóm quảng cáo': '1 Ad Set',
    '1 Quảng cáo': '1 Ad',
    '👁️ Xem lại': '👁️ Review',
    'Tên chiến dịch': 'Campaign name',
    'Tạo mẫu': 'Create template',
    'Chi tiết chiến dịch': 'Campaign details',
    'Mục tiêu chiến dịch ⓘ': 'Campaign objective ⓘ',
    'Hạng mục quảng cáo đặc biệt (Special Ad Categories)': 'Special Ad Categories',
    'Không khai báo hạng mục nào (Chuẩn cho Mobile App / Game)': 'No categories declared (Standard for Mobile Apps / Games)',
    'Tín dụng / Tài chính (Fintech App)': 'Credit / Financial (Fintech App)',
    'Việc làm / Tuyển dụng': 'Employment / Recruiting',
    '🍎 Chiến dịch iOS 14+ (SKAdNetwork / SKAN 4.0)': '🍎 iOS 14+ Campaign (SKAdNetwork / SKAN 4.0)',
    'Bật nếu chạy quảng cáo cho iOS App Store (giới hạn 9 chiến dịch SKAN/App ID, tối đa 5 nhóm QC/chiến dịch).': 'Enable for iOS App Store apps (limit 9 SKAN campaigns/App ID, max 5 ad sets/campaign).',
    'Hiển thị thêm lựa chọn ▾': 'Show more options ▾',
    'Giới hạn chi tiêu chiến dịch (Không bắt buộc)': 'Campaign spending limit (Optional)',
    'Ngân sách': 'Budget',
    'Ngân sách:': 'Budget:',
    'Chiến lược ngân sách ⓘ': 'Budget strategy ⓘ',
    'Ngân sách chiến dịch Advantage+ (CBO — Phân bổ tự động)': 'Advantage+ Campaign Budget (CBO — Auto-allocation)',
    'Ngân sách nhóm quảng cáo (ABO — Tự chia từng Ad Set)': 'Ad Set Budget (ABO — Manual per Ad Set)',
    'Ngân sách ⓘ': 'Budget ⓘ',
    'Ngân sách hàng ngày': 'Daily budget',
    'Ngân sách trọn đời': 'Lifetime budget',
    'Chúng tôi sẽ chi tiêu khoảng': 'We will spend approximately',
    '. Mức chi tiêu hàng ngày tối đa là': '. Maximum daily spend is',
    'và mức chi tiêu hàng tuần tối đa là': 'and maximum weekly spend is',
    'Chiến lược giá thầu cho chiến dịch ⓘ': 'Campaign bid strategy ⓘ',
    'Khối lượng cao nhất (Highest Volume — Tối đa lượt cài đặt)': 'Highest Volume (Maximize app installs)',
    'Mục tiêu chi phí trên mỗi kết quả (Cost per Result Goal)': 'Cost per Result Goal',
    'Giới hạn giá thầu (Bid Cap — Kiểm soát CPI tối đa)': 'Bid Cap (Strict max CPI control)',
    'Mục tiêu ROAS (Minimum ROAS Goal — Chỉ cho VO)': 'ROAS Goal (Minimum ROAS — VO only)',
    'Thử nghiệm các phiên bản Video Creative hoặc đối tượng để tránh chồng chéo đấu giá.': 'Test Video Creative or audience variants cleanly without auction overlap.',
    'Tiếp theo (Nhóm quảng cáo) →': 'Next (Ad Set) →',
    'Đề xuất về chiến dịch': 'Campaign Recommendation',
    'Bạn có thể giảm 23% CPI khi bật Vị trí quảng cáo Advantage+ (gồm Instagram Reels & Audience Network)': 'Lower CPI by up to 23% with Advantage+ Placements (Instagram Reels & Audience Network)',
    'Kết hợp Reels 9:16 và Audience Network Rewarded Video giúp Meta AI tìm thêm nguồn cài đặt giá rẻ cho Mobile App.': 'Combining 9:16 Reels and Audience Network Rewarded Video unlocks lower-cost mobile app installs.',
    'Xem trong nhóm quảng cáo': 'View in Ad Set',
    '💡 Chuẩn học máy Meta App (Learning Phase):': '💡 Meta App Learning Phase Standard:',
    'Cần đạt': 'Requires',
    '50 lượt tối ưu / tuần': '50 optimization events / week',
    '. Nếu tối ưu Install ($0.25 CPI) cần tối thiểu ~$15–20/ngày; nếu tối ưu Purchase AEO ($5 CPA) cần tối thiểu ~$40/ngày.': '. For Install ($0.25 CPI) set at least ~$15–20/day; for Purchase AEO ($5 CPA) set at least ~$40/day.',
    'Tên nhóm quảng cáo': 'Ad set name',
    'Ứng dụng (App)': 'App',
    'Cửa hàng ứng dụng (App Store)': 'App Store',
    'Chọn ứng dụng cần quảng bá': 'Select app to promote',
    'Sự kiện hoạt động bình thường': 'Events active & firing normally',
    'Mục tiêu hiệu quả & Tối ưu hóa phân phối': 'Performance Goal & Delivery Optimization',
    'Mục tiêu hiệu quả (Performance Goal) ⓘ': 'Performance Goal ⓘ',
    'Tối đa hóa số lượt cài đặt ứng dụng (MAI)': 'Maximize number of app installs (MAI)',
    'Tối đa hóa số sự kiện trong ứng dụng (AEO)': 'Maximize number of app events (AEO)',
    'Tối đa hóa giá trị chuyển đổi (VO / ROAS)': 'Maximize value of conversions (VO / ROAS)',
    'Sự kiện ứng dụng (In-App Event)': 'In-App Event',
    'Tutorial Completion (Hoàn tất hướng dẫn)': 'Tutorial Completion',
    'Purchase (Mua gói IAP / Subscription)': 'Purchase (IAP / Subscription)',
    'Ad Impression (Xem quảng cáo IAA AdMob)': 'Ad Impression (IAA AdMob Revenue)',
    'Start Trial (Bắt đầu dùng thử 3 ngày)': 'Start Trial (3-Day Free Trial)',
    'Kiểm soát chi phí trên mỗi kết quả (Tùy chọn)': 'Cost per result control (Optional)',
    'Cài đặt phân bổ (Attribution Setting) ⓘ': 'Attribution Setting ⓘ',
    '1 ngày sau khi nhấp hoặc xem (Chuẩn App Install)': '1-day click or view (App Install Standard)',
    '7 ngày sau khi nhấp hoặc 1 ngày sau khi xem (Chuẩn AEO/VO)': '7-day click or 1-day view (AEO/VO Standard)',
    '1 ngày sau khi nhấp (Chỉ Click-through)': '1-day click (Click-through only)',
    'Lịch chạy': 'Schedule',
    'Ngày bắt đầu': 'Start date',
    'Giờ bắt đầu (GMT+7)': 'Start time (GMT+7)',
    'Đặt ngày kết thúc': 'Set an end date',
    'Đối tượng (Audience)': 'Audience',
    '✨ Advantage+ đang bật': '✨ Advantage+ On',
    '⚙️ Thủ công': '⚙️ Manual',
    'Vị trí địa lý (Locations) — Chọn khu vực Tier 1/2/3': 'Locations — Select Tier 1 / 2 / 3 Regions',
    '🇺🇸 Hoa Kỳ (US) & Tier 1 (UK, CA, AU) — ARPU & eCPM cao nhất': '🇺🇸 United States & Tier 1 (UK, CA, AU) — Highest ARPU & eCPM',
    '🇺🇸 Chỉ Hoa Kỳ (United States)': '🇺🇸 United States Only',
    '🇧🇷 Brazil, Mexico, Poland (Tier 2 — Volume lớn, CPI rẻ)': '🇧🇷 Brazil, Mexico, Poland (Tier 2 — High Volume, Low CPI)',
    '🇻🇳 Đông Nam Á (Việt Nam, Philippines, Indonesia, Thái Lan)': '🇻🇳 Southeast Asia (Vietnam, Philippines, Indonesia, Thailand)',
    '🌍 Toàn cầu (Worldwide — Loại trừ Ấn Độ & Nga)': '🌍 Worldwide (Excluding India & Russia)',
    'Độ tuổi': 'Age',
    '25 – 54 (Sức mua cao)': '25 – 54 (High purchasing power)',
    'Giới tính': 'Gender',
    'Tất cả giới tính': 'All genders',
    'Nữ': 'Female',
    'Nam': 'Male',
    'Ngôn ngữ': 'Languages',
    'Tiếng Anh (Tất cả)': 'English (All)',
    'Tất cả ngôn ngữ': 'All languages',
    'Tiếng Việt': 'Vietnamese',
    '📱 Thiết bị di động & Hệ điều hành cụ thể (App Targeting)': '📱 Specific Mobile Devices & OS Versions (App Targeting)',
    'Phiên bản hệ điều hành tối thiểu': 'Minimum OS Version',
    'Android 10.0 trở lên (Khuyên dùng)': 'Android 10.0+ (Recommended)',
    'Android 12.0 trở lên (Máy đời mới)': 'Android 12.0+ (Modern devices)',
    'iOS 15.0 trở lên (iPhone)': 'iOS 15.0+ (iPhone)',
    'Tất cả phiên bản': 'All versions',
    'Đối tượng tùy chỉnh & Loại trừ': 'Custom Audiences & Exclusions',
    'Loại trừ: Người đã cài App (180 ngày qua)': 'Exclude: Existing App Users (Last 180 days)',
    'LAL 1% Top Payers D7 + Loại trừ đã cài': 'LAL 1% Top D7 Payers + Exclude Installed',
    'Không sử dụng đối tượng tùy chỉnh (Broad 100%)': 'No Custom Audience (100% Broad)',
    'Chỉ phân phối khi thiết bị kết nối': 'Deliver only when connected to',
    '(Khuyên dùng cho App/Game dung lượng >150MB)': '(Recommended for Apps/Games >150MB)',
    'Vị trí quảng cáo (Placements)': 'Placements',
    'Vị trí quảng cáo Advantage+ (Khuyên dùng)': 'Advantage+ Placements (Recommended)',
    'Tối đa hóa ngân sách trên Facebook Feed, Instagram Reels, Stories và Audience Network Rewarded Video.': 'Maximize budget across Facebook Feed, Instagram Reels, Stories & Audience Network Rewarded Video.',
    'Vị trí quảng cáo thủ công (Manual Placements)': 'Manual Placements',
    'Tự chọn nền tảng và vị trí hiển thị cụ thể.': 'Manually choose specific platforms and ad placements.',
    '← Quay lại (Chiến dịch)': '← Back (Campaign)',
    'Tiếp theo (Quảng cáo & Creative) →': 'Next (Ad & Creative) →',
    'Quy mô đối tượng ước tính ⓘ': 'Estimated Audience Size ⓘ',
    'Cụ thể': 'Specific',
    'Rộng vừa đủ (Chuẩn AAA)': 'Balanced Broad (AAA Ideal)',
    'Quá rộng': 'Too broad',
    'Số liệu ước tính cập nhật động theo vị trí địa lý, độ tuổi, giới tính, hệ điều hành và kết nối Wi-Fi bạn chọn.': 'Estimates update dynamically based on your selected geo, age, gender, OS, and Wi-Fi filters.',
    'Kết quả ước tính hàng ngày ⓘ': 'Estimated Daily Results ⓘ',
    'Người tiếp cận (Reach)': 'Reach',
    'Lượt cài đặt ứng dụng (Installs)': 'App Installs',
    '285 – 460 / ngày': '285 – 460 / day',
    'Dự báo CPI trung bình:': 'Projected Avg. CPI:',
    'Tên quảng cáo': 'Ad name',
    'Tên quảng cáo (Creative)': 'Ad Name (Creative)',
    'Quảng cáo hợp tác (Partnership Ads)': 'Partnership Ads',
    'Chạy quảng cáo App trực tiếp dưới danh tính nhà sáng tạo nội dung (UGC Creator / KOL).': 'Run App ads directly under a UGC Creator or KOL identity.',
    'Danh tính (Identity)': 'Identity',
    'Tài khoản Instagram': 'Instagram Account',
    'Sử dụng Trang đã chọn': 'Use selected Page',
    'Nội dung quảng cáo (Ad Creative)': 'Ad Creative',
    'Định dạng (Format)': 'Format',
    '🎬 1 Video / Ảnh': '🎬 Single Video / Image',
    '🖼️ Quay vòng': '🖼️ Carousel',
    'File phương tiện (Creative Preset 9:16 & 1:1)': 'Media File (9:16 & 1:1 Creative Presets)',
    '🎬 Video 9:16: Sóng Âm 165Hz Đẩy Nước Khỏi Loa (Hook 3s)': '🎬 9:16 Video: 165Hz Soundwave Water Eject (3s Hook)',
    '🎬 Video 9:16: Split-Screen So Sánh Loa Trước & Sau Hút Nước': '🎬 9:16 Video: Split-Screen Speaker Before & After Demo',
    '🎬 Video 1:1: Hoạt Họa 3D Thổi Bay Bụi Bẩn Màng Loa': '🎬 1:1 Video: 3D Animation Speaker Dust Cleaner',
    'Văn bản chính (Primary Text)': 'Primary Text',
    'Loa điện thoại bị rè do rơi xuống nước? 💦 Bật ngay tần số âm thanh 165Hz siêu mạnh để đẩy toàn bộ giọt nước ra ngoài sau 30 giây! Tải miễn phí ngay.': 'Muffled phone speaker after water damage? 💦 Play a 165Hz sonic pulse to eject every drop in 30 seconds! Download free now.',
    'Loa điện thoại bị rè do rơi xuống nước? 💦 Bật ngay tần số âm thanh 165Hz siêu mạnh để đẩy toàn bộ giọt nước ra ngoài sau 30 giây!': 'Muffled phone speaker after water damage? 💦 Play a 165Hz sonic pulse to eject water in 30 seconds!',
    'Loa điện thoại bị rè do rơi xuống nước? 💦 Bật ngay tần số âm thanh 165Hz!': 'Muffled phone speaker from water? 💦 Play our 165Hz sonic wave now!',
    'Đẩy Nước Khỏi Loa Trong 30s 🔊': 'Eject Speaker Water in 30s 🔊',
    'Nghe thử sự khác biệt trước & sau khi hút nước! Loa rè rè chuyển thành âm thanh cực trong trong 1 chạm. Hơn 5 triệu lượt tải trên Play Store.': 'Hear the before & after difference! Turn muffled audio crystal clear in 1 tap. Over 5M+ downloads on Play Store.',
    'Khắc Phục Loa Rè Ngay Tại Nhà ⚡': 'Fix Muffled Speakers at Home ⚡',
    'Màng loa dính bụi lâu ngày làm âm lượng giảm 50%? Sóng âm rung tự động thổi bay từng hạt bụi bẩn bám dính. Trải nghiệm miễn phí ngay!': 'Dusty speaker lowering your volume by 50%? Automatic vibration frequencies clear every speck of dust. Try free today!',
    'Thổi Bay Bụi Bẩn Màng Loa 💨': 'Clear Speaker Dust Instantly 💨',
    'Tiêu đề (Headline)': 'Headline',
    'Kêu gọi hành động (CTA)': 'Call to Action (CTA)',
    'Kêu gọi hành động (CTA):': 'Call to Action (CTA):',
    'học hỏi': 'learning',
    'Bạn đã áp dụng biến thể thắng này rồi!': 'You already applied this winning variant!',
    '🎉 CHÚC MỪNG: Bạn đã áp dụng biến thể thắng thành công! Tỷ lệ chuyển đổi trang cửa hàng chính thức tăng lên 30.0% (+20% chuyển đổi). Bạn được cộng +150 XP!': '🎉 CONGRATS: Winning variant applied! Store conversion rate increased to 30.0% (+20% lift). You earned +150 XP!',
    '🎉 CHÚC MỪNG: Bạn đã áp dụng biến thể thắng thành công! Tỷ lệ chuyển đổi trang cửa hàng chính thức tăng lên 30.0% (+20%). Bạn được cộng +150 XP!': '🎉 CONGRATS: Winning variant applied! Store conversion rate increased to 30.0% (+20% lift). You earned +150 XP!',
    'Điện thoại rơi vào bồn nước, loa bị rè tậm tịt chói tai': 'Phone drops into water sink, speaker sounds muffled and distorted',
    'Điện thoại rơi vào bồn nước, loa bị rè tậm tịt': 'Phone drops into water sink, speaker sounds muffled',
    'Củ sạc bốc khói:': 'Overheating charger smoke:',
    'Soi đèn vào màn hình thấy vết bóng mờ logo TikTok': 'Shining flashlight on screen reveals TikTok burn-in ghosting',
    'Tuyệt vời! Ngân sách $100.00/ngày đạt': 'Excellent! Daily budget $100.00/day reaches',
    '($0.80), vượt xa ngưỡng tối thiểu 50x ($40.00/ngày) để máy học Google đạt ~875 cài đặt/tuần và thoát Learning Phase nhanh chóng.': '($0.80), well above the 50× minimum ($40.00/day) so Google ML gets ~875 installs/week and exits Learning Phase fast.',
    'Cài đặt ngay (Install Now)': 'Install Now',
    'Tải xuống (Download)': 'Download',
    'Chơi trò chơi (Play Game)': 'Play Game',
    'Sử dụng ứng dụng (Use App)': 'Use App',
    '✨ Cải thiện nội dung Advantage+ Creative (5/5)': '✨ Advantage+ Creative Enhancements (5/5)',
    'Đã bật tự động': 'Auto-enabled',
    'Đích đến & Theo dõi (Destination & Tracking)': 'Destination & Tracking',
    'Liên kết sâu (Deferred Deep Link — Tùy chọn)': 'Deferred Deep Link (Optional)',
    'Sự kiện trong ứng dụng (App Events — Meta SDK & Adjust MMP ✓)': 'App Events (Meta SDK & Adjust MMP ✓)',
    'Tham số URL (URL Parameters — Chuẩn Dynamic Macros)': 'URL Parameters (Dynamic Macros)',
    '← Quay lại (Nhóm quảng cáo)': '← Back (Ad Set)',
    '🚀 Đăng (Publish)': '🚀 Publish',
    'Xem trước quảng cáo': 'Ad Preview',
    'Đích đến (Store)': 'Destination (Store)',
    'Bảng tin Facebook': 'Facebook Feed',
    'Được tài trợ · 🌍': 'Sponsored · 🌍',
    'Được tài trợ': 'Sponsored',
    'Cài đặt ngay': 'Install Now',
    'Cài đặt': 'Install',
    'Tải xuống': 'Download',
    'Tải Ngay': 'Download Now',
    'Trang đích Google Play Store khi người dùng nhấn CTA': 'Google Play Store landing page after CTA tap',
    'Utility Studio Global • Chứa quảng cáo • Mua hàng trong ứng dụng': 'Utility Studio Global • Contains ads • In-app purchases',
    '4.8 ★ (125K đánh giá) · 28 MB · 5 Tr+ lượt tải xuống': '4.8 ★ (125K reviews) · 28 MB · 5M+ downloads',
    'Xem lại cấu hình trước khi đăng (3 Cấp độ)': 'Review Configuration Before Publishing (3 Levels)',
    'Hệ thống đã kiểm tra 0 lỗi chặn. Chiến dịch sẵn sàng xuất bản.': 'Pre-flight scan passed with 0 blocking errors. Ready to publish.',
    '✓ 0 Lỗi • Sẵn sàng': '✓ 0 Errors • Ready',
    '📁 1. Chiến dịch': '📁 1. Campaign',
    'Tên:': 'Name:',
    'Mục tiêu:': 'Objective:',
    '⊞ 2. Nhóm quảng cáo': '⊞ 2. Ad Set',
    'Ứng dụng:': 'App:',
    'Tối ưu hóa:': 'Optimization:',
    '📄 3. Quảng cáo': '📄 3. Ad',
    'Theo dõi:': 'Tracking:',
    'Đã lưu tất cả thay đổi bản nháp': 'All draft changes saved',
    'Đang lưu bản nháp...': 'Saving draft...',
    'Đang đăng (1/3... 2/3... 3/3)...': 'Publishing (1/3... 2/3... 3/3)...',
    'Tìm kiếm để lọc theo: tên, ID hoặc số liệu': 'Search & filter by name, ID, or metrics',
    'Đóng trình chỉnh sửa': 'Close editor',
    'Xem lại & Kiểm tra lỗi': 'Review & Check Errors',
    'Đổi mục tiêu chiến dịch': 'Change campaign objective',
    'Tạo thêm nhóm quảng cáo': 'Add another ad set',
    'Nhân bản quảng cáo': 'Duplicate ad',
    'Ví dụ: 5000 USD': 'e.g. 5000 USD',
    'Để trống nếu dùng Auto Highest Volume': 'Leave blank for Auto Highest Volume',
    'Bật: Đang phân phối': 'On: Delivering',
    'Tắt: Đã tạm dừng': 'Off: Paused',
    'Nhóm 01: US Tier 1 (Age 18-45) • Advantage+ Placements': 'Ad Set 01: US Tier 1 (Age 18-45) • Advantage+ Placements',
    'Nhóm 02: UK & CA Lookalike 2% Purchasers': 'Ad Set 02: UK & CA Lookalike 2% Purchasers',
    'Nhóm 03: Brazil Broad • Low Cost Cap $0.15': 'Ad Set 03: Brazil Broad • Low Cost Cap $0.15',
    'Creative 01: Video Reels 9:16 Sóng Âm Tần Số 165Hz ASMR': 'Creative 01: 9:16 Reels Video 165Hz ASMR Soundwave',
    'Creative 02: Split-Screen So Sánh Loa Rè Trước & Sau': 'Creative 02: Split-Screen Before & After Speaker Demo',
    'Creative 03: Ảnh 1:1 Thổi Bụi Bẩn Bám Màng Loa': 'Creative 03: 1:1 Image Speaker Dust Cleaner',
    '🔄 Bảng chiến dịch Meta Ads Manager đã được đồng bộ với máy chủ Meta!': '🔄 Meta Ads Manager campaign table synced with Meta servers!',
    'Bạn có chắc chắn muốn bỏ tất cả bản nháp chưa đăng?': 'Are you sure you want to discard all unpublished drafts?',
    '🗑️ Đã xóa các thay đổi nháp.': '🗑️ Draft changes discarded.',
    'Vui lòng tích chọn ít nhất 1 dòng để nhân bản!': 'Please select at least 1 row to duplicate!',
    '✅ Đã áp dụng Vị trí quảng cáo Advantage+ (Instagram Reels + Facebook Feed + Audience Network) — dự kiến tối ưu giảm ~23% CPI!': '✅ Advantage+ Placements applied (Instagram Reels + Facebook Feed + Audience Network) — estimated ~23% CPI reduction!',

    // === GOOGLE ADS CONSOLE ===
    'Chiến dịch mới • Google App Campaigns': 'New Campaign • Google App Campaigns',
    'Firebase & Google Play Auto-Tracking: Đã liên kết': 'Firebase & Google Play Auto-Tracking: Linked',
    'Tiến trình tạo chiến dịch': 'Campaign Setup Progress',
    'Mục tiêu & Ứng dụng': 'Objective & App',
    'ACi / ACe / Chọn App': 'ACi / ACe / Select App',
    'Cài đặt chiến dịch': 'Campaign Settings',
    'Cài đặt chiến dịch (Campaign Settings)': 'Campaign Settings',
    'Vị trí, Ngôn ngữ, Ngày chạy': 'Locations, Languages, Dates',
    'Ngân sách & Đặt giá thầu': 'Budget & Bidding',
    'Ngân sách và Đặt giá thầu (Budget & Bidding)': 'Budget & Bidding',
    'Nhóm quảng cáo & Tài sản': 'Ad Group & Assets',
    'Nhóm quảng cáo & Tài sản (Asset Group)': 'Ad Group & Asset Group',
    'Xem lại & Xuất bản': 'Review & Publish',
    'Kiểm tra lỗi & Xuất bản': 'Pre-flight Check & Publish',
    'Tóm tắt nhanh': 'Quick Summary',
    'Giá thầu:': 'Bidding:',
    'Độ mạnh QC:': 'Ad Strength:',
    'Rất tốt': 'Excellent',
    'Tốt': 'Good',
    'Trung bình': 'Average',
    'RẤT TỐT (EXCELLENT)': 'EXCELLENT',
    'TỐT (GOOD)': 'GOOD',
    'TRUNG BÌNH (AVERAGE)': 'AVERAGE',
    'KÉM (POOR)': 'POOR',
    'Rất tốt (100%)': 'Excellent (100%)',
    'Tốt (82%)': 'Good (82%)',
    'Chọn mục tiêu của bạn': 'Choose your objective',
    'Chọn mục tiêu để tùy chỉnh chiến dịch cho phù hợp với tăng trưởng ứng dụng di động.': 'Select an objective to tailor your campaign for mobile app growth.',
    '🛒 Doanh số': '🛒 Sales',
    'Thúc đẩy bán hàng trực tuyến, tại cửa hàng.': 'Drive sales online or in-store.',
    '📋 Khách hàng tiềm năng': '📋 Leads',
    'Thu hút khách hàng điền biểu mẫu.': 'Encourage customers to submit lead forms.',
    '🌐 Lưu lượng trang web': '🌐 Website traffic',
    'Đưa người dùng truy cập website.': 'Get the right people to visit your website.',
    '📢 Nhận biết & Tiếp cận': '📢 Awareness & reach',
    'Phủ sóng thương hiệu rộng rãi.': 'Reach a broad audience and build brand awareness.',
    '📲 Quảng bá ứng dụng (App promotion)': '📲 App promotion',
    'Tăng số lượt cài đặt, lượt tương tác và đăng ký trước cho ứng dụng Android / iOS trên Google Search, Google Play, YouTube, Discover và mạng AdMob.': 'Get more installs, engagement, and pre-registrations for Android / iOS apps across Google Search, Google Play, YouTube, Discover, and AdMob.',
    '🏬 Lượt ghé cửa hàng': '🏬 Local store visits',
    'Thúc đẩy ghé thăm cửa hàng địa phương.': 'Drive visits to physical local stores.',
    '⚙️ Không cần hướng dẫn': '⚙️ Create without guidance',
    'Tự chọn loại chiến dịch thủ công.': 'Choose a campaign type manually.',
    'Chọn loại phụ của chiến dịch (Campaign Subtype)': 'Select Campaign Subtype',
    'Lượt cài đặt ứng dụng (ACi)': 'App installs (ACi)',
    'Thu hút người dùng mới tải ứng dụng lần đầu. Phổ biến nhất cho Scale UA.': 'Get new users to install your app. Most popular for scaling UA.',
    'Tương tác ứng dụng (ACe)': 'App engagement (ACe)',
    'Retargeting người dùng đã cài app quay lại mua gói IAP hoặc chơi tiếp.': 'Re-engage existing users to complete IAP purchases or key actions.',
    'Đăng ký trước (ACpre)': 'App pre-registration (ACpre)',
    'Chỉ dành cho Android Google Play trước ngày ra mắt chính thức.': 'Android Google Play only — build hype before official launch.',
    'Chọn nền tảng của ứng dụng di động': 'Select mobile app platform',
    'Tìm kiếm ứng dụng (Tên ứng dụng hoặc Package ID):': 'Look up your app (App name or Package ID):',
    '✓ Firebase GA4 + Play Store Auto-installs đã kết nối': '✓ Firebase GA4 + Play Store Auto-installs connected',
    'Thiết lập tên chiến dịch, vị trí địa lý, tùy chọn hiện diện và ngôn ngữ mục tiêu.': 'Configure campaign name, geo targeting, presence options, and target languages.',
    '✨ Tự tạo tên chuẩn UA': '✨ Auto-generate UA Name',
    'Vị trí địa lý (Locations)': 'Locations',
    'Tất cả các quốc gia và vùng lãnh thổ (Worldwide)': 'All countries and territories (Worldwide)',
    '🇺🇸 Hoa Kỳ (United States — Tier 1 ARPU cao nhất)': '🇺🇸 United States (Tier 1 — Highest ARPU)',
    '🌐 Nhóm Tier 1 (Hoa Kỳ, Vương quốc Anh, Canada, Úc, Đức)': '🌐 Tier 1 Cluster (US, UK, CA, AU, DE)',
    'Tùy chọn vị trí nâng cao (Location Options — Cực kỳ quan trọng!):': 'Advanced Location Options (Critical for UA!):',
    'Sự hiện diện hoặc mối quan tâm (Mặc định của Google)': 'Presence or interest (Google Default)',
    'Người ở, thường xuyên ở hoặc thể hiện sự quan tâm đến vị trí mục tiêu (dễ lẫn traffic ngoài quốc gia).': 'People in, regularly in, or showing interest in your target locations (can leak cross-border traffic).',
    'Sự hiện diện (Presence Only)': 'Presence Only',
    'Chuẩn Senior UA': 'Senior UA Standard',
    'Chỉ nhắm mục tiêu người thực sự ở hoặc thường xuyên ở tại quốc gia mục tiêu, chống đốt tiền vào traffic rác Tier 3.': 'Target only people physically in or regularly in your target geo — prevents Tier-3 traffic bleed.',
    'Ngôn ngữ (Languages)': 'Languages',
    'Tiếng Anh (English)': 'English',
    'Tất cả ngôn ngữ (All languages)': 'All languages',
    'Tiếng Việt (Vietnamese)': 'Vietnamese',
    'Tiếng Tây Ban Nha & Bồ Đào Nha (LATAM)': 'Spanish & Portuguese (LATAM)',
    'Lưu ý: Google App Ads không tự dịch tiêu đề/mô tả; ngôn ngữ Asset phải khớp ngôn ngữ mục tiêu.': 'Note: Google App Ads does not auto-translate headlines/descriptions; match asset language to target users.',
    'Ngày bắt đầu & kết thúc': 'Start & end dates',
    'Không đặt ngày kết thúc': 'No end date',
    'Chọn chiến lược tối ưu Google App Campaigns (AC 1.0 / 1.5 / 2.0 / 3.0 tROAS) và thiết lập ngân sách chuẩn máy học.': 'Select your Google App Campaigns bidding tier (AC 1.0 / 1.5 / 2.0 / 3.0 tROAS) and ML-safe budget.',
    'Đặt ngân sách trung bình hàng ngày (Average Daily Budget)': 'Set your average daily budget',
    'USD/ngày': 'USD/day',
    'Trong một tháng, bạn sẽ không trả nhiều hơn ngân sách hàng ngày nhân với 30,4 ngày (': 'Monthly spend will never exceed your daily budget × 30.4 days (',
    '). Một số ngày có thể chi tối đa gấp 2 lần ngân sách ngày.': '). Some days may spend up to 2× your daily budget.',
    'Đặt giá thầu — Bạn muốn tập trung vào điều gì?': 'Bidding — What do you want to focus on?',
    'Trọng tâm tối ưu hóa (Bidding Focus):': 'Bidding Focus:',
    'AC 1.0 • Khối lượng cài đặt — Tất cả người dùng (Target CPI)': 'AC 1.0 • Install Volume — All Users (Target CPI)',
    'AC 1.5 • Khối lượng cài đặt — Người dễ thực hiện hành động (tCPI)': 'AC 1.5 • Install Volume — Users Likely to Act (tCPI)',
    'AC 2.0 • Hành động trong ứng dụng (Target CPA)': 'AC 2.0 • In-App Actions (Target CPA)',
    'AC 3.0 • Giá trị hành động trong ứng dụng (Target ROAS %)': 'AC 3.0 • In-App Action Value (Target ROAS %)',
    'Sự kiện chuyển đổi Firebase / MMP:': 'Firebase / MMP Conversion Event:',
    'first_open (Cài đặt ứng dụng)': 'first_open (App Install)',
    'tutorial_complete (Hoàn tất hướng dẫn)': 'tutorial_complete (Tutorial Complete)',
    'in_app_purchase (Mua gói IAP / Subscription)': 'in_app_purchase (IAP / Subscription)',
    'ad_impression (Doanh thu quảng cáo AdMob IAA)': 'ad_impression (AdMob IAA Ad Revenue)',
    'Chi phí mục tiêu cho mỗi lượt cài đặt (Target CPI — USD):': 'Target Cost per Install (Target CPI — USD):',
    'Target CPI cho người dùng có khả năng thực hiện sự kiện (AC 1.5):': 'Target CPI for Action-Likely Users (AC 1.5):',
    'Chi phí mục tiêu cho mỗi hành động trong ứng dụng (Target CPA — USD):': 'Target Cost per In-App Action (Target CPA — USD):',
    'Lợi tức mục tiêu trên chi tiêu quảng cáo (Target ROAS — %):': 'Target Return on Ad Spend (Target ROAS — %):',
    'Cửa sổ chuyển đổi (Conversion Window):': 'Conversion Window:',
    '7 ngày (Khuyên dùng cho tCPI / tROAS D7)': '7 days (Recommended for tCPI / D7 tROAS)',
    '30 ngày (Mặc định cho hành động dài hạn)': '30 days (Default for long-tail events)',
    'Thước đo an toàn máy học Google Ads (Quy tắc 50x Target CPI):': 'Google Ads ML Safety Gauge (50× Target CPI Rule):',
    'Kiểm tra điều kiện Google tROAS (AC 3.0):': 'Google tROAS (AC 3.0) Eligibility Check:',
    'Tỷ lệ ngân sách an toàn:': 'Budget safety ratio:',
    'CẢNH BÁO HỌC MÁY GOOGLE:': 'GOOGLE ML WARNING:',
    'Cung cấp đủ văn bản, hình ảnh, video & HTML5 để Google AI tự kết hợp tối ưu trên 5 mạng hiển thị.': 'Provide text, images, videos & HTML5 playables so Google AI optimizes combinations across all 5 placements.',
    'Độ mạnh quảng cáo (Ad Strength)': 'Ad Strength',
    'Độ mạnh quảng cáo': 'Ad strength',
    '✓ 5 Tiêu đề': '✓ 5 Headlines',
    '✓ 5 Mô tả': '✓ 5 Descriptions',
    '✓ Ảnh': '✓ Images',
    'Tên nhóm quảng cáo (Ad Group Name)': 'Ad Group Name',
    'Tiêu đề (Headlines — Tối đa 5 dòng, 30 ký tự)': 'Headlines (Up to 5 lines, max 30 chars)',
    'Mô tả (Descriptions — Tối đa 5 dòng, 90 ký tự)': 'Descriptions (Up to 5 lines, max 90 chars)',
    'Tài sản đa phương tiện (Hình ảnh • Video YouTube • HTML5 Playable)': 'Rich Media Assets (Images • YouTube Videos • HTML5 Playables)',
    'Hình ảnh (Tối đa 20 ảnh — Đủ 3 tỷ lệ chuẩn Google App):': 'Images (Up to 20 images — Complete 3 Google App ratios):',
    'Video dọc YouTube Shorts (9:16 — AdMob & Shorts):': 'Vertical YouTube Shorts Video (9:16 — AdMob & Shorts):',
    '🎮 Tệp HTML5 / Playable Ad (.zip — Tối ưu AdMob Rewarded)': '🎮 HTML5 / Playable Ad (.zip — AdMob Rewarded)',
    'playable_water_eject_interactive.zip (2.4 MB • Đạt chuẩn Google Ads HTML5 Validator)': 'playable_water_eject_interactive.zip (2.4 MB • Google Ads HTML5 Validator Passed)',
    'Xem trước trên 5 mạng phân phối Google': 'Preview Across All 5 Google Networks',
    'Được tài trợ · Tìm kiếm trên Google Play': 'Sponsored · Google Play Search',
    'Tăng Tốc Điện Thoại Ngay': 'Boost Phone Speed Now',
    'SoundWave Pro · Công cụ · 28 MB': 'SoundWave Pro · Tools · 28 MB',
    '4.8 ★ (125K) · 5 Tr+ tải': '4.8 ★ (125K) · 5M+ installs',
    'Ứng dụng dọn dẹp hàng đầu giúp điện thoại chạy nhanh như mới mua. Tải ngay!': 'Top utility app to keep your phone fast & clean like brand new. Download now!',
    'Tăng Tốc Điện Thoại Ngay - Dọn Rác & Bộ Nhớ 1 Chạm': 'Boost Phone Speed Now - 1-Tap Cleaner & Optimizer',
    '4.8 ★ · Miễn phí · Android': '4.8 ★ · Free · Android',
    'Cài đặt ngay →': 'Install Now →',
    'Quảng cáo · 4.8 ★ Miễn phí': 'Ad · 4.8 ★ Free',
    'Chạm để thử sóng âm 165Hz ngay!': 'Tap to test 165Hz sonic wave now!',
    'TẢI MIỄN PHÍ TRÊN GOOGLE PLAY': 'DOWNLOAD FREE ON GOOGLE PLAY',
    'Xem lại chiến dịch (Review & Pre-flight Check)': 'Review Campaign & Pre-flight Check',
    'Google Ads đã quét tự động toàn bộ cấu hình của bạn trước khi xuất bản.': 'Google Ads automatically scanned your full configuration before publishing.',
    'Kiểm tra trước khi xuất bản: 0 lỗi nghiêm trọng — Chiến dịch sẵn sàng chạy!': 'Pre-flight check: 0 critical issues — Campaign ready to launch!',
    'Ngân sách đạt chuẩn 50x CPI, tùy chọn vị trí Presence Only chống traffic rác, Độ mạnh quảng cáo đạt Rất tốt (100%).': 'Budget meets 50× CPI standard, Presence Only blocks junk traffic, Ad Strength is Excellent (100%).',
    'Tên chiến dịch & Loại phụ': 'Campaign Name & Subtype',
    'Ứng dụng mục tiêu': 'Target App',
    'Nhóm tài sản (Asset Group)': 'Asset Group',
    '5 Tiêu đề · 5 Mô tả · 3 Tỷ lệ ảnh · 2 Video YouTube · HTML5 Playable': '5 Headlines · 5 Descriptions · 3 Image Ratios · 2 YouTube Videos · HTML5 Playable',
    'Thoát & Lưu bản nháp': 'Exit & Save Draft',
    'Xuất bản chiến dịch': 'Publish Campaign',
    'Đang xác thực Google Ads API...': 'Validating Google Ads API...',
    'Chiến dịch mới': 'New campaign',
    'Tài sản': 'Assets',
    'Mục tiêu': 'Goals',
    'Công cụ': 'Tools',
    'Quản lý chiến dịch': 'Campaign management',
    'Tài sản (Assets)': 'Assets',
    'Tài sản quảng cáo (Assets)': 'Ad Assets',
    'Phân tích & Đối tượng': 'Insights & Audiences',
    'Thông tin chi tiết': 'Insights',
    'Thông tin chi tiết (Insights)': 'Insights',
    'Đối tượng & Vị trí': 'Audiences & Locations',
    'Đối tượng & Vị trí địa lý': 'Audiences & Locations',
    'Đề xuất tối ưu hóa': 'Optimization Recommendations',
    'Mục tiêu & Chuyển đổi (Goals)': 'Goals & Conversions',
    'Công cụ & Liên kết tài khoản': 'Tools & Linked Accounts',
    'Thanh toán (Billing)': 'Billing',
    'Liên kết chuyển đổi': 'Conversion links',
    '30 ngày qua': 'Last 30 days',
    'Lượt cài đặt': 'Installs',
    'Chi phí': 'Cost',
    'Lượt nhấp (Clicks)': 'Clicks',
    'Trạng thái chiến dịch: Tất cả đã bật & tạm dừng': 'Campaign status: All enabled & paused',
    'Chỉ chiến dịch Đang bật': 'Enabled campaigns only',
    'Chỉ chiến dịch Đã tạm dừng': 'Paused campaigns only',
    '⫶ Phân đoạn': '⫶ Segment',
    '||| Cột': '||| Columns',
    'Báo cáo': 'Reports',
    '⤓ Tải xuống': '⤓ Download',
    'Bật/Tắt': 'On/Off',
    'Loại chiến dịch': 'Campaign type',
    'Chiến lược giá thầu': 'Bid strategy',
    'Lượt hiển thị': 'Impressions',
    'Đủ điều kiện': 'Eligible',
    'Nhóm quảng cáo (Ad Groups — Asset Themes)': 'Ad Groups (Asset Themes)',
    '+ Tạo nhóm quảng cáo': '+ Create Ad Group',
    'Báo cáo hiệu suất tài sản (Asset Performance Matrix)': 'Asset Performance Matrix',
    'Google AI xếp hạng từng Video, Tiêu đề và Hình ảnh theo mức: Tốt nhất (Best) • Tốt (Good) • Thấp (Low).': 'Google AI rates every Video, Headline, and Image as Best • Good • Low.',
    '← Về Chiến dịch': '← Back to Campaigns',
    'Thông tin chi tiết & Phân bổ mạng hiển thị (Insights)': 'Insights & Network Distribution',
    'Tỷ trọng phân phối tự động của Google App Campaigns AI trên 4 hệ sinh thái Google.': 'Automated Google App Campaigns AI delivery share across 4 Google networks.',
    'Hiệu suất theo Vị trí địa lý (Locations Breakdown)': 'Performance by Location',
    'Quốc gia / Khu vực': 'Country / Territory',
    'Phân nhóm': 'Tier',
    'United States (Hoa Kỳ)': 'United States',
    'Điểm tối ưu hóa tài khoản (Optimization Score)': 'Account Optimization Score',
    'Áp dụng các đề xuất phù hợp với chiến lược UA của bạn để tối ưu hiệu suất Google AI.': 'Apply recommendations aligned with your UA strategy to maximize Google AI performance.',
    'Bổ sung Video dọc 9:16 cho nhóm quảng cáo AG02': 'Add 9:16 Vertical Videos to Ad Group AG02',
    'Thêm ít nhất 2 video YouTube Shorts dọc giúp tăng lượng hiển thị trên YouTube Shorts và AdMob Interstitial.': 'Add at least 2 vertical YouTube Shorts videos to boost YouTube Shorts & AdMob Interstitial reach.',
    'Kích hoạt theo dõi sự kiện AdMob ad_impression (tROAS)': 'Enable AdMob ad_impression Event Tracking (tROAS)',
    'Đồng bộ giá trị quảng cáo in-app từ Firebase giúp mở khóa chiến lược đặt giá thầu AC 3.0 Target ROAS.': 'Sync in-app ad revenue from Firebase to unlock AC 3.0 Target ROAS bidding.',
    'Tóm tắt chuyển đổi (Goals & Conversion Actions)': 'Goals & Conversion Actions Summary',
    'Các sự kiện ứng dụng đã nhập từ Google Play & Firebase Analytics (GA4)': 'App events imported from Google Play & Firebase Analytics (GA4)',
    '+ Hành động chuyển đổi mới': '+ New conversion action',
    'Hành động chuyển đổi': 'Conversion action',
    'Nguồn': 'Source',
    'Mục tiêu tối ưu': 'Optimization goal',
    'Lượt chuyển đổi (30d)': 'Conversions (30d)',
    'Google Play (Tự động)': 'Google Play (Auto)',
    'Chính (AC 1.0)': 'Primary (AC 1.0)',
    'Chính (AC 2.0)': 'Primary (AC 2.0)',
    'Giá trị (AC 3.0 tROAS)': 'Value (AC 3.0 tROAS)',
    'Công cụ & Tài khoản đã liên kết (Data Manager)': 'Tools & Linked Accounts (Data Manager)',
    'Tự động ghi nhận lượt cài đặt & xuất Custom Store Listings.': 'Auto-track installs & export Custom Store Listings.',
    'Đã liên kết ✓': 'Linked ✓',
    'Nhập sự kiện in-app, doanh thu quảng cáo và tệp đối tượng Remarketing.': 'Import in-app events, ad revenue, and Remarketing audiences.',
    'Liên kết Link ID S2S chống trùng lặp đa kênh & SKAN iOS.': 'Link S2S Link ID for cross-channel deduplication & iOS SKAN.',
    'Tóm tắt thanh toán (Google Ads Billing)': 'Google Ads Billing Summary',
    'Thực hiện thanh toán': 'Make a payment',
    'Ngưỡng thanh toán tự động: $500.00': 'Auto-payment threshold: $500.00',
    'Đã thanh toán đầy đủ': 'Paid in full',
    'Hồ sơ thanh toán': 'Payment profile',
    'Thanh toán tự động (Postpaid)': 'Automatic payments (Postpaid)',
    'Trình đơn chính': 'Main menu',
    'Tìm kiếm chiến dịch, nhóm quảng cáo hoặc loại giá thầu...': 'Search campaigns, ad groups, or bid strategies...',
    'Công cụ và cài đặt': 'Tools and settings',
    'Đang bật — Nhấn để tạm dừng': 'Enabled — Click to pause',
    'Đã tạm dừng — Nhấn để bật': 'Paused — Click to enable',
    'Learning - Biến động giá thầu': 'Learning — Bid fluctuation',
    'BEST (TỐT NHẤT)': 'BEST',
    'GOOD (TỐT)': 'GOOD',
    'LOW (KÉM)': 'LOW',
    'Video 9:16: Sóng Âm Bắn Nước': '9:16 Video: Water Eject Soundwave',
    'Video: Sóng Âm Bắn Nước 9:16': '9:16 Video: Water Eject Soundwave',
    'Chiếm 72% ngân sách toàn bộ nhóm quảng cáo.': 'Captures 72% of total ad group spend.',
    'Headline: Loa Dính Nước? Đẩy Nước Ngay': 'Headline: Water in Speaker? Eject Now',
    'Headline: Loa Bị Dính Nước? Đẩy Nước Ngay!': 'Headline: Water in Speaker? Eject Now!',
    'Hoạt động backfill tốt, giữ nguyên.': 'Strong backfill performance — keep active.',
    'Video 16:9: Đồ họa tĩnh giới thiệu app': '16:9 Video: Static App Intro Graphics',
    'Video: Demo Rung Tần Số (Cũ)': 'Video: Frequency Vibration Demo (Old)',

    // === TIKTOK ADS MANAGER ===
    'TikTok Ads Manager • Tạo chiến dịch App Promotion': 'TikTok Ads Manager • Create App Promotion Campaign',
    'Chế độ tùy chỉnh (Custom Mode) • Adv ID: 7129-8401': 'Custom Mode • Adv ID: 7129-8401',
    'Cấu trúc chiến dịch': 'Campaign Structure',
    '⚡ Mẹo UA TikTok chuẩn': '⚡ Pro TikTok UA Tip',
    'Luôn bật': 'Always enable',
    '+ lọc': '+ filter',
    'để tăng IPM và hạ CPI 20–35%.': 'to lift IPM and cut CPI by 20–35%.',
    'Mục tiêu quảng cáo (Advertising Objective)': 'Advertising Objective',
    'Chọn mục tiêu Quảng bá ứng dụng để tối ưu hóa lượt cài đặt và sự kiện in-app qua MMP.': 'Select App Promotion to optimize installs and in-app events via MMP.',
    'Nhận thức (Awareness)': 'Awareness',
    '📢 Phạm vi tiếp cận (Reach)': '📢 Reach',
    'Cân nhắc (Consideration)': 'Consideration',
    '🔗 Lưu lượng truy cập (Traffic)': '🔗 Traffic',
    '🎬 Lượt xem video (Video Views)': '🎬 Video Views',
    '💬 Tương tác cộng đồng': '💬 Community Interaction',
    'Chuyển đổi (Conversion)': 'Conversion',
    '📲 Quảng bá ứng dụng (App)': '📲 App Promotion',
    '📋 Tìm kiếm khách hàng tiềm năng': '📋 Lead Generation',
    '🛒 Chuyển đổi trang web': '🛒 Website Conversions',
    'Loại chiến dịch ứng dụng (App Campaign Type):': 'App Campaign Type:',
    'Chiến dịch ứng dụng thủ công (Manual App Campaign)': 'Manual App Campaign',
    'Toàn quyền cài đặt vị trí Pangle, giá thiết bị, OS, lịch chạy & Spark Ads.': 'Full control over Pangle placements, device price, OS, dayparting & Spark Ads.',
    '✨ Smart+ App Campaign (Tự động hóa AI)': '✨ Smart+ App Campaign (AI Automated)',
    'Mới': 'New',
    'TikTok AI tự động nhắm mục tiêu, phân phối và xoay vòng creative.': 'TikTok AI automates targeting, bidding, and creative rotation.',
    'Cài đặt chiến dịch (Settings)': 'Campaign Settings',
    '🍎 Chiến dịch chuyên dụng iOS 14+ (Dedicated SKAN 4.0)': '🍎 iOS 14+ Dedicated Campaign (SKAN 4.0)',
    'Bật khi chạy ứng dụng iOS App Store để tuân thủ SKAdNetwork 4.0 của Apple.': 'Enable for iOS App Store campaigns to comply with Apple SKAdNetwork 4.0.',
    'Tạo thử nghiệm phân tách (Split Test)': 'Create Split Test',
    'So sánh khoa học 2 biến thể Creative hoặc Bid.': 'Scientifically compare 2 Creative or Bid variants.',
    'Tối ưu ngân sách chiến dịch (CBO)': 'Campaign Budget Optimization (CBO)',
    'Phân bổ ngân sách tự động giữa các nhóm QC (Min $50/d).': 'Automatically distribute budget across ad groups (Min $50/day).',
    'Tên nhóm quảng cáo & Ứng dụng (App)': 'Ad Group Name & App',
    'Ứng dụng đã liên kết MMP:': 'MMP-Linked App:',
    'Trạng thái sự kiện đối tác đo lường (MMP):': 'MMP Event Status:',
    'Vị trí (Placements) & Cài đặt nâng cao': 'Placements & Advanced Settings',
    'Cho phép bình luận (User Comment)': 'Allow User Comments',
    'Cho phép tải video xuống': 'Allow Video Download',
    'Cho phép chia sẻ video': 'Allow Video Sharing',
    'Nhắm mục tiêu nhân khẩu học & Thiết bị (Targeting & Device)': 'Demographics & Device Targeting',
    'Địa điểm (Location):': 'Location:',
    '🇺🇸 Hoa Kỳ (United States — Tier 1)': '🇺🇸 United States (Tier 1)',
    '🇻🇳 Đông Nam Á (VN, ID, TH, PH)': '🇻🇳 Southeast Asia (VN, ID, TH, PH)',
    'Giới tính (Gender):': 'Gender:',
    'Độ tuổi (Age Brackets):': 'Age Brackets:',
    '📱 Nhắm mục tiêu Thiết bị chuyên sâu (App UA):': '📱 Advanced Device Targeting (App UA):',
    'Phiên bản OS tối thiểu:': 'Minimum OS Version:',
    'Android 10.0 trở lên': 'Android 10.0+',
    'Android 12.0 trở lên': 'Android 12.0+',
    'iOS 15.0 trở lên': 'iOS 15.0+',
    'Mức giá thiết bị (Device Price):': 'Device Price Tier:',
    'Tất cả mức giá': 'All price tiers',
    'Cao cấp (> $400 — LTV cao)': 'Flagship (> $400 — High LTV)',
    'Tầm trung ($200 – $400)': 'Mid-range ($200 – $400)',
    'Đối tượng loại trừ:': 'Excluded Audiences:',
    'Loại trừ đã cài App (90d)': 'Exclude Existing App Users (90d)',
    'Kết nối:': 'Connection:',
    'Ngân sách, Lịch trình & Đặt giá thầu (Budget & Bidding)': 'Budget, Schedule & Bidding',
    'Ngân sách hàng ngày (Min $20):': 'Daily Budget (Min $20):',
    'Phân bổ khung giờ (Dayparting):': 'Dayparting Schedule:',
    'Cả ngày (00:00 – 24:00)': 'All Day (00:00 – 24:00)',
    'Khung giờ vàng giải trí (18:00 – 23:30)': 'Prime Evening Hours (18:00 – 23:30)',
    'Mục tiêu tối ưu hóa (Optimization Goal):': 'Optimization Goal:',
    'Lượt cài đặt (Install — Tối đa khối lượng)': 'Install (Maximize Volume)',
    'Sự kiện trong ứng dụng (In-App Event — AEO)': 'In-App Event (AEO)',
    'Cài đặt kèm sự kiện (Install with In-App Event)': 'Install with In-App Event',
    'Giá trị chuyển đổi (VBO — Minimum ROAS)': 'Value Optimization (VBO — Min ROAS)',
    'Chiến lược giá thầu (Bid Strategy):': 'Bid Strategy:',
    'Phân phối tối đa (Maximum Delivery / Lowest Cost)': 'Maximum Delivery (Lowest Cost)',
    'Giới hạn chi phí (Cost Cap — Đặt Target CPI/CPA)': 'Cost Cap (Target CPI / CPA)',
    'Giá thầu mục tiêu (Target CPI / Cost Cap):': 'Target Bid (Target CPI / Cost Cap):',
    'Sự kiện thanh toán:': 'Billing Event:',
    '(Tối ưu hóa theo 1.000 lượt hiển thị).': '(Optimized per 1,000 impressions).',
    'Quy mô đối tượng có sẵn': 'Available Audience Size',
    'Hẹp': 'Narrow',
    'Cân bằng (Tốt)': 'Balanced (Ideal)',
    'Rộng': 'Broad',
    'Dự báo cài đặt/ngày:': 'Projected Installs/Day:',
    'Dự báo CPM khu vực:': 'Projected Regional CPM:',
    'Ngưỡng thoát Learning:': 'Learning Exit Threshold:',
    '50 installs / 7 ngày': '50 installs / 7 days',
    'Danh tính (Identity) & Chế độ Spark Ads': 'Identity & Spark Ads Mode',
    '✨ Sử dụng tài khoản TikTok để phân phối Spark Ads (+142% CVR)': '✨ Use TikTok Account for Spark Ads (+142% CVR)',
    'Tài khoản Creator TikTok:': 'TikTok Creator Account:',
    'Mã ủy quyền bài đăng (Video Auth Code):': 'Post Authorization Code (Video Auth Code):',
    'Chi tiết quảng cáo & Tiện ích tương tác (Interactive Add-ons)': 'Ad Details & Interactive Add-ons',
    'Chọn kịch bản Video UGC 9:16:': 'Select 9:16 UGC Video Script:',
    '🎬 UGC #1: Sóng âm 165Hz đẩy giọt nước khỏi loa (Hook 3s)': '🎬 UGC #1: 165Hz Soundwave Ejecting Water (3s Hook)',
    '🎬 UGC #2: POV Rơi điện thoại xuống hồ bơi — Đừng bỏ thùng gạo!': '🎬 UGC #2: POV Dropped Phone in Pool — Don’t Use Rice!',
    '🎬 UGC #3: Test âm lượng loa trước & sau 30 giây siêu thực': '🎬 UGC #3: Realistic 30s Before & After Speaker Volume Test',
    'Văn bản / Caption (Tối đa 100 ký tự):': 'Ad Text / Caption (Max 100 chars):',
    'Loa vô nước rè rè? 💦 Phát sóng âm 165Hz đẩy sạch nước sau 15 giây! #cleaner #techtips #fyp': 'Water in your speaker? 💦 Play this 165Hz soundwave to clear it in 15s! #cleaner #techtips #fyp',
    'Loa điện thoại bị vô nước rè rè? 💦 Dùng app này phát sóng âm 165Hz là đẩy sạch nước sau 15 giây! #cleaner #lifehack #tips #fyp': 'Muffled water-damaged speaker? 💦 Use this 165Hz soundwave app to clear it in 15s! #cleaner #lifehack #fyp',
    'Đừng bỏ điện thoại vào thùng gạo nữa! Dùng tần số sóng âm đẩy nước ngay 👇 #lifehack #fyp': 'Stop putting your wet phone in rice! Use a 165Hz soundwave instead 👇 #lifehack #fyp',
    'Test âm lượng loa trước và sau 30 giây dọn bụi màng loa cực đã tai! 🎧 #soundtest #viral': 'Before & after 30s speaker dust-cleaning volume test! 🎧 #soundtest #viral',
    'SoundWave Pro (Tài trợ)': 'SoundWave Pro (Sponsored)',
    '🎁 Tiện ích tương tác (Interactive Add-ons — Tăng +28% CTR):': '🎁 Interactive Add-ons (+28% CTR Lift):',
    'Thẻ hiển thị (Display Card sau 2s)': 'Display Card (Triggers after 2s)',
    'Thẻ hồ sơ App (4.8★ • 28MB)': 'App Profile Card (4.8★ • 28MB)',
    'Âm nhạc xu hướng (Soundtrack):': 'Trending Soundtrack:',
    'Dùng thử miễn phí': 'Try Free',
    'Theo dõi bên thứ ba (MMP Tracking — Adjust / AppsFlyer)': 'Third-Party Tracking (Adjust / AppsFlyer MMP)',
    'Click Tracking URL (Kèm TikTok Macros):': 'Click Tracking URL (With TikTok Macros):',
    'Xem trước TikTok 9:16': 'TikTok 9:16 Preview',
    '📐 Hiện Safe Zone': '📐 Show Safe Zone',
    'VÙNG CHE TOP BAR (130px)': 'TOP BAR OVERLAY (130px)',
    'VÙNG ICON PHẢI': 'RIGHT ICON ZONE',
    'VÙNG CHE CAPTION & CTA (320px)': 'CAPTION & CTA OVERLAY (320px)',
    '4.8 ★ · 28MB · Miễn phí': '4.8 ★ · 28MB · Free',
    'Gửi duyệt & Xuất bản': 'Submit & Publish',
    'Đang kiểm duyệt chính sách TikTok AI...': 'Running TikTok AI policy review...',
    'Đang Gửi Sang TikTok AI Engine...': 'Submitting to TikTok AI Engine...',
    'GỬI DUYỆT & CHẠY TIKTOK ADS': 'SUBMIT & LAUNCH TIKTOK ADS',
    'Trang tổng quan': 'Dashboard',
    'Phân tích': 'Reporting',
    'Số dư khả dụng:': 'Available balance:',
    'Xem dữ liệu': 'View Data',
    'Trạng thái: Tất cả': 'Status: All',
    '● Đang hoạt động': '● Active',
    '○ Đã tắt': '○ Off',
    '||| Cột tùy chỉnh: App UA & Spark Ads': '||| Custom Columns: App UA & Spark Ads',
    '||| Cột tùy chỉnh: Video Retention (2s / 6s / 100%)': '||| Custom Columns: Video Retention (2s / 6s / 100%)',
    'Tổng chi phí': 'Total Cost',
    'CPM trung bình': 'Avg. CPM',
    'CTR (Tỷ lệ nhấp)': 'CTR (Click-Through Rate)',
    'Cài đặt ứng dụng': 'App Installs',
    'Tỷ lệ xem 6s (VTR)': '6s Video View Rate (VTR)',
    '📊 Phân tích hiệu suất Spark Ads & Video Retention (7 ngày qua)': '📊 Spark Ads & Video Retention Analytics (Last 7 days)',
    '71.8% (Rất tốt)': '71.8% (Excellent)',
    'Chế độ': 'Mode',
    'Trang tổng quan tài khoản TikTok Ads': 'TikTok Ads Account Dashboard',
    'UA Studio Global · Dữ liệu 7 ngày gần nhất': 'UA Studio Global · Last 7 days',
    'Quản lý chiến dịch': 'Campaign Manager',
    'Phân bổ theo Vị trí': 'Spend by Placement',
    'Tỷ trọng định dạng': 'Format Share',
    'Trạng thái duyệt chính sách': 'Policy Review Status',
    'Quảng cáo đã duyệt': 'Approved Ads',
    'Cảnh báo vi phạm': 'Policy Violations',
    'Trình quản lý sự kiện ứng dụng (Events Manager & SKAN 4.0)': 'App Events Manager & SKAN 4.0',
    'Liên kết đối tác đo lường MMP (Adjust / AppsFlyer) và cấu hình SKAdNetwork iOS': 'Connect MMP (Adjust / AppsFlyer) and configure iOS SKAdNetwork 4.0',
    'Về Chiến dịch': 'Back to Campaigns',
    'App Store ID: 647812093 · Đang dùng 2/11 Slot SKAN': 'App Store ID: 647812093 · Using 2/11 SKAN Slots',
    'Slot: 3/11 (Đang bật SKAN 4.0)': 'Slots: 3/11 (SKAN 4.0 Active)',
    'Phân tích sáng tạo Video (Creative Retention & IPM Report)': 'Video Creative Analytics (Retention & IPM Report)',
    'So sánh tỷ lệ giữ chân 2s / 6s và chi phí CPI trên từng Video UGC': 'Compare 2s / 6s retention rates and CPI across every UGC video',
    'Thư viện tài sản & Mã ủy quyền Spark Ads': 'Asset Library & Spark Ads Auth Codes',
    'Quản lý video 9:16 và mã ủy quyền bài đăng từ Creator TikTok': 'Manage 9:16 videos and TikTok Creator Spark Ads authorization codes',
    '+ Dùng trong chiến dịch mới': '+ Use in new campaign',
    'Đã kích hoạt': 'Activated',
    'Tìm kiếm tên chiến dịch hoặc ID...': 'Search campaign name or ID...',

    // === MMP ADJUST / APPSFLYER SIMULATOR ===
    'GIẢ LẬP BẢNG ĐIỀU KHIỂN MMP • ADJUST & APPSFLYER ATTRIBUTION COHORT': 'MMP CONSOLE SANDBOX • ADJUST & APPSFLYER ATTRIBUTION COHORT',
    'Môi trường giả lập giao diện MMP chuyên nghiệp: Bảng phân tích đa kênh (Multi-Touch Attribution) -> Biểu đồ đường cong Cohort Retention D1-D30 & Lũy kế ROAS -> Trình soi lịch trình phân bổ Last-Touch kèm gói tin JSON S2S Postback thật -> Lá chắn chống gian lận Ad Fraud Shield -> Testing Sandbox.': 'Interactive MMP Console Sandbox: Multi-Touch Attribution Table -> D1-D30 Cohort Retention & Cumulative ROAS Curves -> Last-Touch Journey & Real S2S Postback JSON -> Ad Fraud Shield -> Testing Sandbox.',
    '📊 Bảng Đa Kênh (Overview)': '📊 Multi-Channel Overview',
    '📈 Biểu Đồ Cohort Retention & ROAS': '📈 Cohort Retention & ROAS Curves',
    '🔍 Trình Soi Last-Touch & Postback': '🔍 Last-Touch & Postback Inspector',
    'Khu vực (Geo):': 'Region (Geo):',
    'Toàn cầu (All Countries)': 'Worldwide (All Countries)',
    'Khoảng thời gian:': 'Date Range:',
    '30 Ngày Gần Nhất (D1-D30 Cohort)': 'Last 30 Days (D1–D30 Cohort)',
    '7 Ngày Gần Nhất (D1-D7 Cohort)': 'Last 7 Days (D1–D7 Cohort)',
    'Blended ROAS D30: 114.2% (BEP Thành Công)': 'Blended D30 ROAS: 114.2% (BEP Achieved)',
    'Bảng Báo Cáo Đa Kênh Phân Bổ (Multi-Touch Attribution Cohort Table)': 'Multi-Touch Attribution Cohort Table',
    'Kênh Quảng Cáo (Network)': 'Ad Network',
    'Chi Phí (Spend)': 'Spend',
    'Đường Cong Giữ Chân Người Dùng (Cohort Retention Curves)': 'User Cohort Retention Curves',
    'Phân tích:': 'Insight:',
    'Organic và Google Ads có độ bám dính (Retention) cao nhất do người dùng chủ động tìm kiếm giải pháp. TikTok CPI rẻ hơn nhưng độ rụng người dùng ở D3-D7 nhanh hơn 15%.': 'Organic and Google Ads show the strongest retention thanks to high search intent. TikTok delivers lower CPI but drops 15% faster between D3 and D7.',
    'Tiến Trình Hoàn Vốn ROAS Lũy Kế (Break-Even Day)': 'Cumulative ROAS Break-Even Curve',
    '─── Ngưỡng Hoàn Vốn (BEP 100%)': '─── Break-Even Line (100% BEP)',
    'Điểm Hoàn Vốn Đạt Tại Day 22:': 'Break-Even Reached on Day 22:',
    'Nhờ doanh thu quảng cáo AdMob duy trì và người dùng mua gói VIP hàng tuần, app vượt mốc 100% hoàn vốn vào Ngày 22 và đạt 114% ROAS vào Ngày 30 (Lãi ròng 14%).': 'Driven by recurring AdMob IAA revenue and weekly VIP subscriptions, the app crosses 100% payback on Day 22 and hits 114% ROAS by Day 30 (+14% net margin).',
    'Hành Trình Đa Điểm Chạm (Multi-Touch Journey)': 'Multi-Touch Attribution Journey',
    'User lướt TikTok thấy video ASMR làm sạch nước, xem 8s nhưng chưa bấm link.': 'User watches an 8-second ASMR water-eject video on TikTok without clicking.',
    'Bấm Vào Quảng Cáo (Click Touchpoint)': 'Ad Click Touchpoint',
    'User click quảng cáo Meta Feed sang Play Store nhưng chưa cài vì đang dùng 4G.': 'User clicks a Meta Feed ad to Google Play but postpones install on cellular data.',
    'Bấm Tìm Kiếm Google Search (Last-Touch Click)': 'Google Search Ad Click (Last-Touch)',
    'Về nhà kết nối Wifi, user tìm "speaker water eject" trên Google và click quảng cáo Search.': 'At home on Wi-Fi, user searches "speaker water eject" on Google and clicks the Search ad.',
    'Khởi Động App & MMP SDK Khởi Tạo Session': 'App Launch & MMP SDK Session Init',
    'Adjust/AppsFlyer SDK kích hoạt, đối chiếu chuỗi click trong 7 ngày và trao quyền phân bổ cho Google Ads!': 'Adjust/AppsFlyer SDK fires, evaluates the 7-day click chain, and attributes the install to Google Ads!',
    'Quy tắc Phân Bổ Chuẩn Ngành (Last-Touch Attribution):': 'Industry Standard (Last-Touch Attribution):',
    'Dù TikTok và Meta đã tiếp cận trước, Google Ads là nguồn click hợp lệ cuối cùng trước giờ cài đặt, do đó Google nhận được 100% Attribution Credit cho Install này.': 'Although TikTok and Meta assisted earlier, Google Ads recorded the final valid click before install and receives 100% attribution credit.',
    'Gói Tin S2S Postback JSON Gửi Về Google Ads': 'S2S Postback JSON Payload Sent to Google Ads',
    '📋 Sao Chép JSON': '📋 Copy JSON',
    '📋 Đã sao chép gói tin S2S Postback JSON vào bộ nhớ đệm!': '📋 S2S Postback JSON payload copied to clipboard!',
    'Click Spamming Bị Chặn': 'Click Spamming Blocked',
    'Phát hiện dồn dập click ảo từ mạng quảng cáo phụ nhằm cướp organic install.': 'Detected bursts of fake clicks from sub-networks attempting to hijack organic installs.',
    'Click Injection Bị Chặn': 'Click Injection Blocked',
    'Chặn mã độc trên thiết bị tiêm click ngay trước lúc Play Store hoàn tất tải.': 'Blocked malicious apps injecting fake clicks milliseconds before Play Store completes download.',
    'Ngân Sách Được Bảo Vệ': 'Ad Spend Protected',
    'Tiết kiệm chi phí không phải trả cho các lượt cài đặt gian lận và bot.': 'Budget saved by rejecting fraudulent installs and bot click farms.',
    '🛡️ Nguyên Tắc Hoạt Động Của Thuật Toán Anti-Fraud MMP': '🛡️ How MMP Anti-Fraud Algorithms Work',
    '1. Phân tích Time-To-Install (TTI):': '1. Time-To-Install (TTI) Analysis:',
    'Nếu khoảng cách từ lúc click đến lúc mở app': 'If the gap between click and first open is',
    'Định danh Click Injection và loại bỏ attribution.': 'Flagged as Click Injection and attribution rejected.',
    '2. Phát hiện Device Farm & Device ID Reset:': '2. Device Farm & GAID Reset Detection:',
    'Theo dõi thông số phần cứng thiết bị (CPU, Battery, Sensor, Canvas Fingerprint). Nếu 1 thiết bị liên tục reset GAID để tạo install mới -> Đưa vào Blacklist toàn cầu.': 'Monitors hardware telemetry (CPU, Battery, Sensors, Canvas Fingerprint). Repeated GAID resets from the same device trigger a global blacklist.',
    'Google Advertising ID (GAID) Thiết Bị Test:': 'Test Device Google Advertising ID (GAID):',
    'Kiểm Tra Trạng Thái': 'Check Status',
    '✅ Whitelist Thiết Bị': '✅ Whitelist Device',
    '🟢 Thiết bị sẵn sàng nhận First Open (Môi trường test New User hợp lệ).': '🟢 Device ready for First Open (Valid New User test environment).',
    'Loại Event Token:': 'Event Token Type:',
    'Mạng Quảng Cáo (SAN):': 'Ad Network (SAN):',
    'Doanh thu đính kèm (Revenue USD):': 'Attached Revenue (USD):',
    'Bắn Thử Gói Tin S2S Postback Sang Server MMP': 'Fire Test S2S Postback to MMP Server',
    'Xóa Log': 'Clear Log',
    'Đã Forget Device (Reset Lịch Sử Thành Công)!': 'Device Forgotten (History Reset Successfully)!',
    'Thiết bị đã được Whitelist thành công!': 'Device Whitelisted Successfully!',
    'Vui lòng nhập GAID thiết bị test!': 'Please enter a test device GAID!',

    // === ASO KEYWORDS ENGINE ===
    'ASO Discovery Engine · Mô hình chấm điểm 5 yếu tố': 'ASO Discovery Engine · 5-Factor Scoring Model',
    'Nghiên cứu & đánh giá từ khóa cơ hội trên Google Play': 'Google Play Keyword Opportunity Discovery & Scoring',
    'Áp dụng công thức định lượng:': 'Quantitative scoring model:',
    'nhằm ưu tiên các nhóm từ khóa có': 'prioritizing keyword niches with',
    'đối thủ Top 10 yếu (< 100K lượt tải)': 'weak Top-10 competitors (< 100K installs)',
    ', độ cạnh tranh thấp và tiềm năng xếp hạng tự nhiên cao.': ', low competition, and strong organic ranking upside.',
    'Phân tích từ khóa mới': 'Analyze New Keywords',
    'Thị trường mục tiêu': 'Target Market',
    'Toàn cầu (Global)': 'Global (Worldwide)',
    'United States (Hoa Kỳ - Tiếng Anh)': 'United States (English)',
    'United Kingdom (Vương quốc Anh)': 'United Kingdom',
    'Việt Nam (Tiếng Việt)': 'Vietnam (Vietnamese)',
    'India (Ấn Độ - Tiếng Anh)': 'India (English)',
    'Brazil (Bồ Đào Nha)': 'Brazil (Portuguese)',
    'Danh mục ứng dụng': 'App Category',
    'Tất cả danh mục (Tự động luân phiên)': 'All Categories (Auto-Rotate)',
    'Pin, Sạc & Tiện ích phần cứng': 'Battery, Charging & Hardware Utilities',
    'Loa & Âm thanh (Water Eject)': 'Speaker & Audio (Water Eject)',
    'Mạng & Tiện ích thiết bị': 'Network & Device Utilities',
    'Ảnh, Camera & Tài liệu PDF': 'Photo, Camera & PDF Documents',
    'Bảo mật & Tiện ích hệ thống': 'Security & System Tools',
    'Cảm biến & Công cụ đo lường': 'Sensors & Measurement Tools',
    'Từ khóa hạt giống (Tùy chọn)': 'Seed Keyword (Optional)',
    'Ví dụ: app usage, fast charging...': 'e.g. app usage, fast charging...',
    'Đang lọc theo từ này': 'Filtering by this seed',
    'Chỉ xem cơ hội ưu tiên cao': 'High-priority opportunities only',
    'Đối thủ yếu (Top 10 có ≥ 3 app < 100K)': 'Weak competitors (≥ 3 apps in Top 10 < 100K)',
    'Đang truy vấn Google Play & tính điểm 5 yếu tố...': 'Querying Google Play & computing 5-factor scores...',
    'Đang quét thị trường TOÀN CẦU & tính điểm theo công thức...': 'Scanning GLOBAL market & computing opportunity scores...',
    'Đo lường Search Demand (D), Difficulty (C), Weak Competitors (W), Intent (R) và Build Ease (B).': 'Measuring Search Demand (D), Difficulty (C), Weak Competitors (W), Intent (R), and Build Ease (B).',
    'Hệ thống đang đo lường 5 yếu tố: Demand (D), Difficulty (C), Weak Competitors (W), Intent (R) và Build Ease (B).': 'Measuring 5 factors: Demand (D), Difficulty (C), Weak Competitors (W), Intent (R), and Build Ease (B).',
    'Đề xuất ưu tiên cao nhất · Google Play': 'Top Priority Pick · Google Play',
    '5 / 5 Tín hiệu đạt chuẩn': '5 / 5 Winning Signals',
    'Từ khóa mục tiêu (Google Play Global)': 'Target Keyword (Google Play Global)',
    'Phạm vi kỹ thuật Android Native (MVP 24h – 48h)': 'Android Native Technical Scope (24h – 48h MVP)',
    'API hệ thống:': 'System API:',
    'Metadata đề xuất · Google Play Console': 'Recommended Metadata · Google Play Console',
    'Sao chép trực tiếp': '1-Click Copy',
    '1. Tên ứng dụng (tối đa 30 ký tự)': '1. App Title (max 30 chars)',
    '2. Mô tả ngắn (tối đa 80 ký tự)': '2. Short Description (max 80 chars)',
    'Danh sách từ khóa cơ hội (Toàn cầu)': 'Keyword Opportunity List (Global)',
    'Xếp hạng theo Điểm Cơ Hội (Opportunity Score) và số tín hiệu đạt chuẩn cho ứng dụng Android trên Google Play.': 'Ranked by Opportunity Score and passing signals for Android apps on Google Play.',
    'Đã quét:': 'Scanned:',
    'từ': 'keywords',
    'Xóa lịch sử': 'Clear History',
    'Phân loại': 'Tier',
    'Từ khóa mục tiêu': 'Target Keyword',
    'Điểm cơ hội (OS)': 'Opportunity Score (OS)',
    '5 Tín hiệu đạt chuẩn': '5 Passing Signals',
    'Tên ứng dụng đề xuất': 'Suggested App Title',
    'Chi tiết': 'Details',
    'Chưa có dữ liệu từ khóa trong phiên hiện tại': 'No keyword data scanned in this session yet',
    'Chọn thị trường và danh mục ở trên, sau đó nhấn': 'Choose a market and category above, then click',
    'để bắt đầu chấm điểm cơ hội.': 'to start scoring opportunities.',
    'Đạt 5/5 Tín Hiệu Thắng': 'Passed 5/5 Winning Signals',
    'App Title (max 30 ký tự)': 'App Title (max 30 chars)',
    'Short Description (max 80 ký tự)': 'Short Description (max 80 chars)',
    '1-2 ngày': '1–2 days',
    'Bằng chứng thực nghiệm SERP': 'Live SERP Evidence',
    '5 Tín hiệu thắng (Winning Signals)': '5 Winning Signals',
    'Điểm cơ hội tổng hợp': 'Composite Opportunity Score',
    'Top 5 Đối Thủ Hiện Tại Trên Google Play SERP': 'Top 5 Current Competitors on Google Play SERP',
    'Đóng Blueprint': 'Close Blueprint',
    'Xóa từ khóa': 'Clear keyword',
    'Phân tích từ khóa ngách quanh cụm từ này': 'Analyze niche keywords around this phrase',
    'Sao chép tên ứng dụng': 'Copy App Title',
    'Sao chép mô tả ngắn': 'Copy Short Description',
    'Sao chép Package Name': 'Copy Package Name',
    'Xóa lịch sử từ khóa đã quét': 'Clear scanned keyword history',
    'Đóng chi tiết': 'Close details',
    'Bấm xem chi tiết 5 tín hiệu thắng': 'Click to inspect 5 winning signals',
    'Chưa có dữ liệu để xuất!': 'No data available to export!',
    'Không thể lấy dữ liệu': 'Unable to fetch data',
    'Lỗi kết nối máy chủ:': 'Server connection error:',
    'Đã xóa lịch sử!': 'History cleared!',
    'Top 1 hiện tại:': 'Current #1 App:',
    'No Match (Cơ hội đè bẹp)': 'No Match (Wide-Open Opportunity)',

    // === EXAM CENTER, STUDIO SOP, INTERVIEW BANK & LAB MODALS ===
    'Trung Tâm Khảo Thí & Sát Hạch Năng Lực Chuyên Viên User Acquisition': 'Global User Acquisition Competency & Certification Exam Center',
    'Đánh giá chuẩn năng lực thực chiến theo khung tiêu chuẩn Quốc tế & Studio Gaming/App Top 1': 'Practical competency testing benchmarked against Top-1 Mobile App & Gaming Studio standards',
    '🌱 Đề 1: Khảo Thí Fresher (10 Câu - 15 Phút)': '🌱 Track 1: Fresher Assessment (10 Qs · 15 Mins)',
    '⭐ Đề 2: Sát Hạch Junior UA Pro (25 Câu - 30 Phút)': '⭐ Track 2: Junior UA Pro Exam (25 Qs · 30 Mins)',
    '⏱ Thời gian còn lại:': '⏱ Time Remaining:',
    'Đã trả lời:': 'Answered:',
    'Danh Sách Câu Hỏi (Bấm để nhảy nhanh):': 'Question Navigator (Click to jump):',
    '🏆 XUẤT SẮC (SENIOR TRACK)': '🏆 OUTSTANDING (SENIOR TRACK)',
    '✓ ĐẠT CHUẨN JUNIOR UA PRO': '✓ CERTIFIED JUNIOR UA PRO',
    '🌱 FRESHER TIỀM NĂNG': '🌱 PROMISING FRESHER UA',
    '⚠️ CẦN BỔ SUNG KIẾN THỨC': '⚠️ NEEDS MORE PRACTICE',
    'KẾT QUẢ ĐÁNH GIÁ NĂNG LỰC TOÀN DIỆN:': 'COMPREHENSIVE COMPETENCY RESULT:',
    'Báo Cáo Sát Hạch Chuyên Viên UA': 'UA Specialist Assessment Report',
    'Điểm Tổng Kết': 'Final Score',
    'Số Câu Trả Lời Đúng': 'Correct Answers',
    'Điểm Thưởng Năng Lực': 'Bonus XP Awarded',
    'Đã cộng vào hồ sơ cá nhân': 'Added to your learner profile',
    'Nhận xét từ Senior UA Manager:': 'Senior UA Manager Feedback:',
    '📜 Nhận Chứng Chỉ Junior UA (Đã Đạt Chuẩn)': '📜 Claim Official UA Certificate',
    '🔄 Làm Lại Bài Thi': '🔄 Retake Exam',
    'Đánh Giá Chi Tiết Theo 5 Khối Năng Lực Cốt Lõi:': 'Detailed Breakdown Across 5 Core UA Pillars:',
    'Bóc Tách Đáp Án Chi Tiết Từng Câu:': 'Question-by-Question Answer Breakdown:',
    'Đáp án bạn chọn:': 'Your answer:',
    'Đáp án chuẩn:': 'Correct answer:',
    'Giải thích chuyên môn:': 'Technical explanation:',
    '✓ ĐÚNG': '✓ CORRECT',
    '⏰ HẾT GIỜ LÀM BÀI! Hệ thống sẽ tự động thu bài và chấm điểm.': '⏰ TIME IS UP! Submitting and grading your exam automatically.',
    'Bài Test Đầu Vào': 'Fresher Placement Test',
    'Kỳ Thi Sát Hạch Junior UA': 'Junior UA Certification Exam',
    'Quy Trình Marketing App Android Chuẩn Studio (5 Giai Đoạn Tác Chiến)': 'Studio-Standard Android App Marketing SOP (5 Operational Stages)',
    'Quy trình làm việc thực chiến tại các Studio Game & App từ khâu Nhận App, Cấu hình, Đánh giá thị trường, Vận hành đến Báo cáo Mentor': 'Production workflow at leading mobile studios: App QA, Account & MMP Setup, Competitor Spy, Geo Operations, and P&L Reporting',
    'I. Nhận App & Test': 'I. App QA & Test',
    'II. Cấu Hình Tài Khoản & MMP': 'II. Account & MMP Setup',
    'III. Đánh Giá Thị Trường & Spy': 'III. Market & Creative Spy',
    'IV. Vận Hành & Phân Bổ Geo': 'IV. Campaign Ops & Geo Tiers',
    'V. Đọc Số, Scale & Báo Cáo Mentor': 'V. Analytics, Scaling & P&L',
    'VI. Lộ Trình 8 Tuần (Mentor Đặng Xuân Bảo)': 'VI. 8-Week Studio Onboarding Track',
    'Nguyên tắc then chốt:': 'Golden Rule:',
    'Ngồi họp và Báo cáo tiến độ với Mentor / Lead UA hàng ngày & hàng tuần!': 'Hold disciplined daily standups and weekly P&L reviews with your Lead UA / Mentor!',
    'Đóng Quy Trình': 'Close SOP',
    'Khung Đánh Giá Năng Lực & Bộ Câu Hỏi Phỏng Vấn Tuyển Dụng': 'UA Competency Rubric & Hiring Interview Question Bank',
    'Tổng hợp câu hỏi sát sườn từ Lead UA / Hiring Manager tại các Studio Game & App hàng đầu': 'Curated real-world interview questions from Lead UAs and Hiring Managers at top app & gaming studios',
    'Độ sẵn sàng phỏng vấn:': 'Interview Readiness:',
    '💡 Tip: Đánh dấu các câu bạn đã tự tin trả lời để kiểm tra độ sẵn sàng trước ngày phỏng vấn.': '💡 Tip: Check off questions you can answer confidently to track your interview readiness.',
    'Đóng Bảng Đánh Giá': 'Close Interview Bank',
    'Tiêu chuẩn năng lực:': 'Competency standard:',
    '💡 Xem Tiêu Chuẩn Trả Lời Ghi Điểm & Bẫy Tuyển Dụng (Rubric)': '💡 View Scoring Rubric & Interview Red Flags',
    '🎯 Câu trả lời mẫu chuẩn:': '🎯 Model Winning Answer:',
    '⚠️ Bẫy phỏng vấn (Red Flags):': '⚠️ Interview Red Flags:',
    '✓ Đã Tự Tin': '✓ Confident',
    '○ Tự Luyện Chưa Đạt': '○ Needs Practice',
    'Phòng Lab Giả Lập Thực Chiến 1:1 • Meta Business, Google Ads, TikTok & MMP Data': '1:1 Hands-On UA Lab • Meta Business, Google Ads, TikTok & MMP Data',
    'Môi trường thử nghiệm tương tác: Cấu hình MMP, bắn S2S postback, tạo chiến dịch Google Ads, đo lường A/B testing và bóc tách kịch bản spy': 'Interactive sandbox: Configure MMP, fire S2S postbacks, launch Google Ads, evaluate Store A/B tests, and deconstruct competitor creatives',
    'Mô Phỏng Chỉ Số UA': 'UA Metrics Simulator',
    '💡 Đang thực hành: Điều hướng tự do': '💡 Active Mode: Free Exploration',
    '🎯 NHIỆM VỤ THỰC HÀNH TẠI ADMOB ARBITRAGE CALCULATOR:': '🎯 LAB MISSION — ADMOB ARBITRAGE CALCULATOR:',
    'Kéo thả các thông số eCPM, số lượt xem quảng cáo/ngày và tỷ lệ giữ chân D1/D7 để tìm ra Trần Giá Thầu CPI Tối Đa (Break-even CPI Ceiling) và xác định vùng siêu lãi của app.': 'Adjust eCPM, daily ad impressions/DAU, and D1/D7 retention sliders to calculate your Break-Even CPI Ceiling and profitable scaling zone.',
    '🎛️ Bảng Tham Số Đầu Vào Mô Phỏng': '🎛️ Simulation Input Parameters',
    'Giá Thầu CPI Thực Tế:': 'Actual CPI Bid:',
    'Lượt Xem Ads / DAU / Ngày (Impressions):': 'Ad Impressions / DAU / Day:',
    '📈 Kết Quả Tính Toán Điểm Hòa Vốn & Lợi Nhuận': '📈 Break-Even & Net Margin Calculation',
    'ARPDAU Hàng Ngày:': 'Daily ARPDAU:',
    'D30 LTV Ước Tính:': 'Projected D30 LTV:',
    'Trần CPI Tối Đa (Margin 30%):': 'Max CPI Ceiling (30% Margin):',
    'Biên Lợi Nhuận Ròng:': 'Net Profit Margin:',
    '🟢 TRẠNG THÁI: SIÊU LÃI (PROFITABLE). Giá thầu CPI $0.08 nằm dưới trần hòa vốn $0.097. Studio có thể tăng ngân sách thêm 20% an toàn!': '🟢 STATUS: PROFITABLE. CPI $0.08 is safely below the $0.097 break-even ceiling. Safe to scale budget +20%!',
    'TRẠNG THÁI: SIÊU LÃI (PROFITABLE).': 'STATUS: PROFITABLE.',
    'TRẠNG THÁI: HÒA VỐN MỎNG (BREAK-EVEN).': 'STATUS: THIN BREAK-EVEN.',
    'TRẠNG THÁI: LỖ VỐN (BURNING MONEY)!': 'STATUS: UNPROFITABLE (BURNING BUDGET)!',
    '🎯 NHIỆM VỤ THỰC HÀNH TẠI GOOGLE PLAY CONSOLE EXPERIMENTS:': '🎯 LAB MISSION — GOOGLE PLAY STORE LISTING EXPERIMENTS:',
    'Đọc dải biến động chuyển đổi và độ tin cậy thống kê giữa Bản Gốc (Control) và Biến Thể Thử Nghiệm (Variant B) -> Bấm nút "Áp Dụng Biến Thể Thắng" khi độ tin cậy vượt 90% để nhận +150 XP.': 'Inspect the conversion lift interval and statistical confidence between Control and Variant B -> Click "Apply Winner" once confidence exceeds 90% to earn +150 XP.',
    'Bản Gốc (Bản A - Kiểm Soát)': 'Current Listing (Variant A - Control)',
    '50% LƯU LƯỢNG': '50% TRAFFIC',
    'Icon cũ: Loa màu xanh đơn giản, không có callout': 'Old icon: Plain blue speaker without visual callout',
    'Lượt xem trang:': 'Store listing visitors:',
    '• Lượt cài đặt:': '• Installs:',
    'Biến Thể Thử Nghiệm (Bản B - Icon 165Hz)': 'Test Variant (Variant B - 165Hz Icon)',
    'Icon mới: Sóng âm 165Hz viền đỏ + Hiệu ứng nước bắn ra': 'New icon: Red-ring 165Hz sonic wave + water splash visual',
    'CVR: 30.0% (+20.0% Chuyển Đổi!)': 'CVR: 30.0% (+20.0% Conversion Lift!)',
    '📊 Độ Tin Cậy Thống Kê (Statistical Confidence)': '📊 Statistical Confidence Interval',
    'Khoảng biến động ước tính:': 'Estimated lift range:',
    '+5.2% đến +18.4%': '+5.2% to +18.4%',
    '(Toàn bộ nằm ở vùng xanh dương)': '(Entirely positive lift zone)',
    'ĐỘ TIN CẬY: 96.4% (> 90% CHUẨN)': 'CONFIDENCE: 96.4% (> 90% THRESHOLD)',
    'Áp Dụng Biến Thể Thắng (Apply Winner) (+150 XP)': 'Apply Winning Variant (+150 XP)',
    '🏆 Áp Dụng Biến Thể Thắng (+150 XP)': '🏆 Apply Winning Variant (+150 XP)',
    '✓ ĐÃ ÁP DỤNG THÀNH CÔNG LÀM MẶC ĐỊNH (CVR: 30.0%)': '✓ APPLIED AS DEFAULT LISTING (CVR: 30.0%)',
    '✓ ĐÃ ÁP DỤNG BIẾN THỂ B (CVR: 30%)': '✓ VARIANT B APPLIED (CVR: 30%)',
    '🎯 NHIỆM VỤ THỰC HÀNH TẠI SOCIALPETA CREATIVE SPY:': '🎯 LAB MISSION — SOCIALPETA CREATIVE SPY:',
    'Lọc các quảng cáo đối thủ chạy liên tục trên 30 ngày -> Bóc tách kịch bản 3 phân cảnh (Hook - Hold - CTA) -> Sao chép kịch bản hoặc xuất brief dựng video cho Designer / Video Editor.': 'Filter competitor ads running 30+ days -> Deconstruct the 3-act storyboard (Hook - Hold - CTA) -> Copy script or export brief for your Video Editor.',
    'Bóc Tách Kịch Bản Mẫu 3 Phân Cảnh (15s UAC Storyboard)': '3-Act Creative Storyboard Breakdown (15s UAC Video)',
    'CẢNH 1: HOOK 3S (0.0s - 3.0s)': 'SCENE 1: 3S HOOK (0.0s – 3.0s)',
    'Cảnh quay cận cảnh điện thoại rơi vào bồn nước, bong bóng nổi lên, màng loa rè tậm tịt chói tai. Text: "NƯỚC VÀO LOA? CỨU NGAY!"': 'Close-up of phone dropping into water sink, air bubbles rising, muffled crackling speaker. Overlay: "WATER IN SPEAKER? FIX NOW!"',
    'CẢNH 2: HOLD & DEMO (3.0s - 12.0s)': 'SCENE 2: HOLD & DEMO (3.0s – 12.0s)',
    'Giao diện app bật tần số 165Hz Clear Sound. Hiệu ứng slow-motion giọt nước rung bắn ra ngoài. Âm thanh chuyển từ rè sang trong veo.': 'App UI triggers 165Hz Clear Sound pulse. Slow-motion droplets vibrate out of speaker grill. Audio shifts from muffled to crystal clear.',
    'CẢNH 3: CTA STORE (12.0s - 15.0s)': 'SCENE 3: STORE CTA (12.0s – 15.0s)',
    'Huy hiệu "Loa Sạch 100%". Ngón tay bấm nút Tải ngay trên Google Play. Lời kêu gọi: "Tải miễn phí trên Google Play - Không cần ra tiệm!"': '"100% Clean Speaker" badge. Finger taps Install on Google Play. CTA: "Download Free on Google Play — Skip the Repair Shop!"',
    '📋 Sao Chép Kịch Bản Dựng Video': '📋 Copy Video Script',
    '🎬 Xuất Brief Kỹ Thuật Cho Video Editor': '🎬 Export Video Editor Brief',
    'Gợi ý: Bạn có thể chuyển đổi linh hoạt giữa các trình giả lập và tài liệu học bất kỳ lúc nào.': 'Tip: Switch seamlessly between live simulators and curriculum docs anytime.',
    'Hồ Sơ Ấn Phẩm Portfolio Chuẩn Studio Thực Tế': 'Studio-Grade UA Portfolio Deliverable Template',
    'Template tài liệu & sản phẩm đầu ra chuẩn doanh nghiệp mang đi phỏng vấn': 'Production-ready deliverable templates you can showcase in UA interviews',
    '📦 TÊN SẢN PHẨM PORTFOLIO:': '📦 PORTFOLIO DELIVERABLE:',
    '👁️ BẢN PREVIEW CHI TIẾT SẢN PHẨM MẪU CỦA STUDIO:': '👁️ STUDIO REFERENCE PREVIEW:',
    '💡 Bạn có thể áp dụng nguyên mẫu template này vào công việc thực tế tại studio.': '💡 Adapt this exact studio template directly to your live UA workflow.',
    'Sao Chép Mẫu': 'Copy Template',
    'Bảng Ma Trận Lộ Trình (Google Sheet Model)': 'Roadmap Matrix (Studio Sheet Model)',
    'Thẻ Chi Tiết Từng Tuần (Task & SOP)': 'Weekly Breakdown Cards (Task & SOP)',
    'Báo Cáo Checkpoint Tuần (Mentor 1:1)': 'Weekly Checkpoint Report (1:1 Review)',
    'NHÓM CÔNG VIỆC': 'WORKSTREAM',
    'TASK / NHIỆM VỤ CHI TIẾT': 'DETAILED TASKS',
    'THÁNG 1 (NỀN TẢNG & ĐA KÊNH)': 'MONTH 1 (FOUNDATIONS & MULTI-CHANNEL)',
    'THÁNG 2 (SCALE & TỐT NGHIỆP)': 'MONTH 2 (SCALING & GRADUATION)',
    'CHECK POINT ĐẦU RA': 'OUTPUT CHECKPOINT',
    'Chi tiết công việc cần làm (Standard Operating Procedure):': 'Standard Operating Procedure (SOP):',
    'Tools sử dụng:': 'Tools used:',
    'Lưu ý từ Lead / Mentor:': 'Lead UA / Mentor Note:',
    'Gửi Báo Cáo Tuần Cho Mentor': 'Submit Weekly Report',
    '1. TASK ĐƯỢC GIAO TRONG TUẦN:': '1. ASSIGNED WEEKLY TASKS:',
    '2. KẾT QUẢ ĐẠT ĐƯỢC:': '2. RESULTS ACHIEVED:',
    '3. KHÓ KHĂN NẾU CÓ:': '3. BLOCKERS / CHALLENGES:',
    '4. GIẢI PHÁP ĐỀ XUẤT:': '4. PROPOSED SOLUTIONS:',
  };

  // 2) Dynamic Regex Pattern Rules (evaluated in order when exact lookup misses)
  var PATTERN_RULES = [
    [/Xem lại và đăng\s*\((\d+)\)/g, 'Review and publish ($1)'],
    [/Kết quả từ\s*(\d+)\s*chiến dịch/gi, 'Results from $1 campaigns'],
    [/Kết quả từ\s*(\d+)\s*nhóm quảng cáo/gi, 'Results from $1 ad sets'],
    [/Kết quả từ\s*(\d+)\s*quảng cáo/gi, 'Results from $1 ads'],
    [/Tổng cộng:\s*Tài khoản\s*\((\d+)\s*chiến dịch\)/gi, 'Total: Account ($1 campaigns)'],
    [/Tổng cộng:\s*Tài khoản\s*\((\d+)\s*nhóm quảng cáo\)/gi, 'Total: Account ($1 ad groups)'],
    [/Đề xuất\s*\(([\d.,]+%)\)/g, function (_, pct) { return 'Recommendations (' + pct.replace(',', '.') + ')'; }],
    [/Hôm nay:\s*(\d+)\s*Tháng\s*(\d+),\s*(\d{4})/gi, function (_, d, m, y) {
      return 'Today: ' + (MONTH_LONG[parseInt(m, 10)] || ('Month ' + m)) + ' ' + d + ', ' + y;
    }],
    [/(\d+)\s*Thg\s*(\d+)\s*[–-]\s*(\d+)\s*Thg\s*(\d+),\s*(\d{4})/gi, function (_, d1, m1, d2, m2, y) {
      return (MONTH_SHORT[parseInt(m1, 10)] || ('M' + m1)) + ' ' + d1 + ' – ' + (MONTH_SHORT[parseInt(m2, 10)] || ('M' + m2)) + ' ' + d2 + ', ' + y;
    }],
    [/(\d+)\s*Thg\s*(\d+)/gi, function (_, d, m) {
      return (MONTH_SHORT[parseInt(m, 10)] || ('M' + m)) + ' ' + d;
    }],
    [/Chi phí Tháng\s*(\d+)\/(\d{4})/gi, function (_, m, y) {
      return (MONTH_SHORT[parseInt(m, 10)] || ('M' + m)) + ' ' + y + ' Spend';
    }],
    [/(\d+)\s*ngày qua\s*\(([^)]+)\)/gi, 'Last $1 days ($2)'],
    [/(\d+)\s*ngày gần nhất/gi, 'Last $1 days'],
    [/(\d+)\s*chiến dịch đang phân phối/gi, '$1 active campaigns'],
    [/(\d+)\s*nhóm quảng cáo Learning Limited/gi, '$1 Learning Limited ad sets'],
    [/Giai đoạn học hỏi\s*\(([^)]+)\)/gi, 'Learning ($1)'],
    [/(\d+)\s*\/\s*(\d+)\s*ký tự/gi, '$1/$2 chars'],
    [/(\d+)\s*từ khóa/gi, '$1 keywords'],
    [/CBO\s*\(([^)]+)\/ngày\)/gi, 'CBO ($1/day)'],
    [/(\$[\d.,]+)\s*\/\s*ngày/gi, '$1/day'],
    [/(\$[\d.,]+)\s*\/\s*tháng/gi, '$1/month'],
    [/(\$[\d.,]+)\s*TB\b/g, '$1 Avg'],
    [/(\d+)\s*phút trước/gi, '$1 mins ago'],
    [/(\d+)\s*giờ trước/gi, '$1 hours ago'],
    [/Hôm qua lúc\s*(\d+:\d+)/gi, 'Yesterday at $1'],
    [/(\d+)\s*vị trí/gi, '$1 placements'],
    [/(\d+(?:\.\d+)?)\s*lượt\b/gi, '$1 views'],
    [/Còn\s*(\d+)s/gi, '$1s left'],
    [/Chạy liên tục:\s*(\d+)\s*ngày/gi, 'Active run: $1 days'],
    [/Vòng đời:\s*(\d+)\s*ngày/gi, 'Lifespan: $1 days'],
    [/Tất Cả\s*\((\d+)\s*Câu\)/gi, 'All ($1 Questions)'],
    [/(\d+)\s*\/\s*(\d+)\s*Câu\s*\(([\d.%]+)\)/gi, '$1 / $2 Questions ($3)'],
    [/\/\s*(\d+)\s*câu hỏi/gi, '/ $1 questions'],
    [/Hiển thị:\s*([\d.,]+)\s*•\s*CVR:\s*([\d.%]+)\s*•\s*IPM:\s*([\d.]+)/gi, 'Impr: $1 • CVR: $2 • IPM: $3'],
    [/Hiển thị:\s*([\d.,]+)\s*•\s*CTR:\s*([\d.%]+)\s*•\s*IPM:\s*([\d.]+)/gi, 'Impr: $1 • CTR: $2 • IPM: $3'],
    [/Hiển thị:\s*([\d.,]+)\s*•\s*CTR:\s*([\d.%]+)\s*•\s*Đóng góp ổn định/gi, 'Impr: $1 • CTR: $2 • Steady contributor'],
    [/Hiển thị:\s*([\d.,]+)\s*•\s*CTR:\s*([\d.%]+)\s*•\s*Cần thay thế!/gi, 'Impr: $1 • CTR: $2 • Replace soon!'],
    [/Hiển thị:\s*([\d.,]+)\s*•\s*CTR:\s*([\d.%]+)/gi, 'Impr: $1 • CTR: $2'],
    [/Tuần\s*(\d+)\s*\(([^)]+)\)/gi, 'Week $1 ($2)'],
    [/Tuần\s*(\d+)/gi, 'Week $1'],
    [/Tháng\s*(\d+)/gi, 'Month $1'],
    [/- Bản sao\b/g, '- Copy'],
    [/Tuyệt vời!\s*Ngân sách\s*(\$[\d.,]+)\/ngày đạt/gi, 'Great! Daily budget $1/day achieves'],
    [/\(([^)]+)\),\s*vượt xa ngưỡng tối thiểu 50x\s*\(([^)]+)\/ngày\)\s*để máy học Google đạt\s*([^ ]+)\s*cài đặt\/tuần và thoát Learning Phase nhanh chóng\./gi, '($1), well above the 50× minimum ($2/day) so Google ML captures $3 installs/week and exits Learning fast.'],
  ];

  // 3) Longest-First Phrase Replacements (fallback ONLY when text still contains Vietnamese chars)
  var PHRASE_MAP = [
    ['Chuyên viên User Acquisition', 'User Acquisition Specialist'],
    ['Chuyên Viên UA Marketing', 'UA Marketing Specialist'],
    ['Chiến dịch ứng dụng', 'App Campaign'],
    ['Nhóm quảng cáo', 'Ad Set'],
    ['nhóm quảng cáo', 'ad set'],
    ['Lượt cài đặt ứng dụng', 'App Installs'],
    ['Lượt cài đặt App', 'App Installs'],
    ['Lượt cài đặt', 'Installs'],
    ['lượt cài đặt', 'installs'],
    ['Lượt hiển thị', 'Impressions'],
    ['lượt hiển thị', 'impressions'],
    ['Lượt nhấp', 'Clicks'],
    ['Người tiếp cận', 'Reach'],
    ['Số tiền đã chi tiêu', 'Amount spent'],
    ['Tổng chi tiêu', 'Total spend'],
    ['Tổng chi phí', 'Total cost'],
    ['Tổng ngân sách', 'Total budget'],
    ['Ngân sách hàng ngày', 'Daily budget'],
    ['Ngân sách trọn đời', 'Lifetime budget'],
    ['Ngân sách', 'Budget'],
    ['ngân sách', 'budget'],
    ['Chiến lược giá thầu', 'Bid strategy'],
    ['Giá thầu mục tiêu', 'Target bid'],
    ['Giá thầu', 'Bid'],
    ['giá thầu', 'bid'],
    ['Trạng thái', 'Status'],
    ['Đang hoạt động', 'Active'],
    ['Đang phân phối', 'Delivering'],
    ['Đã tạm dừng', 'Paused'],
    ['Đủ điều kiện', 'Eligible'],
    ['Đang học máy', 'Learning'],
    ['Đang tắt', 'Off'],
    ['Đã tắt', 'Off'],
    ['Tắt/Bật', 'Off/On'],
    ['Bật/Tắt', 'On/Off'],
    ['Tạm dừng', 'Pause'],
    ['Bật lại', 'Resume'],
    ['Chiến dịch', 'Campaign'],
    ['chiến dịch', 'campaign'],
    ['Quảng cáo', 'Ad'],
    ['quảng cáo', 'ad'],
    ['Tài sản', 'Assets'],
    ['Đối tượng', 'Audience'],
    ['Vị trí địa lý', 'Locations'],
    ['Vị trí hiển thị', 'Placement'],
    ['Vị trí', 'Placement'],
    ['Thanh toán', 'Billing'],
    ['Báo cáo', 'Report'],
    ['Thông báo', 'Notifications'],
    ['Cài đặt', 'Settings'],
    ['Chỉnh sửa', 'Edit'],
    ['Nhân bản', 'Duplicate'],
    ['Sao chép', 'Copy'],
    ['Tải xuống', 'Download'],
    ['Xuất bản', 'Publish'],
    ['Xem lại', 'Review'],
    ['Xem biểu đồ', 'View charts'],
    ['Xem dữ liệu', 'View data'],
    ['Phân phối', 'Delivery'],
    ['Phân đoạn', 'Segment'],
    ['Chi phí', 'Cost'],
    ['Doanh thu', 'Revenue'],
    ['Lợi nhuận ròng', 'Net profit'],
    ['Lợi nhuận', 'Profit'],
    ['Hòa vốn', 'Break-even'],
    ['Hoàn vốn', 'Payback'],
    ['Sự kiện', 'Event'],
    ['sự kiện', 'event'],
    ['Ứng dụng', 'App'],
    ['ứng dụng', 'app'],
    ['Thiết bị', 'Device'],
    ['thiết bị', 'device'],
    ['Quốc gia', 'Country'],
    ['Khu vực', 'Region'],
    ['Ngôn ngữ', 'Language'],
    ['Tiêu đề', 'Headline'],
    ['Mô tả', 'Description'],
    ['Từ khóa', 'Keyword'],
    ['từ khóa', 'keyword'],
    ['Mục tiêu', 'Goal'],
    ['mục tiêu', 'goal'],
    ['Hiệu suất', 'Performance'],
    ['Kết quả', 'Results'],
    ['Trung bình', 'Average'],
    ['trung bình', 'avg.'],
    ['Đề xuất', 'Recommendations'],
    ['Khuyến nghị', 'Recommendation'],
    ['Thông tin chi tiết', 'Insights'],
    ['Chi tiết', 'Details'],
    ['Cơ hội', 'Opportunity'],
    ['Hệ điều hành', 'OS'],
    ['Miễn phí', 'Free'],
    ['miễn phí', 'free'],
    ['Tài khoản', 'Account'],
    ['tài khoản', 'account'],
    ['Công cụ', 'Tools'],
    ['Bản nháp', 'Draft'],
    ['bản nháp', 'draft'],
    ['Tất cả', 'All'],
    ['Không bắt buộc', 'Optional'],
    ['Tùy chọn', 'Optional'],
    ['Khuyên dùng', 'Recommended'],
    ['/ngày', '/day'],
    ['/tháng', '/month'],
    ['ngày', 'days'],
    ['tuần', 'week'],
    ['tháng', 'month'],
  ];

  // Storage for lossless two-way restoration
  var origTextMap = new WeakMap();
  var origAttrMap = new WeakMap();
  var origValMap = new WeakMap();

  var simLang = 'en';
  var isApplying = false;
  var observer = null;
  var pendingRoots = new Set();
  var flushTimer = null;

  function translateText(raw) {
    if (!raw) return raw;
    var trimmed = raw.replace(/\s+/g, ' ').trim();
    if (!trimmed) return raw;

    var leadMatch = raw.match(/^\s*/);
    var trailMatch = raw.match(/\s*$/);
    var lead = leadMatch ? leadMatch[0] : '';
    var trail = trailMatch ? trailMatch[0] : '';

    // 1. Exact lookup
    if (Object.prototype.hasOwnProperty.call(EXACT_MAP, trimmed)) {
      return lead + EXACT_MAP[trimmed] + trail;
    }

    // Only apply regex/phrase fallback if text actually has Vietnamese diacritics
    if (!VI_RE.test(trimmed)) return raw;

    var out = trimmed;

    // 2. Pattern rules
    for (var i = 0; i < PATTERN_RULES.length; i++) {
      var rule = PATTERN_RULES[i];
      out = out.replace(rule[0], rule[1]);
    }

    // Re-check exact map after pattern normalization
    if (Object.prototype.hasOwnProperty.call(EXACT_MAP, out)) {
      return lead + EXACT_MAP[out] + trail;
    }

    // 3. Phrase fallback if Vietnamese characters remain
    if (VI_RE.test(out)) {
      for (var j = 0; j < PHRASE_MAP.length; j++) {
        var pair = PHRASE_MAP[j];
        if (out.indexOf(pair[0]) !== -1) {
          out = out.split(pair[0]).join(pair[1]);
        }
      }
    }

    return out === trimmed ? raw : (lead + out + trail);
  }

  function isSkippedElement(el) {
    if (!el || el.nodeType !== 1) return false;
    var tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'CODE' || tag === 'PRE') {
      return true;
    }
    var id = el.id || '';
    if (
      id === 'certModalOverlay' ||
      id === 'uaFloatingDonateRoot' ||
      id === 'academyLessonContent' ||
      id === 'academyLessonQuizCard' ||
      id === 'appspyHeaderShell' ||
      id === 'appspyChartsPanel' ||
      id === 'appspyDetailModal'
    ) {
      return true;
    }
    return false;
  }

  function hasSkippedAncestor(node) {
    var cur = node.nodeType === 1 ? node : node.parentElement;
    while (cur && cur !== document.body) {
      if (isSkippedElement(cur)) return true;
      cur = cur.parentElement;
    }
    return false;
  }

  function translateElementAttrs(el, toEn) {
    if (!el || el.nodeType !== 1 || isSkippedElement(el)) return;
    var attrs = ['placeholder', 'title', 'aria-label'];
    var saved = origAttrMap.get(el);

    if (!toEn) {
      if (saved) {
        for (var k in saved) {
          if (Object.prototype.hasOwnProperty.call(saved, k)) {
            el.setAttribute(k, saved[k]);
          }
        }
      }
      if ((el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && el.type === 'text')) && origValMap.has(el)) {
        var origV = origValMap.get(el);
        if (el.value === translateText(origV)) {
          el.value = origV;
        }
      }
      return;
    }

    for (var i = 0; i < attrs.length; i++) {
      var name = attrs[i];
      var val = el.getAttribute(name);
      if (val && VI_RE.test(val)) {
        var next = translateText(val);
        if (next !== val) {
          if (!saved) {
            saved = {};
            origAttrMap.set(el, saved);
          }
          if (saved[name] === undefined) saved[name] = val;
          el.setAttribute(name, next);
        }
      }
    }

    // Translate default Vietnamese sample copy inside simulator textareas / text inputs (only if untouched)
    if (
      (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && el.type === 'text')) &&
      el.id !== 'certCandidateNameInput' &&
      el.value &&
      VI_RE.test(el.value)
    ) {
      var translatedVal = translateText(el.value);
      if (translatedVal !== el.value) {
        if (!origValMap.has(el)) origValMap.set(el, el.value);
        el.value = translatedVal;
      }
    }
  }

  function processSubtree(rootNode, toEn) {
    if (!rootNode) return;
    if (rootNode.nodeType === 3) {
      if (hasSkippedAncestor(rootNode)) return;
      if (!toEn) {
        if (origTextMap.has(rootNode)) {
          rootNode.nodeValue = origTextMap.get(rootNode);
        }
      } else {
        var cur = rootNode.nodeValue || '';
        if (VI_RE.test(cur)) {
          var next = translateText(cur);
          if (next !== cur) {
            if (!origTextMap.has(rootNode)) origTextMap.set(rootNode, cur);
            rootNode.nodeValue = next;
          }
        }
      }
      return;
    }

    if (rootNode.nodeType !== 1 || hasSkippedAncestor(rootNode)) return;

    translateElementAttrs(rootNode, toEn);

    // Elements for attributes & default values
    var attrEls = rootNode.querySelectorAll('[placeholder], [title], [aria-label], textarea, input[type="text"]');
    for (var a = 0; a < attrEls.length; a++) {
      if (!hasSkippedAncestor(attrEls[a])) {
        translateElementAttrs(attrEls[a], toEn);
      }
    }

    // Text nodes (including <option>, SVG <text>, buttons, table cells, spans, labels)
    var walker = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var parent = node.parentElement;
        if (!parent || hasSkippedAncestor(parent)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });

    var textNodes = [];
    var n;
    while ((n = walker.nextNode())) {
      textNodes.push(n);
    }

    for (var i = 0; i < textNodes.length; i++) {
      var tn = textNodes[i];
      if (!toEn) {
        if (origTextMap.has(tn)) {
          tn.nodeValue = origTextMap.get(tn);
        }
      } else {
        var orig = origTextMap.has(tn) ? origTextMap.get(tn) : (tn.nodeValue || '');
        if (!VI_RE.test(orig)) continue;
        var out = translateText(orig);
        if (out !== tn.nodeValue) {
          if (!origTextMap.has(tn)) origTextMap.set(tn, orig);
          tn.nodeValue = out;
        }
      }
    }
  }

  function applySimLanguage(lang, specificRoot) {
    simLang = lang === 'vi' ? 'vi' : 'en';
    isApplying = true;
    try {
      processSubtree(specificRoot || document.body, simLang === 'en');
    } finally {
      isApplying = false;
    }
  }

  function flushMutations() {
    flushTimer = null;
    if (simLang !== 'en' || pendingRoots.size === 0) {
      pendingRoots.clear();
      return;
    }
    var roots = Array.from(pendingRoots);
    pendingRoots.clear();
    isApplying = true;
    try {
      for (var i = 0; i < roots.length; i++) {
        if (document.body.contains(roots[i])) {
          processSubtree(roots[i], true);
        }
      }
    } finally {
      isApplying = false;
    }
  }

  function startObserver() {
    if (observer || !window.MutationObserver || !document.body) return;
    observer = new MutationObserver(function (mutations) {
      if (isApplying || simLang !== 'en') return;
      for (var i = 0; i < mutations.length; i++) {
        var m = mutations[i];
        if (m.type === 'characterData' && m.target) {
          pendingRoots.add(m.target);
        } else if (m.type === 'childList') {
          for (var j = 0; j < m.addedNodes.length; j++) {
            var added = m.addedNodes[j];
            if (added && (added.nodeType === 1 || added.nodeType === 3)) {
              pendingRoots.add(added);
            }
          }
        }
      }
      if (pendingRoots.size > 0 && !flushTimer) {
        flushTimer = setTimeout(flushMutations, 16);
      }
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  }

  // Wrap alert & confirm so simulator notifications are also translated in EN mode
  if (!window.__uaSimDialogWrapped) {
    var origAlert = window.alert;
    var origConfirm = window.confirm;
    window.alert = function (msg) {
      if (simLang === 'en' && typeof msg === 'string' && VI_RE.test(msg)) {
        return origAlert.call(window, translateText(msg));
      }
      return origAlert.apply(window, arguments);
    };
    window.confirm = function (msg) {
      if (simLang === 'en' && typeof msg === 'string' && VI_RE.test(msg)) {
        return origConfirm.call(window, translateText(msg));
      }
      return origConfirm.apply(window, arguments);
    };
    window.__uaSimDialogWrapped = true;
  }

  // Hook into setUaCourseLanguage so toggling EN / VI immediately translates or restores all simulators & modals
  function hookLanguageSwitcher() {
    if (typeof window.setUaCourseLanguage === 'function' && !window.__uaSimLangHooked) {
      var origSetLang = window.setUaCourseLanguage;
      window.setUaCourseLanguage = function (lang, updateUrl) {
        var res = origSetLang.apply(this, arguments);
        applySimLanguage(lang);
        return res;
      };
      window.__uaSimLangHooked = true;
    }
  }

  // Also hook switchTab so switching to Meta / Google / TikTok / MMP / ASO ensures instant translation
  function hookTabSwitcher() {
    if (typeof window.switchTab === 'function' && !window.__uaSimTabHooked) {
      var origSwitchTab = window.switchTab;
      window.switchTab = function () {
        var res = origSwitchTab.apply(this, arguments);
        if (simLang === 'en') {
          setTimeout(function () {
            applySimLanguage('en');
          }, 0);
        }
        return res;
      };
      window.__uaSimTabHooked = true;
    }
  }

  function detectLangFallback() {
    try {
      var htmlLang = (document.documentElement.lang || '').toLowerCase();
      if (htmlLang === 'vi' || htmlLang === 'en') return htmlLang;
      var path = window.location.pathname || '';
      if (path.indexOf('/vi') !== -1) return 'vi';
    } catch (e) {}
    return 'en';
  }

  function bootSimI18n() {
    hookLanguageSwitcher();
    hookTabSwitcher();
    startObserver();
    applySimLanguage(detectLangFallback());
  }

  window.applyUaSimLanguage = applySimLanguage;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      setTimeout(bootSimI18n, 20);
    });
  } else {
    setTimeout(bootSimI18n, 20);
  }
})();
