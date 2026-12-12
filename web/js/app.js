// AffiNet VN v5.0 — Hardened Full-Stack Client Engine
// 100% Zero innerHTML • Strict Affiliate ID Regex • Stale-While-Revalidate • 4-Tab Smart Nav • JSON Backup/Restore • Canvas Viral Card
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const AFF_ID_RE = /^[A-Za-z0-9_-]{4,30}$/;
  const EMBEDDED_FALLBACK_DEALS = [{ "id": "sp-01", "cat": "golf", "catLabel": "Golf", "name": "Thảm tập Golf Putting 2 Color PGM loại cao cấp có đường bóng về chính hãng", "price": 825000, "estCommPct": 7, "platform": "Shopee VN", "tag": "⭐ 4.96★", "note": "⭐ 4.96/5 • Đã bán 4k+ trên Shopee VN — sản phẩm bán chạy hoa hồng thật.", "url": "https://shopee.vn/product/1236242837/24926018740", "cleanUrl": "https://shopee.vn/product/1236242837/24926018740", "image": "/img/prod/sp-01.jpg", "status": "live", "updatedAt": "2026-12-10T13:27:49+07:00", "verifiedRef": true }, { "id": "sp-03", "cat": "golf", "catLabel": "Golf", "name": "Găng Tay Da FJ Golf Da Cừu mềm êm bám gậy chuẩn sân 18 hố", "price": 170000, "estCommPct": 13, "platform": "Shopee VN", "tag": "🔥 13% Xtra", "note": "⭐ 4.89/5 • Đã bán 1k+ trên Shopee VN — sản phẩm bán chạy hoa hồng thật.", "url": "https://shopee.vn/product/292974462/42301865802", "cleanUrl": "https://shopee.vn/product/292974462/42301865802", "image": "/img/prod/sp-03.jpg", "status": "live", "updatedAt": "2026-12-10T13:27:49+07:00", "verifiedRef": true }, { "id": "sp-27", "cat": "cosmetics", "catLabel": "Mỹ phẩm", "name": "Máy Cạo Râu Philips S1882/00 Series 1000 cao cấp lưỡi PowerCut chống nước", "price": 879300, "estCommPct": 9.5, "platform": "Shopee VN", "tag": "⭐ 4.92★", "note": "⭐ 4.92/5 • Đã bán 1k+ trên Shopee VN — sản phẩm bán chạy hoa hồng thật.", "url": "https://shopee.vn/product/463600061/45259615240", "cleanUrl": "https://shopee.vn/product/463600061/45259615240", "image": "/img/prod/sp-27.jpg", "status": "live", "updatedAt": "2026-12-10T13:27:49+07:00", "verifiedRef": true }, { "id": "sp-25", "cat": "cosmetics", "catLabel": "Mỹ phẩm", "name": "Serum Sáng Da [Arencia] Vitamin C Booster Shot 30ml chính hãng Hàn Quốc", "price": 396000, "estCommPct": 17.5, "platform": "Shopee VN", "tag": "🔥 17.5% Xtra", "note": "⭐ 4.94/5 • Đã bán 40k+ trên Shopee VN — sản phẩm bán chạy hoa hồng thật.", "url": "https://shopee.vn/product/1370697851/47752024172", "cleanUrl": "https://shopee.vn/product/1370697851/47752024172", "image": "/img/prod/sp-25.jpg", "status": "live", "updatedAt": "2026-12-10T13:27:49+07:00", "verifiedRef": true }, { "id": "sp-15", "cat": "fashion", "catLabel": "Thời trang", "name": "Áo Polo Crop Thể Thao Nữ PICK N MIX ROS vải mát lạnh tôn dáng Golf/Pickleball", "price": 484000, "estCommPct": 17, "platform": "Shopee VN", "tag": "🔥 17% Xtra", "note": "⭐ 5.0/5 • Đã bán 193 trên Shopee VN — sản phẩm bán chạy hoa hồng thật.", "url": "https://shopee.vn/product/1909772059/51816482289", "cleanUrl": "https://shopee.vn/product/1909772059/51816482289", "image": "/img/prod/sp-15.jpg", "status": "live", "updatedAt": "2026-12-10T13:27:49+07:00", "verifiedRef": true }, { "id": "sp-16", "cat": "fashion", "catLabel": "Thời trang", "name": "Áo Polo Nữ PM PICKNMIX vải cá sấu Tici cao cấp Form Fit Golf/Tennis/Pickleball", "price": 396000, "estCommPct": 17, "platform": "Shopee VN", "tag": "🔥 17% Xtra", "note": "⭐ 4.95/5 • Đã bán 385 trên Shopee VN — sản phẩm bán chạy hoa hồng thật.", "url": "https://shopee.vn/product/1909772059/40884379497", "cleanUrl": "https://shopee.vn/product/1909772059/40884379497", "image": "/img/prod/sp-16.jpg", "status": "live", "updatedAt": "2026-12-10T13:27:49+07:00", "verifiedRef": true }, { "id": "sp-08", "cat": "pickleball", "catLabel": "Pickleball", "name": "Vợt Pickleball Kamito Alpha 2 Carbon Toray nhám bám bóng chuẩn thi đấu", "price": 1699000, "estCommPct": 12, "platform": "Shopee VN", "tag": "🔥 12% Xtra", "note": "⭐ 4.93/5 • Đã bán 1k+ trên Shopee VN — sản phẩm bán chạy hoa hồng thật.", "url": "https://shopee.vn/product/353619944/49059486805", "cleanUrl": "https://shopee.vn/product/353619944/49059486805", "image": "/img/prod/sp-08.jpg", "status": "live", "updatedAt": "2026-12-10T13:27:49+07:00", "verifiedRef": true }, { "id": "sp-11", "cat": "pickleball", "catLabel": "Pickleball", "name": "Bóng Pickleball LT48 siêu bền chuẩn thi đấu công nghệ ép 2 mảnh", "price": 75000, "estCommPct": 22, "platform": "Shopee VN", "tag": "🔥 22% Xtra", "note": "⭐ 4.29/5 • Đã bán 2k+ trên Shopee VN — sản phẩm bán chạy hoa hồng thật.", "url": "https://shopee.vn/product/1382481369/49713723182", "cleanUrl": "https://shopee.vn/product/1382481369/49713723182", "image": "/img/prod/sp-11.jpg", "status": "live", "updatedAt": "2026-12-10T13:27:49+07:00", "verifiedRef": true }, { "id": "sp-30", "cat": "home", "catLabel": "GIA DỤNG", "tag": "BÁN CHẠY", "platform": "Shopee VN", "name": "Bình Nước Giữ Nhiệt ROCKBROS Thép Không Gỉ 304 Thể Thao Ngoài Trời Du Lịch Chống Rò Rỉ Dung Tích Lớn Chính Hãng", "price": 408500, "estCommPct": 8.5, "url": "https://shopee.vn/product/235346769/24068724363", "cleanUrl": "https://shopee.vn/product/235346769/24068724363", "image": "/img/prod/sp-30.jpg", "note": "4.92⭐ • 1k+ đã bán • Shopee Mall • Hoa hồng Xtra", "status": "live", "updatedAt": "2026-12-10T11:47:47Z" }, { "id": "sp-35", "cat": "home", "catLabel": "GIA DỤNG", "tag": "BÁN CHẠY", "platform": "Shopee VN", "name": "Ghế Tựa Lưng Công Thái Học CAO CẤP, Chỉnh Dáng Ngồi Đúng, Thư Giãn Cột Sống - 99 HomeLive", "price": 275000, "estCommPct": 7.5, "url": "https://shopee.vn/product/34047390/28314868486", "cleanUrl": "https://shopee.vn/product/34047390/28314868486", "image": "/img/prod/sp-35.jpg", "note": "40k+ đã bán • 6k+ đánh giá • Hoa hồng Xtra", "status": "live", "updatedAt": "2026-12-10T11:47:47Z" }, { "id": "sp-41", "cat": "auto", "catLabel": "PHỤ KIỆN Ô TÔ", "tag": "BÁN CHẠY", "platform": "Shopee VN", "name": "[FNKvision] Thẻ nhớ tốc độ cao Micro SD 16G/32G/64G/128G, dùng cho Yoosee camera giám sát, camera hành trình", "price": 199000, "estCommPct": 6.5, "url": "https://shopee.vn/product/816505872/21647977412", "cleanUrl": "https://shopee.vn/product/816505872/21647977412", "image": "/img/prod/sp-41.jpg", "note": "4.85⭐ • 9k+ đã bán • Hoa hồng Xtra", "status": "live", "updatedAt": "2026-12-10T11:47:47Z" }, { "id": "sp-38", "cat": "auto", "catLabel": "PHỤ KIỆN Ô TÔ", "tag": "BÁN CHẠY", "platform": "Shopee VN", "name": "Tẩu sạc ô tô C6 tích hợp đèn led chiếu trần sao, Tẩu Sạc Nhanh ô tô 120W 4-in-1 Bộ sạc xe hơi USB Type-C", "price": 149999, "estCommPct": 7.5, "url": "https://shopee.vn/product/1231685022/27282199524", "cleanUrl": "https://shopee.vn/product/1231685022/27282199524", "image": "/img/prod/sp-38.jpg", "note": "4.77⭐ • 10k+ đã bán • Hoa hồng Xtra", "status": "live", "updatedAt": "2026-12-10T11:47:47Z" }, { "id": "sp-19", "cat": "tools", "catLabel": "Văn phòng & Công cụ", "name": "Bộ Sạc Nhanh Nexsmart 20W/30W GaN Pro + Dây Silicone mềm chống cháy", "price": 219000, "estCommPct": 10.5, "platform": "Shopee VN", "tag": "⭐ 4.92★", "note": "⭐ 4.92/5 • Đã bán 70k+ trên Shopee VN — sản phẩm bán chạy hoa hồng thật.", "url": "https://shopee.vn/product/1373370665/50563977390", "cleanUrl": "https://shopee.vn/product/1373370665/50563977390", "image": "/img/prod/sp-19.jpg", "status": "live", "updatedAt": "2026-12-10T13:27:49+07:00", "verifiedRef": true }, { "id": "sp-20", "cat": "tools", "catLabel": "Văn phòng & Công cụ", "name": "Đèn Treo Màn Hình Máy Tính Sidohome SG301 LED RGB cảm ứng 3 màu bảo vệ mắt", "price": 261720, "estCommPct": 7.5, "platform": "Shopee VN", "tag": "⭐ 4.92★", "note": "⭐ 4.92/5 • Đã bán 10k+ trên Shopee VN — sản phẩm bán chạy hoa hồng thật.", "url": "https://shopee.vn/product/1064883730/14698242785", "cleanUrl": "https://shopee.vn/product/1064883730/14698242785", "image": "/img/prod/sp-20.jpg", "status": "live", "updatedAt": "2026-12-10T13:27:49+07:00", "verifiedRef": true }, { "id": "sp-13", "cat": "football", "catLabel": "Bóng đá", "name": "Giày Bóng Đá Nam Nữ Vapo 17 Elit Cổ Lửng Đinh TF sân cỏ nhân tạo", "price": 873600, "estCommPct": 7, "platform": "Shopee VN", "tag": "⭐ 4.85★", "note": "⭐ 4.85/5 • Đã bán 1k+ trên Shopee VN — sản phẩm bán chạy hoa hồng thật.", "url": "https://shopee.vn/product/1695841266/46012378889", "cleanUrl": "https://shopee.vn/product/1695841266/46012378889", "image": "/img/prod/sp-13.jpg", "status": "live", "updatedAt": "2026-12-10T13:27:49+07:00", "verifiedRef": true }, { "id": "sp-12", "cat": "football", "catLabel": "Bóng đá", "name": "Giày Đá Bóng 3 Sọc Wika CT3 Nam Nữ sân cỏ nhân tạo khâu toàn bộ đế", "price": 143002, "estCommPct": 7, "platform": "Shopee VN", "tag": "⭐ 4.78★", "note": "⭐ 4.78/5 • Đã bán 60k+ trên Shopee VN — sản phẩm bán chạy hoa hồng thật.", "url": "https://shopee.vn/product/131494490/2037649468", "cleanUrl": "https://shopee.vn/product/131494490/2037649468", "image": "/img/prod/sp-12.jpg", "status": "live", "updatedAt": "2026-12-10T13:27:49+07:00", "verifiedRef": true }];


  function el(tag, attrs, text) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => {
        const v = attrs[k];
        if (v === undefined || v === null) return;
        if (k === "className") node.className = v;
        else if (k === "dataset") {
          Object.keys(v).forEach((dk) => { node.dataset[dk] = v[dk]; });
        } else node.setAttribute(k, String(v));
      });
    }
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function safeHttpUrl(raw) {
    try {
      const u = new URL(String(raw || "").trim());
      if (u.protocol === "https:" || u.protocol === "http:") return u.toString();
    } catch (e) { }
    return "";
  }

  function validateAffId(raw) {
    const s = String(raw || "").trim();
    if (!s) return { valid: true, value: "" };
    if (!AFF_ID_RE.test(s)) {
      return { valid: false, value: "", error: "Affiliate ID chỉ gồm chữ, số, gạch ngang (-), gạch dưới (_) và dài 4–30 ký tự." };
    }
    return { valid: true, value: s };
  }

  function fmt(n) {
    return Math.round(n || 0).toLocaleString("vi-VN") + " đ";
  }

  function safeReadJson(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || "null");
      return v !== null ? v : fallback;
    } catch (e) {
      return fallback;
    }
  }

  // ── Persistent State (100% Local) ──
  let curLang = localStorage.getItem("affinet_lang") === "en" ? "en" : "vi";
  const initialIdCheck = validateAffId(localStorage.getItem("affinet_kol_id") || "");
  let kolId = initialIdCheck.valid ? initialIdCheck.value : "";
  if (!initialIdCheck.valid) localStorage.removeItem("affinet_kol_id");

  let myNiches = Array.isArray(safeReadJson("affinet_my_niches", [])) ? safeReadJson("affinet_my_niches", []) : [];
  let myCartIds = Array.isArray(safeReadJson("affinet_my_cart", [])) ? safeReadJson("affinet_my_cart", []) : [];
  let linkHistory = Array.isArray(safeReadJson("affinet_link_hist", [])) ? safeReadJson("affinet_link_hist", []) : [];
  let allProducts = [...EMBEDDED_FALLBACK_DEALS];
  let activeCat = "all";
  let buyerView = "all";
  let activeFlashSlot = "all";
  let searchQuery = "";
  let sortMode = "net_desc";
  let visibleLimit = 20;
  let quickSub = "zalo_khach";
  let lastCatalogIso = new Date().toISOString();
  let lastCsvStats = {
    orders: 5,
    gmv: 6896000,
    gross: 918320,
    net: 826488,
    topSub: "hoi_golf",
    topProd: "Vợt Pickleball Carbon 16mm"
  };

  // ── PWA Service Worker Registration ──
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js").catch(() => { });
    });
  }

  let deferredInstallPrompt = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if ($("btnNativeInstallNow")) $("btnNativeInstallNow").style.display = "block";
  });

  // ── Bilingual I18N (Pure textContent — Zero innerHTML) ──
  const I18N = {
    vi: {
      btn_support: "💬 Hỗ trợ ▾",
      btn_large: "A+ Chữ To",
      btn_install: "📲 Cài App",
      sup_videos: "5 Video AI Hướng Dẫn",
      sup_bot: "Bot Trợ Lý 24/7",
      sup_tg_grp: "Nhóm Telegram KOL",
      role_kol: "💼 Tôi là KOL / Muốn Kiếm Tiền",
      role_buyer: "🛒 Tôi Chỉ Muốn Mua Hàng",
      hero_badge: "✨ MIỄN PHÍ 100% • BẢO MẬT CỤC BỘ • CHUẨN THUẾ 10% (NĐ 252/2026)",
      hero_h1: "Kiếm Thu Nhập Affiliate Minh Bạch Trong 3 Phút",
      hero_sub: "Công cụ Web & App Điện thoại dành cho mọi tầng lớp (Golfer, HLV, Nội trợ, Tài xế, Sinh viên, 40–50+ tuổi): tự gắn 100% Affiliate ID của bạn, tính sẵn thực nhận sau thuế 10% và bảo mật cục bộ tuyệt đối.",
      tab_link: "🔗 Tạo Link",
      tab_deals: "🛍️ Kho Kèo",
      tab_dash: "📊 Dashboard",
      tab_start: "🚀 Bắt Đầu",
      tab_pro: "✨ Pro Studio",
      tab_vouchers: "🎟️ Kho Voucher",
      mb_vch: "Voucher",
      vch_t: "🎟️ Kho Mã Giảm Giá Shopee Thật (Cập Nhật Tự Động 2h/Lần)",
      vch_sub: "Tìm nhanh mã giảm giá theo tên shop hoặc mức giảm — mở trên App Shopee để áp cùng Freeship & Voucher Xtra cho giá rẻ nhất!",
      vch_hub_btn: "🚀 Mở Kho Voucher Sàn Shopee →",
      vch_guide: "🛡️ 2 Bước Vàng Ráp Voucher (Giá Rẻ Nhất & Không Mất Hoa Hồng): (1) Bấm Copy Mã hoặc Lưu Voucher trên App Shopee → (2) Quay lại bấm link sản phẩm từ AffiNet VN để đặt hàng (tránh bấm qua Shopee Live / Video trước khi thanh toán).",
      vf_all: "⚡ Tất cả mã",
      vf_pct: "🔥 Giảm theo %",
      vf_cash: "💵 Giảm tiền mặt",
      vf_mall: "🏪 Official / Mall",
      vf_low: "🎯 Đơn tối thiểu thấp",
      pro_badge: "✨ GÓI PRO • LỘ TRÌNH v7.0",
      pro_title: "AffiNet VN Pro Studio — Bộ Công Cụ Nhà Sáng Tạo",
      pro_sub: "Toàn bộ công cụ hiện tại (v6.1.x) đều 100% Miễn phí & không cần đăng nhập. Khi hoàn thiện Gói Pro (v7.0), các công cụ AI làm nội dung & phân tích chuyên sâu dưới đây sẽ được mở ngay tại tab này.",
      pro_soon: "⏳ Sắp ra mắt • v7.0",
      pro_c1_t: "Tạo Ảnh AI Bán Hàng",
      pro_c1_d: "Tự động tạo poster sản phẩm, ảnh review đẹp mắt & thumbnail chuẩn khung Reels / TikTok trực tiếp từ link Shopee.",
      pro_c2_t: "Tạo Clip / Video AI Ngắn",
      pro_c2_d: "Dựng nhanh video ngắn 15–30 giây giới thiệu sản phẩm có giọng đọc & phụ đề tự động để đăng Facebook Reels, TikTok, Shorts.",
      pro_c3_t: "Trợ Lý Sáng Tạo Nội Dung",
      pro_c3_d: "Gợi ý hook 3 giây đầu, kịch bản review chân thực, caption đa nền tảng & bộ hashtag chuẩn ngách giúp tăng tỷ lệ chốt đơn.",
      pro_c4_t: "Phân Tích Chuyên Sâu & Sổ Thuế S1a",
      pro_c4_d: "Phân tích sản phẩm xu hướng, đối chiếu hiệu suất Sub-ID, xuất Excel Sổ Doanh Thu S1a (NĐ 252/2026) & hỗ trợ chính sách thuế.",
      pro_cta_txt: "💡 Bạn muốn ưu tiên mở công cụ nào trước trong bản Pro v7.0? Góp ý trực tiếp trong Cộng đồng AffiNet VN:",
      pro_btn_fb: "👥 Cộng Đồng Facebook",
      pro_btn_tg: "✈️ Nhóm Telegram KOL",
      ql_title: "📲 Tạo Link & Gửi Zalo / Facebook 1 Chạm",
      ql_l1: "1. Dán link sản phẩm Shopee / TikTok Shop",
      ql_l2: "2. Affiliate ID của bạn (4–30 ký tự, chỉ nhập 1 lần)",
      ql_l3: "3. Chọn nguồn chia sẻ (Sub-ID theo dõi kênh ra đơn):",
      ql_copy: "📋 Copy Link Của Tôi",
      ql_share: "📤 Gửi Zalo / Facebook Ngay",
      sh_t: "🛍️ Kho Kèo 8 Ngách — 100% Ảnh Thật & Link Sạch",
      kol_save: "Lưu ID",
      sh_ref: "🔄 Cập nhật",
      db_t: "📊 Dashboard Cá Nhân & Thuế 10% (100% Cục Bộ)",
      hdr_tax: "🧮 Tính Lãi & Thuế",
      ft_tax: "Tính Lãi & Thuế",
      fab_bot: "Bot Trợ Lý 24/7",
      tab_discount: "🔥 Deal Giảm Giá",
      tab_upcoming: "⏰ Deal Chờ Chốt",
      slot_all: "⚡ Tất cả khung giờ",
      buyer_slot_tip: "💡 Bấm trực tiếp vào sản phẩm đúng khung giờ để mở thẳng Shopee chốt giá tốt nhất (giá chốt thực tế hiển thị trên sàn Shopee).",
      cat_all: "Tất cả", cat_golf: "Golf", cat_home: "Gia dụng", cat_auto: "Ô tô",
      cat_pickleball: "Pickleball", cat_fashion: "Thời trang", cat_tools: "Công nghệ",
      cat_cosmetics: "Làm đẹp", cat_football: "Bóng đá",
      db_sub: "Toàn bộ dữ liệu chỉ lưu trên trình duyệt của bạn — không bao giờ gửi lên máy chủ.",
      db_tax_btn: "🧮 Máy Tính Đơn & Văn Bản Thuế 2026 →",
      dt_csv: "📈 Thống Kê CSV & Ảnh Thành Tích",
      dt_cart: "🛒 Giỏ Kèo",
      dt_hist: "📜 Lịch Sử Link",
      csv_hint: "Thả file .CSV từ Shopee / TikTok Shop để xem thực nhận sau thuế 10% (NĐ 252/2026):",
      csv_choose: "📂 Chọn File CSV",
      csv_demo: "🧪 Dữ Liệu Mẫu",
      csv_card: "🎨 Tạo Ảnh Khoe Thành Tích",
      kpi_orders: "Tổng Đơn Hàng",
      kpi_gmv: "Tổng Doanh Số",
      kpi_gross: "Hoa Hồng Gộp",
      kpi_net: "Thực Nhận Sau Thuế 10%",
      csv_empty: "Chọn file CSV của bạn hoặc bấm 🧪 Dữ Liệu Mẫu, sau đó bấm 🎨 Tạo Ảnh Khoe Thành Tích để xuất ảnh 9:16 đẹp mắt!",
      cart_hint: "Danh sách kèo ruột bạn đã gắn dấu ☆ ở Tab Kho Kèo:",
      cart_copy: "📋 Copy Cả Danh Sách (Gắn ID Bạn)",
      cart_clear: "🗑️ Xóa Giỏ",
      hist_hint: "20 link gần nhất bạn đã tạo:",
      hist_clear: "🗑️ Xóa Lịch Sử",
      backup_desc: "💾 Sao lưu & Khôi phục dữ liệu cá nhân (Không cần Server): Lưu Affiliate ID, Giỏ kèo, Gu ngách & Lịch sử link sang máy mới trong 1 chạm.",
      backup_exp: "📥 Xuất sao lưu (.json)",
      backup_imp: "📤 Khôi phục dữ liệu (.json)",
      ql_sub: "Dán bất kỳ link sản phẩm Shopee nào → tự gắn 100% Affiliate ID của bạn (tự bung link rút gọn s.shopee.vn) và gửi trong 3 giây.",
      sub_zalo: "💬 Zalo Khách", sub_golf: "⛳ Nhóm Golf", sub_office: "💼 Văn phòng",
      ql_tip: "📌 Mẹo 4 bước chống mất hoa hồng Shopee: B1: Xóa SP cũ khỏi giỏ Shopee → B2: Đóng app rồi bấm link Affiliate mới tạo → B3: Thêm lại vào giỏ & đặt hàng → B4: Không xem Shopee Live / Video trước khi đặt (lỡ xem: vào Tôi → Cài đặt → Giới thiệu → Xóa bộ nhớ đệm 2 lần rồi bấm lại link). 💡 Liên kết Facebook Reels trên Shopee Affiliate để nhận mức hoa hồng cơ bản cao hơn!",
      kol_bar_txt: "🔗 Chế độ KOL Minh Bạch: Nhập Shopee Aff ID để nút Mua / Link / Zalo tự gắn 100% mã của bạn.",
      niche_title: "🎯 Gu Ngách Của Tôi (tự nhớ trên máy):",
      niche_reset: "Hiện tất cả",
      st_t: "🎬 Người Mới 100%? Bắt Đầu 4 Bước Trong 3 Phút",
      st_sub: "Xem mỗi video AI ngắn 35 giây và bấm làm theo từng nút ngay trên website:",
      st_v0: "▶ Xem 35s: Giá Trị & Bảo Mật 100%",
      s1_n: "BƯỚC 1 • 60 GIÂY", s1_t: "Đăng Ký Shopee AFF & Lưu ID", s1_d: "Bấm nút Copy mã KTEVDC7 đăng ký Shopee Affiliate, lấy dãy số Affiliate ID và dán lưu 1 lần trên máy.",
      s2_n: "BƯỚC 2 • 3 GIÂY", s2_t: "Chọn Kèo 8 Ngách & Gửi Zalo", s2_d: "Mở Tab Kho Kèo, chọn Gu Ngách (Golf, Gia dụng, Ô tô...), bấm 🔗 Link hoặc 📤 gửi bạn bè & hội nhóm.", s2_btn: "🛍️ Mở Kho Kèo",
      s3_n: "BƯỚC 3 • TĂNG 3× LÃI", s3_t: "Chống Mất Đơn & Reels", s3_d: "Áp dụng 4 quy tắc chống mất hoa hồng Shopee & liên kết Facebook Reels để tăng hoa hồng cơ bản.", s3_btn: "🔗 Mở Tạo Link",
      s4_n: "BƯỚC 4 • TỰ ĐỘNG", s4_t: "Dashboard CSV & Thuế 10%", s4_d: "Lưu Giỏ kèo, thả CSV Shopee/TikTok xem thực nhận sau thuế 10% và xuất Ảnh Khoe Thành Tích 9:16.", s4_btn: "📊 Mở Dashboard",
      btn_cws: "🧩 Cài Tool AffiNetVN v2.0 (Chrome Web Store)",
      btn_pwa: "📲 Cài App Điện Thoại PWA (Miễn Phí)",
      tr_title: "🛡️ Cam Kết 3 KHÔNG:",
      tr_1: "✅ 1. KHÔNG can thiệp link (100% ID của bạn)",
      tr_2: "✅ 2. KHÔNG thu thập dữ liệu (100% cục bộ)",
      tr_3: "✅ 3. KHÔNG link chết / hàng kém chất lượng",
      mb_link: "Tạo Link", mb_disc: "Giảm Giá", mb_up: "Chờ Chốt", mb_start: "Bắt Đầu",
      md_bot: "🤖 Hỏi Bot 24/7", md_tg: "✈️ Nhóm KOL Telegram",
      ach_hdr: "🎨 Ảnh Khoe Thành Tích 9:16 (Canvas)",
      ach_hide: "🙈 Che số tiền chi tiết (chỉ hiện mức thu nhập Hạng B / A / S / S+)",
      ach_dl: "⬇️ Tải Ảnh PNG", ach_sh: "📤 Chia Sẻ Ngay",
      pwa_hdr: "📲 Cài AffiNet VN Ra Màn Hình Chính (0 MB)",
      pwa_ios: "🍎 Trên iPhone (Safari): Bấm nút Chia sẻ (↑) → Thêm vào MH chính → Thêm.",
      pwa_and: "🤖 Trên Android (Chrome): Bấm 3 chấm (⋮) → Cài đặt ứng dụng / Thêm vào màn hình chính.",
      pwa_pc: "💻 Trên Máy tính: Bấm 3 chấm (⋮) → Cài đặt trang dưới dạng ứng dụng.",
      pwa_now: "⚡ Bấm Cài Ngay Lập Tức"
    },
    en: {
      btn_support: "💬 Support ▾",
      btn_large: "A+ Large Text",
      btn_install: "📲 Install App",
      sup_videos: "5 AI Guide Videos",
      sup_bot: "24/7 AI Support Bot",
      sup_tg_grp: "Telegram KOL Group",
      role_kol: "💼 I am a KOL / Earn Income",
      role_buyer: "🛒 I Just Want to Shop",
      hero_badge: "✨ 100% FREE • LOCAL PRIVACY • 10% NET TAX READY (DECREE 252/2026)",
      hero_h1: "Earn Transparent Affiliate Income in 3 Minutes",
      hero_sub: "Mobile-first Affiliate toolkit for everyone (Golfers, Coaches, Homemakers, Drivers, Students, 40–50+): attach 100% YOUR Affiliate ID, compute exact net income after 10% tax, and keep all data 100% local.",
      tab_link: "🔗 Quick Link",
      tab_deals: "🛍️ 8-Niche Deals",
      tab_dash: "📊 Dashboard",
      tab_start: "🚀 Start 4 Steps",
      tab_pro: "✨ Pro Studio",
      tab_vouchers: "🎟️ Vouchers",
      mb_vch: "Vouchers",
      vch_t: "🎟️ Live Shopee Voucher Hub (Auto-Updated Every 2h)",
      vch_sub: "Search live Shopee promo codes by shop or discount — open in the Shopee App to stack with Freeship & Voucher Xtra for the lowest price!",
      vch_hub_btn: "🚀 Open Shopee Voucher Hub →",
      vch_guide: "🛡️ 2 Golden Steps (Lowest Price & Full Commission): (1) Click Copy Code or Save Voucher on the Shopee App → (2) Return and tap the product link on AffiNet VN to checkout (avoid Shopee Live/Video right before ordering).",
      vf_all: "⚡ All Codes",
      vf_pct: "🔥 % Off",
      vf_cash: "💵 Cash Off",
      vf_mall: "🏪 Official / Mall",
      vf_low: "🎯 Low Min Spend",
      pro_badge: "✨ PRO PLAN • ROADMAP v7.0",
      pro_title: "AffiNet VN Pro Studio — Creator & Analytics Suite",
      pro_sub: "All core tools today (v6.1.x) remain 100% Free with zero login required. Once our Pro Plan (v7.0) is ready, the AI content creation & advanced analytics tools below will launch right inside this tab.",
      pro_soon: "⏳ Coming Soon • v7.0",
      pro_c1_t: "AI Product Image Studio",
      pro_c1_d: "Generate clean product posters, review visuals & Reels / TikTok thumbnails automatically from any Shopee link.",
      pro_c2_t: "AI Short Clip / Video Maker",
      pro_c2_d: "Create 15–30s product review videos with voiceover & auto-captions ready for Facebook Reels, TikTok & YouTube Shorts.",
      pro_c3_t: "Creator Content Assistant",
      pro_c3_d: "Craft 3-second hooks, authentic review scripts, multi-platform captions & niche hashtags to boost conversions.",
      pro_c4_t: "Pro Analytics & Tax Ledger S1a",
      pro_c4_d: "Track trending deals, compare Sub-ID performance, export 2026 S1a Tax Ledgers (Decree 252/2026) & get tax policy guidance.",
      pro_cta_txt: "💡 Which Pro v7.0 tool should we launch first? Share your feedback directly in the AffiNet VN Community:",
      pro_btn_fb: "👥 Facebook Community",
      pro_btn_tg: "✈️ Telegram KOL Group",
      ql_title: "📲 1-Tap Affiliate Link Builder & Instant Share",
      ql_l1: "1. Paste Shopee / TikTok Shop product URL",
      ql_l2: "2. Your Affiliate ID (4–30 chars, saved locally once)",
      ql_l3: "3. Select tracking channel (Sub-ID):",
      ql_copy: "📋 Copy My Link",
      ql_share: "📤 Share to Zalo / Facebook",
      sh_t: "🛍️ 8-Niche Curated Deals — 100% Real Photos & Clean Links",
      kol_save: "Save ID",
      sh_ref: "🔄 Refresh",
      db_t: "📊 Personal Dashboard & 10% Tax (100% Local)",
      hdr_tax: "🧮 Tax Calculator",
      ft_tax: "Tax Calculator",
      fab_bot: "24/7 AI Support Bot",
      tab_discount: "🔥 Hot Discounts",
      tab_upcoming: "⏰ Flash Sale Slots",
      slot_all: "⚡ All Time Slots",
      buyer_slot_tip: "💡 Prices shown are reference prices from Shopee. Final checkout price depends on variant & your Shopee App Voucher wallet — App prices are often even lower!",
      cat_all: "All", cat_golf: "Golf", cat_home: "Home", cat_auto: "Auto",
      cat_pickleball: "Pickleball", cat_fashion: "Fashion", cat_tools: "Tech",
      cat_cosmetics: "Beauty", cat_football: "Football",
      db_sub: "All data stays 100% inside your browser — never uploaded to any server.",
      db_tax_btn: "🧮 Tax Calculator & 2026 Rules →",
      dt_csv: "📈 CSV Analytics & Card",
      dt_cart: "🛒 Saved Deals",
      dt_hist: "📜 Link History",
      csv_hint: "Drop a Shopee / TikTok Shop .CSV report to see net earnings after 10% tax (Decree 252/2026):",
      csv_choose: "📂 Choose CSV",
      csv_demo: "🧪 Load Sample",
      csv_card: "🎨 Create 9:16 Card",
      kpi_orders: "Total Orders",
      kpi_gmv: "Total GMV",
      kpi_gross: "Gross Commission",
      kpi_net: "Net After 10% Tax",
      csv_empty: "Upload your CSV or click 🧪 Load Sample, then click 🎨 Create 9:16 Card to export a shareable 9:16 achievement card!",
      cart_hint: "Products you starred (☆) from the Deals tab:",
      cart_copy: "📋 Copy All Links (Your ID)",
      cart_clear: "🗑️ Clear List",
      hist_hint: "Your 20 most recently generated links:",
      hist_clear: "🗑️ Clear History",
      backup_desc: "💾 Local Backup & Restore (No Server Needed): Transfer your Affiliate ID, Saved Deals, Niches & Link History to another device in 1 tap.",
      backup_exp: "📥 Export Backup (.json)",
      backup_imp: "📤 Restore Backup (.json)",
      ql_sub: "Paste any Shopee product URL (even s.shopee.vn mobile shortlinks — auto-unshortened in 0.2s) → attach 100% YOUR Affiliate ID and share in 3 seconds.",
      sub_zalo: "💬 Zalo Direct", sub_golf: "⛳ Golf Group", sub_office: "💼 Office",
      ql_tip: "📌 4 Anti-Loss Rules for Shopee Orders: S1: Remove old item from Shopee cart → S2: Close app & tap your new Affiliate link → S3: Re-add to cart & checkout → S4: Avoid Shopee Live/Video before checkout (if watched: Me → Settings → About → Clear Cache twice, then re-open link). 💡 Link your Facebook Reels in Shopee Affiliate for higher base commission!",
      kol_bar_txt: "🔗 Transparent KOL Mode: Enter your Shopee Aff ID so Buy / Link / Share buttons always attach 100% YOUR ID.",
      niche_title: "🎯 My Preferred Niches (saved locally):",
      niche_reset: "Show All",
      st_t: "🎬 100% Beginner? Start 4 Steps in 3 Minutes",
      st_sub: "Watch each 35s AI visual guide and click along directly on the site:",
      st_v0: "▶ Watch 35s: Value & 100% Privacy",
      s1_n: "STEP 1 • 60 SEC", s1_t: "Register Shopee AFF & Save ID", s1_d: "Click Copy code KTEVDC7 to register Shopee Affiliate, copy your 11-digit Affiliate ID, and save it once locally.",
      s2_n: "STEP 2 • 3 SEC", s2_t: "Pick 8-Niche Deals & Share", s2_d: "Open the Deals tab, pick your niche (Golf, Home, Auto...), click 🔗 Link or 📤 to share with friends & groups.", s2_btn: "🛍️ Open Deals",
      s3_n: "STEP 3 • 3× EARNINGS", s3_t: "Anti-Loss Rules & Reels", s3_d: "Follow the 4 Shopee anti-loss rules & link Facebook Reels to unlock higher base commission rates.", s3_btn: "🔗 Open Quick Link",
      s4_n: "STEP 4 • AUTOMATIC", s4_t: "CSV Dashboard & 10% Tax", s4_d: "Save favorite deals, drop Shopee/TikTok CSV for net earnings after 10% tax, and export a 9:16 Achievement Card.", s4_btn: "📊 Open Dashboard",
      btn_cws: "🧩 Install AffiNetVN v2.0 (Chrome Web Store)",
      btn_pwa: "📲 Install Mobile PWA App (Free)",
      tr_title: "🛡️ 3-NO Pledge:",
      tr_1: "✅ 1. NO Link Tampering (100% Your ID)",
      tr_2: "✅ 2. NO Data Collection (100% Local)",
      tr_3: "✅ 3. NO Dead Links / Low-Quality Items",
      mb_link: "Quick Link", mb_disc: "Discounts", mb_up: "Flash Slots", mb_start: "Start",
      md_bot: "🤖 Ask 24/7 Bot", md_tg: "✈️ Telegram KOL Group",
      ach_hdr: "🎨 9:16 Achievement Card (Canvas)",
      ach_hide: "🙈 Hide exact amount (show Income Rank B / A / S / S+ only)",
      ach_dl: "⬇️ Download PNG", ach_sh: "📤 Share Now",
      pwa_hdr: "📲 Install AffiNet VN to Home Screen (0 MB)",
      pwa_ios: "🍎 iPhone (Safari): Tap Share (↑) → Add to Home Screen → Add.",
      pwa_and: "🤖 Android (Chrome): Tap 3 dots (⋮) → Install app / Add to Home screen.",
      pwa_pc: "💻 Desktop (Chrome/Edge): Click 3 dots (⋮) → Install page as app.",
      pwa_now: "⚡ Install Now"
    }
  };

  function syncSortAndStatusLabels() {
    const isEn = curLang === "en";
    const isBuyer = document.body.classList.contains("buyer-mode");
    if ($("qUrl")) {
      $("qUrl").placeholder = isEn ? "Example: https://shopee.vn/product/..." : "Ví dụ: https://shopee.vn/product/...";
    }
    if ($("qAffId")) {
      $("qAffId").placeholder = isEn ? "e.g. 17300012345" : "VD: 17300012345";
    }
    if ($("kolAffId")) {
      $("kolAffId").placeholder = isEn ? "Shopee Aff ID (4–30 chars)" : "Shopee Aff ID (4–30 ký tự)";
    }
    if ($("catSearch")) {
      $("catSearch").placeholder = isEn
        ? "🔍 Search products (e.g. putting, fast charger, mop...)"
        : "🔍 Tìm tên sản phẩm (ví dụ: putting, sạc nhanh, cây lau nhà...)";
    }
    if ($("voucherSearch")) {
      $("voucherSearch").placeholder = isEn
        ? "🔍 Search voucher codes, shop name, % off (e.g. 10%, 50k, Official...)"
        : "🔍 Tìm mã giảm giá, tên shop, % giảm (VD: 10%, 50k, Official, thời trang...)";
    }
    const sortSel = $("catSort");
    if (sortSel) {
      const optNet = sortSel.querySelector("option[value='net_desc']");
      const optComm = sortSel.querySelector("option[value='comm_desc']");
      const optAsc = sortSel.querySelector("option[value='price_asc']");
      const optDesc = sortSel.querySelector("option[value='price_desc']");
      if (optNet) optNet.textContent = isBuyer
        ? (isEn ? "🔥 Top Discounts / Best Sellers" : "🔥 Giảm sâu / Bán chạy nhất")
        : (isEn ? "💰 Highest Net Earnings" : "💰 Tiền thực nhận cao nhất");
      if (optComm) {
        optComm.textContent = isEn ? "🔥 Highest Commission %" : "🔥 % Hoa hồng cao nhất";
        optComm.style.display = isBuyer ? "none" : "";
      }
      if (optAsc) optAsc.textContent = isEn ? "⬆️ Price: Low → High" : "⬆️ Giá thấp → cao";
      if (optDesc) optDesc.textContent = isEn ? "⬇️ Price: High → Low" : "⬇️ Giá cao → thấp";
      if (isBuyer && sortSel.value === "comm_desc") {
        sortSel.value = "net_desc";
        sortMode = "net_desc";
      }
    }
    if ($("statusLiveCount")) {
      $("statusLiveCount").textContent = isEn
        ? ("Ready • " + allProducts.length + " products")
        : ("Đã sẵn sàng • " + allProducts.length + " sản phẩm");
    }
  }

  function applyLang(lang) {
    curLang = lang === "en" ? "en" : "vi";
    localStorage.setItem("affinet_lang", curLang);
    if ($("langVi")) $("langVi").classList.toggle("active", curLang === "vi");
    if ($("langEn")) $("langEn").classList.toggle("active", curLang === "en");
    const dict = I18N[curLang];
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const k = node.getAttribute("data-i18n");
      if (dict[k]) node.textContent = dict[k];
    });
    syncSortAndStatusLabels();
    updateQuickLink();
    if (document.body.classList.contains("buyer-mode")) setBuyerView(buyerView || "all");
    else renderCatalog();
    refreshTimeAgoLabels();
  }

  // ── 4-Tab Mobile-First Navigation ──
  let activeMainTab = "start";
  function switchMainTab(tabId, shouldScroll) {
    const validTabs = ["link", "deals", "vouchers", "dash", "start", "pro"];
    if (!validTabs.includes(tabId)) tabId = "start";
    activeMainTab = tabId;
    document.querySelectorAll("[data-mtab]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-mtab") === tabId);
    });
    document.querySelectorAll(".main-tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === "panel-" + tabId);
    });
    if (tabId === "dash") {
      renderMyCart();
      renderLinkHistory();
    }
    if (shouldScroll && $("mainTabBar")) {
      $("mainTabBar").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // ── Strict Affiliate ID Sync & Link Builder ──
  function buildKolLink(rawUrl, subId) {
    const clean = safeHttpUrl(rawUrl);
    if (!clean) return "";
    const idCheck = validateAffId(kolId);
    if (!idCheck.valid || !idCheck.value) return clean;
    try {
      const u = new URL(clean);
      u.searchParams.set("utm_source", "an_" + idCheck.value);
      u.searchParams.set("utm_medium", "affiliates");
      u.searchParams.set("utm_campaign", String(subId || "affinet_web").replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 32));
      return u.toString();
    } catch (e) {
      return clean;
    }
  }

  const resolvedShortCache = {};
  let resolveReqSeq = 0;

  async function resolveShopeeShortUrl(rawUrl) {
    const key = String(rawUrl || "").trim();
    if (!/\/\/(vn\.shp\.ee|s\.shopee\.vn|shp\.ee)\//i.test(key)) return key;
    if (resolvedShortCache[key]) return resolvedShortCache[key];
    try {
      const res = await fetch("/api/resolve-shopee", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: key })
      });
      if (!res.ok) return null;
      const data = await res.json();
      if (data && data.ok && data.cleanUrl) {
        resolvedShortCache[key] = data.cleanUrl;
        return data.cleanUrl;
      }
    } catch (e) { }
    return null;
  }

  function updateQuickLink(justResolvedNote) {
    const outEl = $("qOut");
    const urlInput = $("qUrl");
    if (!outEl || !urlInput) return;
    const raw = urlInput.value.trim();
    if (!raw) {
      outEl.textContent = curLang === "en"
        ? "👉 Paste a product link above to generate your transparent Affiliate link..."
        : "👉 Dán link sản phẩm ở ô trên để hệ thống tạo link chia sẻ minh bạch của riêng bạn...";
      return;
    }

    const isShort = /\/\/(vn\.shp\.ee|s\.shopee\.vn|shp\.ee)\//i.test(raw);
    if (isShort) {
      if (resolvedShortCache[raw]) {
        urlInput.value = resolvedShortCache[raw];
        return updateQuickLink(true);
      }
      const seq = ++resolveReqSeq;
      outEl.textContent = "⏳ Đang tự động bung link rút gọn Shopee thành link gốc sạch (xóa mã cũ)...";
      resolveShopeeShortUrl(raw).then((cleanResolved) => {
        if (seq !== resolveReqSeq) return;
        if (cleanResolved && urlInput.value.trim() === raw) {
          urlInput.value = cleanResolved;
          updateQuickLink(true);
        } else if (urlInput.value.trim() === raw) {
          const builtFallback = buildKolLink(raw, quickSub);
          outEl.textContent = (builtFallback || raw) + "\n⚠️ Không bung được link rút gọn này — hãy mở link trên trình duyệt lấy link gốc shopee.vn/product/... rồi dán lại nhé!";
        }
      });
      return;
    }

    const built = buildKolLink(raw, quickSub);
    if (!built) {
      outEl.textContent = "⚠️ Link không hợp lệ — vui lòng dán link bắt đầu bằng https://...";
      return;
    }
    const hasLettersId = kolId && !/^\d{8,15}$/.test(kolId);
    let note = "";
    if (justResolvedNote) note += "\n✅ Đã tự động bung link rút gọn Shopee thành link gốc sạch (xóa sạch mã người cũ)!";
    if (hasLettersId) note += "\n💡 Mẹo: Shopee Affiliate ID chuẩn thường là dãy 11 chữ số (VD: 17300012345 trong Shopee Affiliate → Tài khoản), không phải Mã giới thiệu có chữ cái.";
    outEl.textContent = built + note;
  }

  function showIdFeedback(msg, isError) {
    const fb = $("idStatusMsg");
    if (!fb) return;
    fb.textContent = msg;
    fb.style.color = isError ? "#dc2626" : "#047857";
    fb.style.display = msg ? "block" : "none";
  }

  function syncKolId(val, notify) {
    const res = validateAffId(val);
    if (!res.valid) {
      showIdFeedback("❌ " + res.error, true);
      if (notify) alert("❌ " + res.error);
      return false;
    }
    kolId = res.value;
    if (kolId) localStorage.setItem("affinet_kol_id", kolId);
    else localStorage.removeItem("affinet_kol_id");

    if ($("kolAffId") && $("kolAffId").value !== kolId) $("kolAffId").value = kolId;
    if ($("qAffId") && $("qAffId").value !== kolId) $("qAffId").value = kolId;
    showIdFeedback(kolId ? "✅ Đã lưu ID cục bộ: " + kolId : "ℹ️ Chưa nhập ID (đang dùng link gốc sạch)", false);
    updateQuickLink();
    if (allProducts.length) renderCatalog();
    renderMyCart();
    if (notify) {
      alert(kolId ? "✅ Đã lưu Affiliate ID: " + kolId + " (100% cục bộ trên máy bạn!)" : "Đã xóa Affiliate ID cá nhân.");
    }
    return true;
  }

  function shareOrCopy(title, url, btnEl) {
    if (!url) return alert("Vui lòng dán link sản phẩm hợp lệ trước nhé!");
    if (navigator.share) {
      navigator.share({ title: title, text: title, url: url }).catch(() => { });
      return;
    }
    navigator.clipboard.writeText(url).then(() => {
      if (btnEl) {
        const old = btnEl.textContent;
        btnEl.textContent = "✅ Đã Copy!";
        setTimeout(() => { btnEl.textContent = old; }, 1600);
      }
    }).catch(() => { });
  }

  // ── Time Ago Formatter ──
  function formatTimeAgo(isoStr) {
    const isEn = curLang === "en";
    if (!isoStr) return isEn ? "Just updated" : "Vừa cập nhật";
    const diffMs = Date.now() - new Date(isoStr).getTime();
    if (isNaN(diffMs) || diffMs < 60000) return isEn ? "Just updated" : "Vừa cập nhật";
    const mins = Math.floor(diffMs / 60000);
    if (mins < 60) return isEn ? mins + "m ago" : mins + " phút trước";
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return isEn ? hrs + "h ago" : hrs + " giờ trước";
    const days = Math.floor(hrs / 24);
    return isEn ? days + "d ago" : days + " ngày trước";
  }

  function refreshTimeAgoLabels() {
    if ($("statusTimeAgo")) $("statusTimeAgo").textContent = formatTimeAgo(lastCatalogIso);
    document.querySelectorAll(".js-ago").forEach((node) => {
      node.textContent = formatTimeAgo(node.getAttribute("data-ts") || lastCatalogIso);
    });
  }
  setInterval(refreshTimeAgoLabels, 30000);

  // ── Catalog Renderer (100% Pure DOM API — Zero innerHTML) ──
  function renderCatalog() {
    const grid = $("prodGrid");
    if (!grid) return;

    const isBuyerMode = document.body.classList.contains("buyer-mode");

    let list = activeCat === "all"
      ? (!isBuyerMode && myNiches.length ? allProducts.filter((p) => myNiches.includes(p.cat)) : [...allProducts])
      : allProducts.filter((p) => p.cat === activeCat);

    if (isBuyerMode) {
      if (buyerView === "discount") {
        list = list.filter((p) => (Number(p.origPrice) || 0) > (Number(p.price) || 0) || (Number(p.discountPct) || 0) > 0);
      } else if (buyerView === "upcoming") {
        const up = list.filter((p) => p.dealType === "upcoming");
        if (up.length) list = up;
        if (activeFlashSlot !== "all") {
          const bySlot = list.filter((p) => p.flashSlot === activeFlashSlot);
          if (bySlot.length) list = bySlot;
        }
      }
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter((p) =>
        (p.name || "").toLowerCase().includes(q) ||
        (p.note || "").toLowerCase().includes(q) ||
        (p.catLabel || "").toLowerCase().includes(q)
      );
    }
    if (isBuyerMode && buyerView === "discount" && sortMode === "net_desc") {
      list.sort((a, b) => (Number(b.discountPct) || 0) - (Number(a.discountPct) || 0));
    } else if (sortMode === "net_desc") list.sort((a, b) => (b.price * b.estCommPct) - (a.price * a.estCommPct));
    else if (sortMode === "comm_desc") list.sort((a, b) => (b.estCommPct || 0) - (a.estCommPct || 0));
    else if (sortMode === "price_asc") list.sort((a, b) => (a.price || 0) - (b.price || 0));
    else if (sortMode === "price_desc") list.sort((a, b) => (b.price || 0) - (a.price || 0));

    function getNextSlotDateStr(slotStr) {
      const now = new Date();
      const h = parseInt(String(slotStr || "18:00").split(":")[0], 10);
      const slotHour = isNaN(h) ? 18 : h;
      const target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), slotHour, 0, 0);
      if (target <= now) target.setDate(target.getDate() + 1);
      const dd = String(target.getDate()).padStart(2, "0");
      const mm = String(target.getMonth() + 1).padStart(2, "0");
      const isToday = target.getDate() === now.getDate();
      return {
        hhmm: String(slotHour).padStart(2, "0") + ":00",
        ddmm: dd + "-" + mm,
        isToday,
        ts: target.getTime()
      };
    }

    if (isBuyerMode && buyerView === "upcoming") {
      list.sort((a, b) => getNextSlotDateStr(a.flashSlot).ts - getNextSlotDateStr(b.flashSlot).ts);
    }

    const totalMatched = list.length;
    const shown = list.slice(0, visibleLimit);

    if ($("loadMoreWrap") && $("btnLoadMore")) {
      if (totalMatched > visibleLimit) {
        $("loadMoreWrap").style.display = "block";
        $("btnLoadMore").textContent = curLang === "en"
          ? "👇 Load More (" + shown.length + " / " + totalMatched + ")"
          : "👇 Xem thêm sản phẩm (" + shown.length + " / " + totalMatched + ")";
      } else {
        $("loadMoreWrap").style.display = "none";
      }
    }

    const frag = document.createDocumentFragment();
    if (!shown.length) {
      const emptyBox = el("div", { className: "empty-box" }, curLang === "en"
        ? "No products match this filter — click 'All' or clear your search."
        : "Chưa có sản phẩm phù hợp bộ lọc này — hãy bấm 'Tất cả' hoặc xóa từ khóa tìm kiếm.");
      frag.appendChild(emptyBox);
      grid.replaceChildren(frag);
      return;
    }

    shown.forEach((p) => {
      const price = Number(p.price) || 0;
      const origPrice = Number(p.origPrice) || 0;
      const discPct = Number(p.discountPct) || (origPrice > price ? Math.round((1 - price / origPrice) * 100) : 0);
      const comm = Number(p.estCommPct) || 0;
      const estNet = price * (comm / 100) * 0.90;
      const safeBuyerUrl = safeHttpUrl(p.url);
      const safeCleanUrl = safeHttpUrl(p.cleanUrl || p.url);
      // STRICT KOL vs BUYER SEPARATION (0 owner ID in KOL mode!)
      const buyHref = isBuyerMode ? safeBuyerUrl : (kolId ? buildKolLink(safeCleanUrl, "affinet_web") : safeCleanUrl);
      const slotInfo = getNextSlotDateStr(p.flashSlot || "18:00");

      const card = el("article", { className: "prod-card" });

      // Square Thumb — Click anywhere on image opens product link immediately!
      const thumb = el("a", {
        href: buyHref || "#",
        target: "_blank",
        rel: "noopener noreferrer",
        className: "prod-thumb prod-thumb-link",
        title: p.name || ""
      });
      if (p.image) {
        const img = el("img", { src: p.image, alt: p.name || "", loading: "lazy" });
        thumb.appendChild(img);
      }
      thumb.appendChild(el("span", { className: "pt-badge-cat" }, p.catLabel || p.cat));
      if (isBuyerMode) {
        if (discPct > 0) {
          thumb.appendChild(el("span", { className: "pt-badge-comm" }, "-" + discPct + "%"));
        } else {
          thumb.appendChild(el("span", { className: "pt-badge-comm std" }, curLang === "en" ? "🔥 Verified" : "🔥 Tuyển Chọn"));
        }
      } else {
        thumb.appendChild(el("span", { className: "pt-badge-comm" + (comm >= 10 ? "" : " std") }, "HH " + comm + "%"));
      }

      if (isBuyerMode && buyerView === "upcoming") {
        const dayTag = slotInfo.isToday ? (curLang === "en" ? "Today" : "Hôm nay") : (curLang === "en" ? "Tomorrow" : "Ngày mai");
        const slotTxt = "🕒 " + slotInfo.hhmm + " " + slotInfo.ddmm + " (" + dayTag + ")";
        thumb.appendChild(el("div", { className: "pt-strip-slot" }, slotTxt));
      } else {
        const strip = el("div", { className: "pt-strip-live" });
        strip.appendChild(el("span", { className: "status-dot status-dot-sm" }));
        const ago = el("span", { className: "js-ago", "data-ts": p.updatedAt || lastCatalogIso }, formatTimeAgo(p.updatedAt || lastCatalogIso));
        strip.appendChild(ago);
        thumb.appendChild(strip);
      }
      card.appendChild(thumb);

      // Card Body — Click title or price also opens product link immediately!
      const body = el("div", { className: "prod-body" });
      const titleLink = el("a", {
        href: buyHref || "#",
        target: "_blank",
        rel: "noopener noreferrer",
        className: "prod-title-link",
        title: p.name || ""
      });
      titleLink.appendChild(el("h3", { title: p.name || "" }, p.name || ""));
      body.appendChild(titleLink);

      const priceRow = el("a", {
        href: buyHref || "#",
        target: "_blank",
        rel: "noopener noreferrer",
        className: "prod-price-row prod-title-link"
      });
      const priceLine = el("div", { style: "display:flex;align-items:baseline;flex-wrap:wrap;" });
      priceLine.appendChild(el("span", { className: "prod-price-red" }, (isBuyerMode ? "~" : "") + fmt(price)));
      if (isBuyerMode && origPrice > price) {
        priceLine.appendChild(el("span", { className: "prod-orig-price" }, fmt(origPrice)));
      }
      priceRow.appendChild(priceLine);
      if (isBuyerMode) {
        const subTxt = curLang === "en"
          ? (buyerView === "upcoming"
            ? ("⏰ Next: " + slotInfo.hhmm + " (" + slotInfo.ddmm + ") • Ref price")
            : (discPct > 0 ? ("🔥 Est. save ~" + fmt(origPrice - price) + " • Ref price") : "✓ Verified Shopee Link"))
          : (buyerView === "upcoming"
            ? ("⏰ Sắp mở " + slotInfo.hhmm + " (" + slotInfo.ddmm + ") • Giá tham khảo")
            : (discPct > 0 ? ("🔥 Giảm ~" + fmt(origPrice - price) + " • Giá tham khảo") : "✓ Link chuẩn Shopee • Giá tham khảo"));
        priceRow.appendChild(el("span", { className: "prod-net-sub prod-buyer-trust" }, subTxt));
        priceRow.appendChild(el("span", { className: "prod-app-hint" },
          curLang === "en" ? "📱 Lower on Shopee App + Voucher" : "📱 Mở App Shopee + Voucher rẻ hơn"
        ));
      } else {
        priceRow.appendChild(el("span", { className: "prod-net-sub" }, (curLang === "en" ? "Net ~" : "Thực nhận ~") + fmt(estNet)));
      }
      body.appendChild(priceRow);

      // Actions
      const actions = el("div", { className: "prod-actions" });
      const buyLabel = isBuyerMode
        ? (curLang === "en"
          ? (buyerView === "upcoming" ? "⏰ Preview Slot" : (buyerView === "discount" ? "🔥 Grab Deal Now" : "🛒 Buy on Shopee"))
          : (buyerView === "upcoming" ? "⏰ Chờ Chốt Shopee" : (buyerView === "discount" ? "🔥 Săn Deal Ngay" : "🛒 Mua Ngay Trên Shopee")))
        : (curLang === "en" ? "🛒 Buy" : "🛒 Mua");
      const buyA = el("a", { href: buyHref || "#", target: "_blank", rel: "noopener noreferrer", className: "btn btn-emerald" }, buyLabel);
      actions.appendChild(buyA);

      if (!isBuyerMode) {
        const linkBtn = el("button", { type: "button", className: "btn btn-outline" }, "🔗 Link");
        linkBtn.addEventListener("click", () => {
          const out = buildKolLink(safeCleanUrl, "affinet_web");
          addLinkHistory(p.name, out, "affinet_web");
          navigator.clipboard.writeText(out).then(() => {
            const old = linkBtn.textContent;
            linkBtn.textContent = kolId ? "✅ ID bạn" : "✅ Copy";
            setTimeout(() => { linkBtn.textContent = old; }, 1500);
          }).catch(() => { });
        });
        actions.appendChild(linkBtn);
      }

      const shareBtn = el("button", { type: "button", className: "btn btn-gold", title: isBuyerMode ? "Chia sẻ cho bạn bè" : "Chia sẻ Zalo / Facebook" }, "📤");
      shareBtn.addEventListener("click", () => {
        const targetUrl = isBuyerMode ? safeBuyerUrl : buildKolLink(safeCleanUrl, "zalo_khach");
        addLinkHistory(p.name, targetUrl, "zalo_khach");
        shareOrCopy(p.name || "Sản phẩm AffiNet VN", targetUrl, shareBtn);
      });
      actions.appendChild(shareBtn);

      if (!isBuyerMode) {
        const isSaved = myCartIds.includes(p.id);
        const cartBtn = el("button", {
          type: "button",
          className: "btn-save-cart kol-only" + (isSaved ? " saved" : ""),
          title: "Lưu vào Giỏ Kèo Của Tôi"
        }, isSaved ? "★" : "☆");
        cartBtn.addEventListener("click", () => toggleMyCart(p.id));
        actions.appendChild(cartBtn);
      }

      body.appendChild(actions);
      card.appendChild(body);
      frag.appendChild(card);
    });

    grid.replaceChildren(frag);
  }

  function applyCatalogItems(items, sourceLabel) {
    allProducts = (items || []).filter((i) => i && i.status === "live");
    const latestTs = allProducts.map((i) => i.updatedAt).filter(Boolean).sort().pop();
    if (latestTs) lastCatalogIso = latestTs;

    if ($("cntAll")) $("cntAll").textContent = String(allProducts.length);
    ["golf", "cosmetics", "fashion", "pickleball", "home", "auto", "tools", "football"].forEach((c) => {
      const node = $("cnt_" + c);
      if (node) node.textContent = String(allProducts.filter((i) => i.cat === c).length);
    });
    if ($("statusLiveCount")) {
      $("statusLiveCount").textContent = "Đã sẵn sàng • " + allProducts.length + " sản phẩm";
    }
    renderCatalog();
    renderMyCart();
    refreshTimeAgoLabels();
  }

  // ── Stale-While-Revalidate Catalog Loader (0ms Synchronous Embedded Render + Background Refresh) ──
  function loadCatalogSWR(showToast) {
    // 1. 0ms synchronous render from EMBEDDED_FALLBACK_DEALS (all 8 niches > 0 immediately!)
    applyCatalogItems(allProducts.length ? allProducts : EMBEDDED_FALLBACK_DEALS, "Đã sẵn sàng");

    // 2. Silent background revalidate from live /catalog.json
    fetch("/catalog.json?t=" + Date.now(), { cache: "no-store" })
      .then((r) => {
        if (!r.ok) throw new Error("HTTP " + r.status);
        const lm = r.headers.get("Last-Modified");
        lastCatalogIso = (lm ? new Date(lm) : new Date()).toISOString();
        return r.json();
      })
      .then((items) => {
        if (Array.isArray(items) && items.length) {
          applyCatalogItems(items, "Đồng bộ mới nhất");
        }
        if (showToast && $("btnRefreshCatalog")) {
          const b = $("btnRefreshCatalog");
          b.textContent = "✅ Đã cập nhật!";
          setTimeout(() => { b.textContent = I18N[curLang].sh_ref; }, 1600);
        }
      })
      .catch(() => {
        if ($("statusLiveCount") && allProducts.length) {
          $("statusLiveCount").textContent = "Kho dự phòng (" + allProducts.length + " sản phẩm • 8 ngách)";
        }
      });
  }

  // ── My Cart & Link History (Pure DOM API — Zero innerHTML) ──
  function toggleMyCart(id) {
    if (!id) return;
    if (myCartIds.includes(id)) myCartIds = myCartIds.filter((x) => x !== id);
    else myCartIds.unshift(id);
    localStorage.setItem("affinet_my_cart", JSON.stringify(myCartIds));
    renderMyCart();
    renderCatalog();
  }

  function renderMyCart() {
    if ($("cartCountBadge")) $("cartCountBadge").textContent = String(myCartIds.length);
    const box = $("myCartList");
    if (!box) return;
    const saved = myCartIds.map((id) => allProducts.find((p) => p.id === id)).filter(Boolean);
    const frag = document.createDocumentFragment();

    if (!saved.length) {
      frag.appendChild(el("div", { className: "empty-box" }, "Giỏ kèo của bạn đang trống — hãy vào Tab '🛍️ Kho Kèo' bấm nút ☆ trên các sản phẩm bạn muốn bán thường xuyên!"));
      box.replaceChildren(frag);
      return;
    }

    saved.forEach((p) => {
      const net = (Number(p.price) || 0) * ((Number(p.estCommPct) || 0) / 100) * 0.90;
      const kolUrl = buildKolLink(p.cleanUrl || p.url, "my_cart");
      const row = el("div", { className: "cart-item" });

      const info = el("div", { className: "cart-item-info" });
      info.appendChild(el("div", { className: "cart-item-title" }, p.name || ""));
      info.appendChild(el("div", { className: "cart-item-meta" }, fmt(p.price) + " • HH " + p.estCommPct + "% • Thực nhận: " + fmt(net)));
      row.appendChild(info);

      const btns = el("div", { className: "cart-item-btns" });
      const cpBtn = el("button", { type: "button", className: "btn btn-emerald btn-xs" }, "🔗 Copy");
      cpBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(kolUrl).then(() => alert("✅ Đã copy link gắn 100% ID của bạn!")).catch(() => { });
      });
      const rmBtn = el("button", { type: "button", className: "btn btn-outline btn-xs" }, "✕");
      rmBtn.addEventListener("click", () => toggleMyCart(p.id));
      btns.appendChild(cpBtn);
      btns.appendChild(rmBtn);
      row.appendChild(btns);

      frag.appendChild(row);
    });
    box.replaceChildren(frag);
  }

  function addLinkHistory(name, url, sub) {
    const clean = safeHttpUrl(url);
    if (!clean) return;
    const entry = {
      name: String(name || "Link sản phẩm").slice(0, 90),
      url: clean,
      sub: String(sub || "affinet").slice(0, 24),
      at: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })
    };
    linkHistory = [entry, ...linkHistory.filter((x) => x.url !== clean)].slice(0, 20);
    localStorage.setItem("affinet_link_hist", JSON.stringify(linkHistory));
    renderLinkHistory();
  }

  function renderLinkHistory() {
    if ($("histCountBadge")) $("histCountBadge").textContent = String(linkHistory.length);
    const box = $("linkHistList");
    if (!box) return;
    const frag = document.createDocumentFragment();
    if (!linkHistory.length) {
      frag.appendChild(el("div", { className: "empty-box" }, "Chưa có lịch sử link — mỗi khi bạn tạo/copy link, hệ thống sẽ tự lưu tại đây để dùng lại nhanh."));
      box.replaceChildren(frag);
      return;
    }
    linkHistory.forEach((h) => {
      const row = el("div", { className: "cart-item" });
      const info = el("div", { className: "cart-item-info" });
      info.appendChild(el("div", { className: "cart-item-title" }, (h.name || "") + " (" + (h.at || "") + " • " + (h.sub || "") + ")"));
      info.appendChild(el("div", { className: "cart-item-url" }, h.url || ""));
      row.appendChild(info);

      const cp = el("button", { type: "button", className: "btn btn-outline btn-xs" }, "📋 Copy");
      cp.addEventListener("click", () => {
        navigator.clipboard.writeText(h.url || "").then(() => alert("✅ Đã copy lại link!")).catch(() => { });
      });
      row.appendChild(cp);
      frag.appendChild(row);
    });
    box.replaceChildren(frag);
  }

  // ── CSV Local Analyzer (100% Zero innerHTML — DOM API Only) ──
  function parseNum(v) {
    const n = parseFloat(String(v || "0").replace(/[^\d.-]/g, ""));
    return isNaN(n) ? 0 : n;
  }

  function renderCsvStats(rows) {
    let gmv = 0, gross = 0;
    const bySub = {}, byProd = {};
    rows.forEach((r) => {
      gmv += r.gmv;
      gross += r.comm;
      const sk = String(r.sub || "affinet_web").slice(0, 24);
      bySub[sk] = (bySub[sk] || 0) + r.comm * 0.90;
      const pk = String(r.name || "Sản phẩm").slice(0, 60);
      byProd[pk] = (byProd[pk] || 0) + r.comm * 0.90;
    });
    const net = gross * 0.90;
    const subEntries = Object.entries(bySub).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const prodEntries = Object.entries(byProd).sort((a, b) => b[1] - a[1]).slice(0, 5);

    lastCsvStats = {
      orders: rows.length,
      gmv: gmv,
      gross: gross,
      net: net,
      topSub: subEntries.length ? subEntries[0][0] : "affinet_web",
      topProd: prodEntries.length ? prodEntries[0][0] : "Kho Kèo AffiNet VN"
    };

    if ($("kpiOrders")) $("kpiOrders").textContent = rows.length.toLocaleString("vi-VN");
    if ($("kpiGmv")) $("kpiGmv").textContent = fmt(gmv);
    if ($("kpiGross")) $("kpiGross").textContent = fmt(gross);
    if ($("kpiNet")) $("kpiNet").textContent = fmt(net);

    const wrap = $("csvBreakdown");
    if (!wrap) return;
    const grid = el("div", { className: "csv-grid" });

    // Left: Sub-ID bars
    const col1 = el("div");
    col1.appendChild(el("div", { className: "csv-col-title" }, "📡 Hiệu Quả Theo Kênh (Sub-ID • Sau Thuế 10%)"));
    const maxSub = subEntries.length ? subEntries[0][1] : 1;
    subEntries.forEach(([k, v]) => {
      const r = el("div", { className: "sub-bar-row" });
      r.appendChild(el("span", { className: "sub-bar-lbl" }, k));
      const track = el("div", { className: "sub-bar-track" });
      const fill = el("div", { className: "sub-bar-fill" });
      fill.style.width = Math.max(8, Math.round((v / maxSub) * 100)) + "%";
      track.appendChild(fill);
      r.appendChild(track);
      r.appendChild(el("strong", { className: "sub-bar-val" }, fmt(v)));
      col1.appendChild(r);
    });
    grid.appendChild(col1);

    // Right: Top 5 products
    const col2 = el("div");
    col2.appendChild(el("div", { className: "csv-col-title" }, "🏆 Top Sản Phẩm Mang Lại Thu Nhập Cao Nhất"));
    prodEntries.forEach(([k, v], i) => {
      const r = el("div", { className: "csv-prod-row" });
      r.appendChild(el("span", null, (i + 1) + ". " + (k.length > 42 ? k.slice(0, 40) + "..." : k)));
      r.appendChild(el("strong", { className: "sub-bar-val" }, fmt(v)));
      col2.appendChild(r);
    });
    grid.appendChild(col2);

    wrap.replaceChildren(grid);
  }

  // ── Local JSON Backup & Restore (Zero Server) ──
  function exportBackupJson() {
    const payload = {
      app: "AffiNetVN",
      version: "5.0",
      exportedAt: new Date().toISOString(),
      kolId: kolId,
      myNiches: myNiches,
      myCartIds: myCartIds,
      linkHistory: linkHistory
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = el("a", { href: url, download: "AffiNetVN_Backup_" + new Date().toISOString().slice(0, 10) + ".json" });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function restoreBackupJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || "{}"));
        if (!data || data.app !== "AffiNetVN") {
          return alert("❌ File không đúng định dạng sao lưu của AffiNet VN!");
        }
        if (typeof data.kolId === "string" && data.kolId.trim()) {
          const chk = validateAffId(data.kolId);
          if (!chk.valid) return alert("❌ Affiliate ID trong file sao lưu không hợp lệ!");
          syncKolId(chk.value, false);
        }
        if (Array.isArray(data.myNiches)) {
          myNiches = data.myNiches.map((x) => String(x)).slice(0, 8);
          localStorage.setItem("affinet_my_niches", JSON.stringify(myNiches));
          renderNicheChecks();
        }
        if (Array.isArray(data.myCartIds)) {
          myCartIds = data.myCartIds.map((x) => String(x)).slice(0, 100);
          localStorage.setItem("affinet_my_cart", JSON.stringify(myCartIds));
        }
        if (Array.isArray(data.linkHistory)) {
          linkHistory = data.linkHistory
            .filter((h) => h && safeHttpUrl(h.url))
            .map((h) => ({ name: String(h.name || "").slice(0, 90), url: safeHttpUrl(h.url), sub: String(h.sub || "").slice(0, 24), at: String(h.at || "").slice(0, 16) }))
            .slice(0, 20);
          localStorage.setItem("affinet_link_hist", JSON.stringify(linkHistory));
        }
        renderCatalog();
        renderMyCart();
        renderLinkHistory();
        alert("✅ Đã khôi phục dữ liệu thành công (ID, Giỏ kèo, Gu ngách & Lịch sử link)!");
      } catch (e) {
        alert("❌ Không đọc được file JSON sao lưu!");
      }
    };
    reader.readAsText(file, "UTF-8");
  }

  // ── Direct Video Modal + Animated 35s Step-by-Step Visual Guide (Zero innerHTML, Zero 404) ──
  const VIDEO_META = {
    v0: {
      title: "🎬 Giá Trị Nền Tảng & Cam Kết Bảo Mật 100% (35s)",
      src: "/videos/v0_giatri_baomat.mp4",
      steps: [
        { icon: "🛡️", t: "100% Cục Bộ Trên Máy Bạn", d: "Affiliate ID, Giỏ kèo & file CSV chỉ lưu và xử lý ngay trên trình duyệt — không đòi mật khẩu, không gửi server." },
        { icon: "🔗", t: "Bảo Toàn 100% Link Thành Viên", d: "Ở chế độ KOL, mọi nút Mua / Link / Zalo chỉ gắn đúng Affiliate ID đã kiểm tra Regex của chính bạn." },
        { icon: "⚖️", t: "Minh Bạch Thuế 10% (NĐ 252/2026)", d: "Tính sẵn tiền thực nhận sau thuế 10% trước khi chia sẻ & hỗ trợ xuất Ảnh Khoe Thành Tích 9:16." }
      ],
      ctaText: "🚀 Bắt Đầu Bước 1 Ngay", ctaTab: "start"
    },
    v1: {
      title: "🎬 Bước 1: Đăng Ký Shopee AFF (KTEVDC7) & Lấy ID (35s)",
      src: "/videos/v1_dangky_layid.mp4",
      steps: [
        { icon: "🎁", t: "1. Đăng ký Shopee Affiliate", d: "Bấm nút Copy mã giới thiệu chính thức KTEVDC7 và hoàn tất đăng ký tài khoản Shopee Affiliate miễn phí." },
        { icon: "🔑", t: "2. Copy Affiliate ID của bạn", d: "Mở mục Tài khoản trên Shopee Affiliate, copy dãy số Affiliate ID riêng của bạn." },
        { icon: "💾", t: "3. Dán & Lưu 1 lần duy nhất", d: "Vào Tab '🔗 Tạo Link' trên affinetvn.com → dán ID → bấm Lưu ID (máy tự nhớ vĩnh viễn)." }
      ],
      ctaText: "🔗 Mở Tab Tạo Link Để Lưu ID", ctaTab: "link"
    },
    v2: {
      title: "🎬 Bước 2: Chọn Kèo 8 Ngách & Gửi Zalo/Reels (35s)",
      src: "/videos/v2_chonkeo_taolink.mp4",
      steps: [
        { icon: "🎯", t: "1. Chọn Gu Ngách Của Bạn", d: "Mở Tab '🛍️ Kho Kèo' → tích chọn ngách bạn mạnh (Golf, Gia dụng, Ô tô, Làm đẹp, Pickleball...)." },
        { icon: "🔗", t: "2. Lấy Link Gắn 100% ID Bạn", d: "Bấm ☆ để lưu Giỏ kèo ruột, hoặc bấm 🔗 Link / 📤 để copy link sạch đã tự gắn ID của bạn." },
        { icon: "📤", t: "3. Chia Sẻ Ra Đơn Trong 3 Giây", d: "Gửi thẳng vào Zalo hội nhóm/học viên, dán bình luận ghim Facebook Reels, hoặc thêm vào giỏ TikTok." }
      ],
      ctaText: "🛍️ Mở Kho Kèo 8 Ngách Ngay", ctaTab: "deals"
    },
    v3: {
      title: "🎬 Bước 3: 4 Quy Tắc Chống Mất Đơn & Facebook Reels (35s)",
      src: "/videos/v3_chongmatdon_reels.mp4",
      steps: [
        { icon: "🗑️", t: "1. Xóa Giỏ Cũ & Thoát App", d: "Xóa sản phẩm cũ trong giỏ hàng Shopee (nếu có), đóng hẳn app Shopee rồi mới bấm link Affiliate." },
        { icon: "🚫", t: "2. Không Xem Live / Video Trước Khi Đặt", d: "Nếu lỡ xem Shopee Live/Video: vào Tôi → Cài đặt → Giới thiệu → Xóa bộ nhớ đệm 2 lần rồi bấm lại link." },
        { icon: "🎬", t: "3. Mẹo Bật Facebook Reels Tăng Lãi", d: "Liên kết kênh Facebook Reels trên Shopee Affiliate để nhận mức hoa hồng cơ bản cao vượt trội!" }
      ],
      ctaText: "🔗 Mở Tab Tạo Link 1 Chạm", ctaTab: "link"
    },
    v4: {
      title: "🎬 Bước 4: Quản Lý Giỏ, CSV & Ảnh Thành Tích (35s)",
      src: "/videos/v4_dashboard_thue10.mp4",
      steps: [
        { icon: "🛒", t: "1. Gom Kèo Ruột & Copy 1 Chạm", d: "Mở Tab '📊 Dashboard' → xem Giỏ Kèo Của Tôi và bấm Copy Cả Danh Sách gửi Zalo chỉ trong 1 giây." },
        { icon: "📈", t: "2. Thả File CSV Xem Lãi Thực 10%", d: "Tải file .CSV từ Shopee/TikTok thả vào máy tự tính đơn, Sub-ID mạnh nhất & thực nhận sau thuế 10%." },
        { icon: "🎨", t: "3. Tạo Ảnh Khoe Thành Tích 9:16", d: "Bấm 'Tạo Ảnh Khoe Thành Tích' xuất ảnh PNG sắc nét (có nút che số tiền chỉ hiện Hạng A/S/S+)." }
      ],
      ctaText: "📊 Mở Dashboard Ngay", ctaTab: "dash"
    }
  };

  const VIDEO_META_EN = {
    v0: {
      title: "🎬 AffiNet VN Value & 100% Privacy Pledge (35s)",
      src: "/videos/v0_giatri_baomat.mp4",
      steps: [
        { icon: "🛡️", t: "100% Local on Your Device", d: "Your Affiliate ID, Saved Deals & CSV files stay strictly in your browser — no password required, never uploaded." },
        { icon: "🔗", t: "100% Your Affiliate Link", d: "In KOL Mode, every Buy / Link / Share button attaches strictly your validated Affiliate ID — zero link tampering." },
        { icon: "⚖️", t: "10% Net Tax Ready (Decree 252/2026)", d: "See exact net earnings after 10% tax before sharing & export a 9:16 Achievement Card." }
      ],
      ctaText: "🚀 Start Step 1 Now", ctaTab: "start"
    },
    v1: {
      title: "🎬 Step 1: Register Shopee AFF (KTEVDC7) & Save ID (35s)",
      src: "/videos/v1_dangky_layid.mp4",
      steps: [
        { icon: "🎁", t: "1. Register Shopee Affiliate", d: "Click Copy official referral code KTEVDC7 and complete your free Shopee Affiliate registration." },
        { icon: "🔑", t: "2. Copy Your 11-Digit Affiliate ID", d: "Open Account in Shopee Affiliate and copy your personal 11-digit Affiliate ID." },
        { icon: "💾", t: "3. Paste & Save Once", d: "Open the '🔗 Quick Link' tab on affinetvn.com → paste your ID → click Save ID (remembered locally)." }
      ],
      ctaText: "🔗 Open Quick Link Tab to Save ID", ctaTab: "link"
    },
    v2: {
      title: "🎬 Step 2: Pick 8-Niche Deals & Share (35s)",
      src: "/videos/v2_chonkeo_taolink.mp4",
      steps: [
        { icon: "🎯", t: "1. Pick Your Niches", d: "Open the '🛍️ 8-Niche Deals' tab → select niches you know best (Golf, Home, Auto, Beauty, Pickleball...)." },
        { icon: "🔗", t: "2. Grab Your Clean Affiliate Link", d: "Tap ☆ to bookmark favorites, or tap 🔗 Link / 📤 to copy your clean link with 100% your ID." },
        { icon: "📤", t: "3. Share & Earn in 3 Seconds", d: "Send directly to Zalo/WhatsApp groups, pin under Facebook Reels comments, or add to TikTok Showcase." }
      ],
      ctaText: "🛍️ Open 8-Niche Deals Now", ctaTab: "deals"
    },
    v3: {
      title: "🎬 Step 3: 4 Anti-Loss Rules & Facebook Reels (35s)",
      src: "/videos/v3_chongmatdon_reels.mp4",
      steps: [
        { icon: "🗑️", t: "1. Clear Old Cart & Re-open App", d: "Remove old items from Shopee cart (if any), close Shopee app completely, then tap your Affiliate link." },
        { icon: "🚫", t: "2. Skip Shopee Live / Video Before Checkout", d: "If watched by mistake: Me → Settings → About → Clear Cache twice, then re-open your Affiliate link." },
        { icon: "🎬", t: "3. Boost Base Rate via Facebook Reels", d: "Link your Facebook Reels account in Shopee Affiliate to unlock significantly higher base commission rates!" }
      ],
      ctaText: "🔗 Open Quick Link Builder", ctaTab: "link"
    },
    v4: {
      title: "🎬 Step 4: Saved Deals, CSV & 9:16 Card (35s)",
      src: "/videos/v4_dashboard_thue10.mp4",
      steps: [
        { icon: "🛒", t: "1. 1-Tap Copy Favorite Deal List", d: "Open '📊 Dashboard' → Saved Deals and click Copy All Links to share your curated list in 1 second." },
        { icon: "📈", t: "2. Drop CSV for 10% Net Tax Report", d: "Upload your Shopee/TikTok .CSV to see total orders, top Sub-ID channel & exact net after 10% tax." },
        { icon: "🎨", t: "3. Export 9:16 Achievement Card", d: "Click 'Create 9:16 Card' for a crisp PNG (with a Privacy toggle to show Rank B/A/S/S+ only)." }
      ],
      ctaText: "📊 Open Dashboard Now", ctaTab: "dash"
    }
  };

  function renderAnimatedGuide(fb, m) {
    const frag = document.createDocumentFragment();
    const hdr = el("div", { className: "anim-guide-hdr" });
    hdr.appendChild(el("span", { className: "anim-pill" }, curLang === "en" ? "⚡ 35-SECOND VISUAL GUIDE" : "⚡ HƯỚNG DẪN TRỰC QUAN 35 GIÂY"));
    hdr.appendChild(el("div", { className: "anim-prog-track" }));
    const bar = el("div", { className: "anim-prog-fill" });
    hdr.lastChild.appendChild(bar);
    frag.appendChild(hdr);

    const list = el("div", { className: "anim-steps" });
    (m.steps || []).forEach((st, idx) => {
      const card = el("div", { className: "anim-step-card anim-d" + (idx + 1) });
      card.appendChild(el("div", { className: "anim-step-ico" }, st.icon));
      const txt = el("div", { className: "anim-step-txt" });
      txt.appendChild(el("div", { className: "anim-step-t" }, st.t));
      txt.appendChild(el("div", { className: "anim-step-d" }, st.d));
      card.appendChild(txt);
      list.appendChild(card);
    });
    frag.appendChild(list);

    if (m.ctaTab) {
      const ctaBtn = el("button", { type: "button", className: "btn btn-emerald", style: "width:100%;margin-top:10px;" }, m.ctaText || (curLang === "en" ? "Try It Now" : "Thực Hành Ngay"));
      ctaBtn.addEventListener("click", () => {
        closeVideoModal();
        switchMainTab(m.ctaTab, true);
      });
      frag.appendChild(ctaBtn);
    }
    fb.replaceChildren(frag);
    fb.style.display = "block";
  }

  function openVideoModal(key) {
    const srcMap = curLang === "en" ? VIDEO_META_EN : VIDEO_META;
    const m = srcMap[key] || srcMap.v0;
    const modal = $("videoModal"), vp = $("vPlayer"), fb = $("vFallback"), tt = $("vidModalTitle");
    if (!modal || !vp || !fb) return;
    tt.textContent = m.title;
    const validSrc = m.src && (m.src.startsWith("/videos/") || m.src.startsWith("https://"));
    if (!validSrc) {
      vp.pause();
      vp.removeAttribute("src");
      vp.style.display = "none";
      renderAnimatedGuide(fb, m);
    } else {
      fb.style.display = "none";
      vp.style.display = "block";
      vp.onerror = () => {
        vp.style.display = "none";
        renderAnimatedGuide(fb, m);
      };
      vp.src = m.src;
      vp.load();
      vp.play().catch(() => { });
    }
    modal.classList.add("open");
  }

  function closeVideoModal() {
    const modal = $("videoModal"), vp = $("vPlayer");
    if (vp) { vp.pause(); vp.removeAttribute("src"); }
    if (modal) modal.classList.remove("open");
  }

  // ── Achievement Card Modal ──
  function renderAchievementPreview() {
    const canvas = $("achCanvas");
    const hideChk = $("achHideMoney");
    if (canvas && window.AffiNetAchievement) {
      window.AffiNetAchievement.render(canvas, lastCsvStats, Boolean(hideChk && hideChk.checked));
    }
  }

  function openAchModal() {
    if ($("achModal")) {
      $("achModal").classList.add("open");
      renderAchievementPreview();
    }
  }

  function closeAchModal() {
    if ($("achModal")) $("achModal").classList.remove("open");
  }

  // ── Niche Filter & Role Switcher ──
  function renderNicheChecks() {
    document.querySelectorAll(".niche-chk").forEach((b) => {
      b.classList.toggle("on", myNiches.includes(b.dataset.mycat));
    });
  }

  function updateBuyerCountdown() {
    const cdEl = $("buyerCountdown");
    if (!cdEl) return;
    const now = new Date();
    const hours = [0, 9, 12, 15, 18, 21];
    let next = null;
    for (const h of hours) {
      const t = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, 0, 0);
      if (t > now) { next = t; break; }
    }
    if (!next) next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
    const diff = Math.max(0, Math.floor((next - now) / 1000));
    const hh = String(Math.floor(diff / 3600)).padStart(2, "0");
    const mm = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
    const ss = String(diff % 60).padStart(2, "0");
    const nextSlot = String(next.getHours()).padStart(2, "0") + ":00";
    cdEl.textContent = curLang === "en"
      ? ("⏱️ " + hh + ":" + mm + ":" + ss + " left → " + nextSlot + " Slot")
      : ("⏱️ Còn " + hh + ":" + mm + ":" + ss + " → Deal " + nextSlot);
  }
  setInterval(updateBuyerCountdown, 1000);

  function setBuyerView(view) {
    buyerView = view || "all";
    document.querySelectorAll("[data-buyer-view]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-buyer-view") === buyerView);
    });
    const banner = $("buyerDealBanner");
    const bTitle = $("buyerBannerTitle");
    const slotsWrap = $("buyerSlotChips");
    const head = $("dealsHeading");
    const isEn = curLang === "en";
    if (document.body.classList.contains("buyer-mode")) {
      if (head) {
        if (buyerView === "discount") head.textContent = isEn ? "🔥 Hot Shopee Discounts — List Price vs Sale Price" : "🔥 Deal Giảm Giá Sâu Shopee — So Sánh Giá Niêm Yết & Giá Giảm";
        else if (buyerView === "upcoming") head.textContent = isEn ? "⏰ Upcoming Shopee Flash Sale Slots — Grab on Time" : "⏰ Deal Chờ Chốt Theo Khung Giờ Shopee — Canh Giờ Săn Giá Tốt";
        else head.textContent = isEn ? "🛍️ 8-Niche Curated Products — 100% Verified Shopee Links" : "🛍️ Sản Phẩm Tuyển Chọn 8 Ngách — 100% Link Chuẩn Shopee";
      }
      if (banner) banner.style.display = (buyerView === "all") ? "none" : "block";
      if (bTitle) {
        bTitle.textContent = buyerView === "upcoming"
          ? (isEn ? "⚡ Upcoming Flash Sale Slots — Pick a Time Slot & Grab on Shopee" : "⚡ Deal Khung Giờ Sắp Diễn Ra — Chọn Khung Giờ & Bấm Vào Shopee Canh Chốt")
          : (isEn ? "🔥 Live Discounts — Strikethrough List Price & Sale Price" : "🔥 Deal Đang Giảm Giá — Giá Niêm Yết Gạch Ngang & Giá Giảm Thực Tế");
      }
      if (slotsWrap) slotsWrap.style.display = (buyerView === "upcoming") ? "flex" : "none";
      updateBuyerCountdown();
    }
    syncSortAndStatusLabels();
    visibleLimit = 20;
    renderCatalog();
  }

  function setRoleMode(mode, shouldScroll) {
    const isBuyer = mode === "buyer";
    document.body.classList.toggle("buyer-mode", isBuyer);
    if ($("roleKol")) $("roleKol").classList.toggle("active", !isBuyer);
    if ($("roleBuyer")) $("roleBuyer").classList.toggle("active", isBuyer);
    const dealsTabBtn = document.querySelector(".mtab-btn[data-mtab='deals'][data-buyer-view='all']");
    if (dealsTabBtn) {
      dealsTabBtn.textContent = isBuyer
        ? (curLang === "en" ? "🛍️ Curated Products" : "🛍️ Sản Phẩm Tuyển Chọn")
        : (curLang === "en" ? "🛍️ 8-Niche Deals" : "🛍️ Kho Kèo");
    }
    if ($("mobDealsLbl")) $("mobDealsLbl").textContent = isBuyer ? (curLang === "en" ? "Curated" : "Tuyển Chọn") : (curLang === "en" ? "Deals" : "Kho Kèo");
    const head = $("dealsHeading");
    if (head && !isBuyer) head.textContent = curLang === "en" ? "🛍️ 8-Niche Curated Deals — 100% Real Photos & Clean Links" : "🛍️ Kho Kèo 8 Ngách — 100% Ảnh Thật & Link Sạch";
    syncSortAndStatusLabels();
    localStorage.setItem("affinet_role_mode", isBuyer ? "buyer" : "kol");
    if (isBuyer) {
      switchMainTab("deals", shouldScroll);
      setBuyerView(buyerView || "all");
    } else {
      renderCatalog();
    }
  }

  function openInstallModal() {
    if ($("pwaModal")) $("pwaModal").classList.add("open");
  }
  function closeInstallModal() {
    if ($("pwaModal")) $("pwaModal").classList.remove("open");
  }

  // ── Bind All Event Listeners (Zero Inline onclick!) ──
  function bindEvents() {
    if ($("langVi")) $("langVi").addEventListener("click", () => applyLang("vi"));
    if ($("langEn")) $("langEn").addEventListener("click", () => applyLang("en"));

    if ($("btnLargeMode")) {
      if (localStorage.getItem("affinet_large") === "1") document.body.classList.add("large-mode");
      $("btnLargeMode").addEventListener("click", () => {
        const on = document.body.classList.toggle("large-mode");
        localStorage.setItem("affinet_large", on ? "1" : "0");
      });
    }

    // Support dropdown
    const btnSup = $("btnSupportMenu"), supMenu = $("supportMenu");
    if (btnSup && supMenu) {
      btnSup.addEventListener("click", (e) => { e.stopPropagation(); supMenu.classList.toggle("open"); });
      document.addEventListener("click", (e) => { if (!supMenu.contains(e.target) && e.target !== btnSup) supMenu.classList.remove("open"); });
    }

    // Role switcher
    if ($("roleKol")) $("roleKol").addEventListener("click", () => setRoleMode("kol", false));
    if ($("roleBuyer")) $("roleBuyer").addEventListener("click", () => setRoleMode("buyer", true));

    // 4-Tab switcher (sticky top bar + mobile bottom bar + buyer deal tabs + inline jump buttons)
    document.querySelectorAll("[data-mtab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.getAttribute("data-mtab");
        const bv = btn.getAttribute("data-buyer-view");
        switchMainTab(tab, false);
        if (bv && document.body.classList.contains("buyer-mode")) {
          setBuyerView(bv);
        }
      });
    });
    document.querySelectorAll(".slot-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll(".slot-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        activeFlashSlot = chip.getAttribute("data-slot") || "all";
        renderCatalog();
      });
    });
    document.querySelectorAll("[data-jump-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchMainTab(btn.getAttribute("data-jump-tab"), true));
    });

    // Video modal buttons
    document.querySelectorAll("[data-video]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (supMenu) supMenu.classList.remove("open");
        openVideoModal(btn.getAttribute("data-video"));
      });
    });
    if ($("btnCloseVideo")) $("btnCloseVideo").addEventListener("click", closeVideoModal);
    if ($("videoModal")) $("videoModal").addEventListener("click", (e) => { if (e.target.id === "videoModal") closeVideoModal(); });

    // Copy KTEVDC7 buttons
    document.querySelectorAll("[data-copy-ref]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigator.clipboard.writeText("KTEVDC7").catch(() => { });
      });
    });

    // PWA Install modal
    if ($("btnInstallApp")) $("btnInstallApp").addEventListener("click", openInstallModal);
    if ($("btnOpenInstallExt")) $("btnOpenInstallExt").addEventListener("click", openInstallModal);
    if ($("btnOkPwa")) $("btnOkPwa").addEventListener("click", closeInstallModal);
    if ($("pwaModal")) $("pwaModal").addEventListener("click", (e) => { if (e.target.id === "pwaModal") closeInstallModal(); });
    if ($("btnNativeInstallNow")) {
      $("btnNativeInstallNow").addEventListener("click", () => {
        if (deferredInstallPrompt) {
          deferredInstallPrompt.prompt();
          deferredInstallPrompt = null;
        }
      });
    }

    // Quick Link builder
    if ($("qUrl")) $("qUrl").addEventListener("input", updateQuickLink);
    if ($("qAffId")) {
      $("qAffId").value = kolId;
      $("qAffId").addEventListener("change", (e) => syncKolId(e.target.value, false));
    }
    if ($("kolAffId")) $("kolAffId").value = kolId;
    if ($("btnSaveKolId")) $("btnSaveKolId").addEventListener("click", () => syncKolId($("kolAffId").value, true));
    if ($("btnSaveQuickId")) $("btnSaveQuickId").addEventListener("click", () => syncKolId($("qAffId").value, true));

    document.querySelectorAll(".subid-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll(".subid-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        quickSub = chip.dataset.sub || "zalo_khach";
        updateQuickLink();
      });
    });

    if ($("btnQuickCopy")) {
      $("btnQuickCopy").addEventListener("click", async () => {
        if ($("qAffId") && $("qAffId").value.trim() !== kolId) {
          if (!syncKolId($("qAffId").value, true)) return;
        }
        let rawInput = $("qUrl").value.trim();
        if (/\/\/(vn\.shp\.ee|s\.shopee\.vn|shp\.ee)\//i.test(rawInput)) {
          const resolved = await resolveShopeeShortUrl(rawInput);
          if (resolved) {
            rawInput = resolved;
            $("qUrl").value = resolved;
            updateQuickLink(true);
          }
        }
        const built = buildKolLink(rawInput, quickSub);
        if (!built) return alert("Vui lòng dán link sản phẩm Shopee / TikTok Shop ở ô 1 trước nhé!");
        addLinkHistory("Link tạo nhanh 1 chạm", built, quickSub);
        navigator.clipboard.writeText(built).then(() => {
          const old = $("btnQuickCopy").textContent;
          $("btnQuickCopy").textContent = "✅ Đã Copy Link!";
          setTimeout(() => { $("btnQuickCopy").textContent = old; }, 1600);
        }).catch(() => { });
      });
    }
    if ($("btnQuickShare")) {
      $("btnQuickShare").addEventListener("click", async () => {
        if ($("qAffId") && $("qAffId").value.trim() !== kolId) {
          if (!syncKolId($("qAffId").value, true)) return;
        }
        let rawInput = $("qUrl").value.trim();
        if (/\/\/(vn\.shp\.ee|s\.shopee\.vn|shp\.ee)\//i.test(rawInput)) {
          const resolved = await resolveShopeeShortUrl(rawInput);
          if (resolved) {
            rawInput = resolved;
            $("qUrl").value = resolved;
            updateQuickLink(true);
          }
        }
        const built = buildKolLink(rawInput, quickSub);
        if (!built) return alert("Vui lòng dán link sản phẩm ở ô 1 trước nhé!");
        addLinkHistory("Link chia sẻ nhanh", built, quickSub);
        shareOrCopy("Sản phẩm hay chia sẻ qua AffiNet VN", built, $("btnQuickShare"));
      });
    }

    // Catalog filters
    document.querySelectorAll(".cat-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll(".cat-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        activeCat = pill.dataset.cat || "all";
        visibleLimit = 20;
        renderCatalog();
      });
    });
    document.querySelectorAll(".niche-chk").forEach((b) => {
      b.addEventListener("click", () => {
        const c = b.dataset.mycat;
        if (myNiches.includes(c)) myNiches = myNiches.filter((x) => x !== c);
        else myNiches.push(c);
        localStorage.setItem("affinet_my_niches", JSON.stringify(myNiches));
        activeCat = "all";
        document.querySelectorAll(".cat-pill").forEach((p) => p.classList.toggle("active", p.dataset.cat === "all"));
        visibleLimit = 20;
        renderNicheChecks();
        renderCatalog();
      });
    });
    if ($("btnResetNiches")) {
      $("btnResetNiches").addEventListener("click", () => {
        myNiches = [];
        localStorage.setItem("affinet_my_niches", "[]");
        activeCat = "all";
        visibleLimit = 20;
        renderNicheChecks();
        renderCatalog();
      });
    }
    if ($("catSearch")) $("catSearch").addEventListener("input", (e) => { searchQuery = e.target.value.trim(); visibleLimit = 20; renderCatalog(); });
    if ($("catSort")) $("catSort").addEventListener("change", (e) => { sortMode = e.target.value; visibleLimit = 20; renderCatalog(); });
    if ($("btnLoadMore")) $("btnLoadMore").addEventListener("click", () => { visibleLimit += 20; renderCatalog(); });
    if ($("btnRefreshCatalog")) $("btnRefreshCatalog").addEventListener("click", () => loadCatalogSWR(true));

    // Dashboard sub-tabs
    document.querySelectorAll(".dash-tab").forEach((t) => {
      t.addEventListener("click", () => {
        document.querySelectorAll(".dash-tab").forEach((x) => x.classList.remove("active"));
        document.querySelectorAll(".dash-panel").forEach((x) => x.classList.remove("active"));
        t.classList.add("active");
        const p = $("dpanel-" + t.dataset.dtab);
        if (p) p.classList.add("active");
      });
    });

    if ($("btnCopyAllCart")) {
      $("btnCopyAllCart").addEventListener("click", () => {
        const saved = myCartIds.map((id) => allProducts.find((p) => p.id === id)).filter(Boolean);
        if (!saved.length) return alert("Giỏ kèo của bạn đang trống — hãy vào Tab Kho Kèo bấm ☆ trước nhé!");
        const text = "🔥 DANH SÁCH SẢN PHẨM TUYỂN CHỌN:\n\n" + saved.map((p, i) => (i + 1) + ". " + p.name + " (" + fmt(p.price) + ")\n👉 " + buildKolLink(p.cleanUrl || p.url, "my_cart")).join("\n\n");
        navigator.clipboard.writeText(text).then(() => alert("✅ Đã copy trọn bộ " + saved.length + " sản phẩm kèm 100% ID của bạn!")).catch(() => { });
      });
    }
    if ($("btnClearCart")) {
      $("btnClearCart").addEventListener("click", () => {
        myCartIds = [];
        localStorage.setItem("affinet_my_cart", "[]");
        renderMyCart();
        renderCatalog();
      });
    }
    if ($("btnClearHist")) {
      $("btnClearHist").addEventListener("click", () => {
        linkHistory = [];
        localStorage.setItem("affinet_link_hist", "[]");
        renderLinkHistory();
      });
    }

    // Backup & Restore JSON
    if ($("btnExportBackup")) $("btnExportBackup").addEventListener("click", exportBackupJson);
    if ($("restoreBackupInput")) {
      $("restoreBackupInput").addEventListener("change", (e) => {
        restoreBackupJson(e.target.files && e.target.files[0]);
        e.target.value = "";
      });
    }

    // CSV Demo & Upload
    if ($("btnDemoCsv")) {
      $("btnDemoCsv").addEventListener("click", () => {
        renderCsvStats([
          { name: "Thảm tập Putting Golf trả bóng tự động", gmv: 1266000, comm: 151920, sub: "hoi_golf" },
          { name: "Súng Massage giãn cơ Mini 6 chế độ", gmv: 1780000, comm: 249200, sub: "fb_reel" },
          { name: "Kem chống nắng nâng tông thể thao", gmv: 920000, comm: 165600, sub: "zalo_khach" },
          { name: "Vợt Pickleball Carbon 16mm", gmv: 2150000, comm: 258000, sub: "hoi_golf" },
          { name: "Sạc nhanh GaN 65W trên ô tô", gmv: 780000, comm: 93600, sub: "zalo_khach" }
        ]);
      });
    }
    if ($("csvFileInput")) {
      $("csvFileInput").addEventListener("change", (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        const reader = new FileReader();
        reader.onload = () => {
          const lines = String(reader.result || "").split(/\r?\n/).filter((x) => x.trim());
          if (lines.length < 2) return alert("File CSV không có dữ liệu đơn hàng!");
          const hdr = lines[0].toLowerCase().split(",");
          const idxName = hdr.findIndex((h) => /item|product|tên|san pham/.test(h));
          const idxGmv = hdr.findIndex((h) => /amount|gmv|giá trị|doanh thu|order/.test(h));
          const idxComm = hdr.findIndex((h) => /comm|hoa hồng|est/.test(h));
          const idxSub = hdr.findIndex((h) => /sub_id|subid|kênh/.test(h));
          const rows = lines.slice(1).map((ln) => {
            const cols = ln.split(",");
            return {
              name: (idxName >= 0 ? cols[idxName] : cols[0] || "Sản phẩm").replace(/^"|"$/g, ""),
              gmv: parseNum(idxGmv >= 0 ? cols[idxGmv] : 0),
              comm: parseNum(idxComm >= 0 ? cols[idxComm] : 0),
              sub: (idxSub >= 0 ? cols[idxSub] : "affinet_web").replace(/^"|"$/g, "") || "affinet_web"
            };
          }).filter((r) => r.gmv > 0 || r.comm > 0);
          if (!rows.length) return alert("Không tìm thấy cột Giá trị đơn / Hoa hồng trong file CSV.");
          renderCsvStats(rows);
        };
        reader.readAsText(f, "UTF-8");
      });
    }

    // Viral Achievement Card Modal
    if ($("btnOpenAchCard")) $("btnOpenAchCard").addEventListener("click", openAchModal);
    if ($("btnCloseAch")) $("btnCloseAch").addEventListener("click", closeAchModal);
    if ($("achModal")) $("achModal").addEventListener("click", (e) => { if (e.target.id === "achModal") closeAchModal(); });
    if ($("achHideMoney")) $("achHideMoney").addEventListener("change", renderAchievementPreview);
    if ($("btnDownloadAch")) {
      $("btnDownloadAch").addEventListener("click", () => {
        if (window.AffiNetAchievement && $("achCanvas")) window.AffiNetAchievement.downloadPng($("achCanvas"));
      });
    }
    if ($("btnShareAch")) {
      $("btnShareAch").addEventListener("click", () => {
        if (window.AffiNetAchievement && $("achCanvas")) window.AffiNetAchievement.sharePng($("achCanvas"));
      });
    }
  }

  // ── Live Shopee Voucher Hub (v6.1.2 — Zero innerHTML, Full Affiliate Attribution) ──
  let allVouchers = [];
  let voucherFilter = "all";
  let voucherQuery = "";

  function buildShopeeVoucherUrl() {
    const base = "https://shopee.vn/m/ma-giam-gia";
    const isBuyer = document.body.classList.contains("buyer-mode");
    if (!isBuyer) {
      if (kolId) {
        const u = new URL(base);
        u.searchParams.set("utm_source", "an_" + kolId);
        u.searchParams.set("utm_medium", "affiliates");
        u.searchParams.set("utm_campaign", "affinet_voucher");
        return u.toString();
      }
      return base;
    }
    try {
      const sample = allProducts.find((p) => p && p.url && p.url.indexOf("utm_source=") !== -1);
      if (sample) {
        const su = new URL(sample.url);
        const src = su.searchParams.get("utm_source");
        if (src) {
          const u = new URL(base);
          u.searchParams.set("utm_source", src);
          u.searchParams.set("utm_medium", "affiliates");
          u.searchParams.set("utm_campaign", "affinet_voucher");
          return u.toString();
        }
      }
    } catch (e) { }
    return base;
  }

  function renderVouchers() {
    const grid = $("voucherGrid");
    if (!grid) return;
    const hubBtn = $("btnOpenShopeeVoucherHub");
    const voucherHubUrl = buildShopeeVoucherUrl();
    if (hubBtn) hubBtn.href = voucherHubUrl;

    const isEn = curLang === "en";
    const q = voucherQuery.trim().toLowerCase();
    const list = allVouchers.filter((v) => {
      const name = String(v.name || "");
      const code = String((v.coupons && v.coupons[0] && v.coupons[0].coupon_code) || "");
      const desc = String((v.coupons && v.coupons[0] && v.coupons[0].coupon_desc) || name);
      const hay = (name + " " + code + " " + desc).toLowerCase();
      if (q && hay.indexOf(q) === -1) return false;
      if (voucherFilter === "pct") return hay.indexOf("%") !== -1;
      if (voucherFilter === "cash") return hay.indexOf("%") === -1 && /vnđ|vnd|000|k\b/.test(hay);
      if (voucherFilter === "mall") return /official|mall|store|flagship/.test(hay);
      if (voucherFilter === "lowmin") {
        const m = hay.match(/tối thiểu\s*([0-9.,]+)/);
        if (!m) return true;
        const num = Number(m[1].replace(/[.,]/g, "")) || 0;
        return num <= 150000;
      }
      return true;
    });

    if ($("voucherCountBadge")) {
      $("voucherCountBadge").textContent = isEn
        ? ("🎟️ " + list.length + " live vouchers")
        : ("🎟️ " + list.length + " mã đang hoạt động");
    }

    grid.replaceChildren();
    if (!list.length) {
      grid.appendChild(el("div", { className: "empty-box", style: "grid-column:1/-1;" },
        isEn ? "No matching vouchers found. Try another keyword or tap Open Shopee Voucher Hub!"
             : "Chưa tìm thấy mã phù hợp. Thử từ khóa khác hoặc bấm Mở Kho Voucher Sàn Shopee nhé!"
      ));
      return;
    }

    const frag = document.createDocumentFragment();
    list.forEach((v) => {
      const rawName = String(v.name || "");
      const shopMatch = rawName.match(/^\[([^\]]+)\]/);
      const shopLabel = shopMatch ? shopMatch[1] : "Shopee Voucher";
      const firstCoupon = (Array.isArray(v.coupons) && v.coupons[0]) ? v.coupons[0] : {};
      const code = String(firstCoupon.coupon_code || "").trim();
      const desc = String(firstCoupon.coupon_desc || rawName.replace(/^\[[^\]]+\]-?/, "")).trim();
      const exp = String(v.endTime || "").trim();

      const card = el("article", { className: "vch-card" });
      const top = el("div", { className: "vch-top" });
      top.appendChild(el("span", { className: "vch-shop" }, "🏷️ " + shopLabel));
      if (exp) top.appendChild(el("span", { className: "vch-exp" }, (isEn ? "Exp: " : "HSD: ") + exp));
      card.appendChild(top);

      card.appendChild(el("div", { className: "vch-desc" }, desc));

      const foot = el("div", { className: "vch-foot" });
      if (code) {
        foot.appendChild(el("span", { className: "vch-code" }, code));
      } else {
        foot.appendChild(el("span", { className: "vch-code" }, isEn ? "AUTO-APPLY" : "LƯU TỰ ĐỘNG"));
      }

      const btns = el("div", { className: "vch-btns" });
      if (code) {
        const copyBtn = el("button", { type: "button", className: "btn btn-emerald btn-xs" }, isEn ? "📋 Copy Code" : "📋 Copy Mã");
        copyBtn.addEventListener("click", () => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(code).catch(() => { });
          }
          copyBtn.textContent = isEn ? "✅ Copied!" : "✅ Đã Copy!";
          setTimeout(() => { copyBtn.textContent = isEn ? "📋 Copy Code" : "📋 Copy Mã"; }, 1800);
        });
        btns.appendChild(copyBtn);
      }
      const goBtn = el("a", {
        href: voucherHubUrl,
        target: "_blank",
        rel: "noopener noreferrer",
        className: "btn btn-outline btn-xs"
      }, isEn ? "🚀 Use on Shopee" : "🚀 Áp Trên Shopee");
      btns.appendChild(goBtn);

      foot.appendChild(btns);
      card.appendChild(foot);
      frag.appendChild(card);
    });
    grid.appendChild(frag);
  }

  async function loadVouchers(force) {
    try {
      const url = "/vouchers.json" + (force ? ("?t=" + Date.now()) : "");
      const res = await fetch(url, { cache: force ? "no-store" : "default" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (Array.isArray(data)) {
        allVouchers = data;
      }
    } catch (e) { }
    renderVouchers();
  }

  // ── Bootstrap (DOMContentLoaded-safe, 0ms instant state render) ──
  function initApp() {
    bindEvents();
    if ($("voucherSearch")) {
      $("voucherSearch").addEventListener("input", (e) => {
        voucherQuery = e.target.value || "";
        renderVouchers();
      });
    }
    if ($("btnRefreshVouchers")) {
      $("btnRefreshVouchers").addEventListener("click", () => loadVouchers(true));
    }
    document.querySelectorAll("[data-vf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        voucherFilter = btn.getAttribute("data-vf") || "all";
        document.querySelectorAll("[data-vf]").forEach((b) => b.classList.toggle("active", b === btn));
        renderVouchers();
      });
    });
    renderNicheChecks();
    renderLinkHistory();
    applyLang(curLang);
    updateQuickLink();
    // 0ms immediate render from EMBEDDED_FALLBACK_DEALS + silent background catalog.json refresh
    applyCatalogItems(allProducts, "Đã sẵn sàng");
    loadCatalogSWR(false);
    loadVouchers(false);

    if (localStorage.getItem("affinet_role_mode") === "buyer") {
      setRoleMode("buyer", false);
    } else {
      switchMainTab(kolId ? "link" : "start", false);
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
  } else {
    initApp();
  }
})();
