# % AffiNet VN — Open-Source Transparent Shopee Affiliate & Deal Toolkit

> **Live Platform:** https://affinetvn.com/  
> **Chrome Web Store:** https://chromewebstore.google.com/detail/dafanohnjllgcheegcjhopbdihajljba  
> **Facebook Community:** https://www.facebook.com/groups/937089652823587  
> **Telegram Deal Bot (08:00 • 12:00 • 20:00):** https://t.me/+rJmQoN_qnAk1NmU1  
> **Founder & CEO:** [Trần Văn Triều](https://www.facebook.com/tranvantrieu.thestoneman)

---

## 🇻🇳 Tiếng Việt — Giới Thiệu Nhanh

**AffiNet VN (`v6.1.3`)** là bộ công cụ **Web + PWA + Chrome Extension** mã nguồn mở (phần giao diện & tiện ích) giúp **mọi nhà làm Affiliate Shopee minh bạch trong 3 giây** và giúp **người mua săn Deal / Kho Voucher Shopee thật**.

### 🛡️ Cam Kết 3 KHÔNG (Kiểm Chứng Trực Tiếp Qua Mã Nguồn)
1. **KHÔNG can thiệp link KOL:** Chế độ KOL gắn **100% Affiliate ID của chính bạn** (lưu cục bộ trên trình duyệt).
2. **KHÔNG cần đăng nhập / KHÔNG thu thập dữ liệu:** File CSV doanh thu, Giỏ kèo, Lịch sử link xử lý **100% offline ngay trên máy bạn**.
3. **KHÔNG mã độc / DOM-XSS:** `0` lệnh `.innerHTML`, `0` inline script, Strict CSP (`script-src 'self'`).

### ✨ Tính Năng Nổi Bật (Gói Free `v6.1.x`)
- **🔗 Tạo Link 1 Chạm (3 giây):** Hỗ trợ tự bung link rút gọn `s.shopee.vn` / `vn.shp.ee`, gắn Sub-ID theo kênh chia sẻ.
- **🛍️ Kho Kèo 8 Ngách & Săn Deal Người Mua:** Tách riêng chế độ *KOL* và *Người mua* (Sản phẩm tuyển chọn, Deal Giảm Giá, Deal Chờ Chốt khung giờ tương lai).
- **🎟️ Kho 20+ Voucher Shopee Thật:** Tìm kiếm, lọc mã giảm % / tiền mặt / Official Mall, copy 1 chạm & hướng dẫn 2 bước ráp mã không mất hoa hồng.
- **📊 Dashboard CSV & Thuế TNCN 10% (NĐ 252/2026):** Tự tính thực nhận sau thuế 10%, xuất Ảnh Khoe Thành Tích 9:16.
- **🌐 Song ngữ 100% VI / EN:** Sẵn sàng cho cả KOL Việt Nam và cộng đồng Expat sống tại Việt Nam.
- **✨ Lộ trình Gói Pro (`v7.0`):** Sẽ mở khóa bộ công cụ AI Tạo Ảnh, Tạo Clip Ngắn, Trợ Lý Nội Dung & Phân Tích Chuyên Sâu / Sổ Thuế S1a.

---

## 🇬🇧 English — Overview

**AffiNet VN (`v6.1.3`)** is a bilingual (**VI / EN**), privacy-first Shopee Affiliate & Live Deal toolkit built for creators, everyday affiliates, and expats living in Vietnam.

- **Zero Login & 100% Local Privacy:** Affiliate IDs, CSV reports, and saved lists never leave your browser.
- **Transparent Open-Source Client:** Inspect `web/` and `extension/` directly to verify zero hidden tracking or ID hijacking.
- **Live Voucher Hub & Future Flash Sale Slots:** Updated automatically every 2 hours with clear reference pricing.

---

## 📁 Repository Structure

```text
├── web/                        # Hardened Zero-innerHTML Web App & PWA (v6.1.3)
│   ├── index.html              # Main bilingual VI/EN app
│   ├── tinh-thue.html          # 2026 10% Affiliate Tax Calculator (Decree 252/2026)
│   ├── privacy.html            # Privacy Policy
│   ├── manifest.json & sw.js   # PWA support
│   └── js/                     # app.js, achievement-card.js, tinh-thue.js
├── extension/                  # Official Chrome Web Store Extension (Manifest V3)
├── verify_affinet_predeploy.py # Automated 15-point security & integrity audit
├── SECURITY.md                 # Security & 3-NO Pledge
└── LICENSE                     # MIT License
```

## ✅ Self-Verify Security (15 Checks)

```bash
python verify_affinet_predeploy.py
```

---
*Built with transparency in Vietnam • Support: `support@affinetvn.com`*
