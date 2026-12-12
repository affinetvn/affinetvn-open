// AffiNet VN v5.0 — Viral Achievement Card Generator (HTML5 Canvas 9:16 • 1080x1920)
// 100% Client-Side, Zero innerHTML, Strict CSP Compatible
(function () {
  "use strict";

  function getIncomeTier(netVnd) {
    if (netVnd >= 20000000) return { rank: "HẠNG S+", badge: "TOP CREATOR", range: "20M+ VNĐ / kỳ" };
    if (netVnd >= 5000000)  return { rank: "HẠNG S",  badge: "PRO AFFILIATE", range: "5M – 20M VNĐ / kỳ" };
    if (netVnd >= 1000000)  return { rank: "HẠNG A",  badge: "RISING KOL", range: "1M – 5M VNĐ / kỳ" };
    return { rank: "HẠNG B", badge: "NEW CREATOR", range: "Khởi đầu vững chắc" };
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function fmtVnd(n) {
    return Math.round(n || 0).toLocaleString("vi-VN") + " đ";
  }

  function drawAchievementCard(canvas, stats, hideExact) {
    const W = 1080, H = 1920;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    // 1. Rich Emerald-Slate Luxury Gradient Background
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#064E3B");
    bg.addColorStop(0.45, "#047857");
    bg.addColorStop(1, "#0F172A");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle decorative geometric glow circles
    ctx.fillStyle = "rgba(16, 185, 129, 0.16)";
    ctx.beginPath(); ctx.arc(920, 260, 320, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(2, 132, 199, 0.14)";
    ctx.beginPath(); ctx.arc(140, 1620, 340, 0, Math.PI * 2); ctx.fill();

    // 2. Top Brand Pill
    roundRect(ctx, 310, 110, 460, 74, 37);
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    ctx.fill();
    ctx.strokeStyle = "rgba(167,243,208,0.45)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#ECFDF5";
    ctx.font = "800 32px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("AFFINET VN • CREATOR REPORT", W / 2, 158);

    // 3. Main Title
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "900 66px Arial, sans-serif";
    ctx.fillText("THÀNH TÍCH AFFILIATE", W / 2, 290);

    ctx.fillStyle = "#A7F3D0";
    ctx.font = "600 32px Arial, sans-serif";
    const dateStr = new Date().toLocaleDateString("vi-VN");
    ctx.fillText("Chuẩn Thuế 10% (NĐ 252/2026) • " + dateStr, W / 2, 346);

    // 4. Main White Highlight Card
    roundRect(ctx, 84, 420, W - 168, 1080, 44);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();

    const tier = getIncomeTier(stats.net || 0);

    // Tier Pill inside Card
    roundRect(ctx, 320, 476, 440, 68, 34);
    ctx.fillStyle = "#ECFDF5";
    ctx.fill();
    ctx.fillStyle = "#047857";
    ctx.font = "800 30px Arial, sans-serif";
    ctx.fillText("🏆 " + tier.rank + " • " + tier.badge, W / 2, 521);

    // Hero Net Earnings Box
    roundRect(ctx, 136, 588, W - 272, 280, 32);
    const boxGrad = ctx.createLinearGradient(136, 588, W - 136, 868);
    boxGrad.addColorStop(0, "#059669");
    boxGrad.addColorStop(1, "#0284C7");
    ctx.fillStyle = boxGrad;
    ctx.fill();

    ctx.fillStyle = "#D1FAE5";
    ctx.font = "700 28px Arial, sans-serif";
    ctx.fillText("HOA HỒNG THỰC NHẬN (SAU THUẾ 10%)", W / 2, 654);

    ctx.fillStyle = "#FFFFFF";
    if (hideExact) {
      ctx.font = "900 84px Arial, sans-serif";
      ctx.fillText(tier.rank, W / 2, 762);
      ctx.fillStyle = "#E0F2FE";
      ctx.font = "600 30px Arial, sans-serif";
      ctx.fillText("Mức thu nhập: " + tier.range + " (Đã ẩn số lẻ)", W / 2, 828);
    } else {
      ctx.font = "900 78px Arial, sans-serif";
      ctx.fillText(fmtVnd(stats.net || 0), W / 2, 762);
      ctx.fillStyle = "#E0F2FE";
      ctx.font = "600 28px Arial, sans-serif";
      ctx.fillText("Gộp trước thuế: " + fmtVnd(stats.gross || 0), W / 2, 826);
    }

    // 2 Metric Sub-cards (Orders + Top Niche/Channel)
    const subY = 918, subH = 210, subW = 382;
    // Left: Total Orders
    roundRect(ctx, 136, subY, subW, subH, 26);
    ctx.fillStyle = "#F8FAFC";
    ctx.fill();
    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#64748B";
    ctx.font = "700 26px Arial, sans-serif";
    ctx.fillText("TỔNG ĐƠN HỢP LỆ", 136 + subW / 2, subY + 62);
    ctx.fillStyle = "#0F172A";
    ctx.font = "900 64px Arial, sans-serif";
    ctx.fillText(String(stats.orders || 0), 136 + subW / 2, subY + 150);

    // Right: Best Channel / Niche
    const rx = W - 136 - subW;
    roundRect(ctx, rx, subY, subW, subH, 26);
    ctx.fillStyle = "#F8FAFC";
    ctx.fill();
    ctx.strokeStyle = "#CBD5E1";
    ctx.stroke();

    ctx.fillStyle = "#64748B";
    ctx.font = "700 26px Arial, sans-serif";
    ctx.fillText("KÊNH / NGÁCH MẠNH NHẤT", rx + subW / 2, subY + 62);
    ctx.fillStyle = "#047857";
    ctx.font = "800 36px Arial, sans-serif";
    const topChan = String(stats.topSub || "affinet_web").slice(0, 16);
    ctx.fillText(topChan, rx + subW / 2, subY + 144);

    // Top Product Highlight
    roundRect(ctx, 136, 1170, W - 272, 166, 26);
    ctx.fillStyle = "#FFFBEB";
    ctx.fill();
    ctx.strokeStyle = "#FDE68A";
    ctx.stroke();

    ctx.fillStyle = "#92400E";
    ctx.font = "700 25px Arial, sans-serif";
    ctx.fillText("🔥 SẢN PHẨM CHỦ LỰC RA ĐƠN CAO NHẤT", W / 2, 1226);
    ctx.fillStyle = "#0F172A";
    ctx.font = "700 30px Arial, sans-serif";
    const prod = String(stats.topProd || "Kho Kèo Xtra 8 Ngách AffiNet VN");
    const clipped = prod.length > 44 ? prod.slice(0, 42) + "..." : prod;
    ctx.fillText(clipped, W / 2, 1290);

    // Subtle Trust Line inside Card
    ctx.fillStyle = "#475569";
    ctx.font = "600 24px Arial, sans-serif";
    ctx.fillText("✅ 100% Dữ liệu xử lý cục bộ • Bảo toàn Affiliate ID thành viên", W / 2, 1434);

    // 5. Bottom Watermark & CTA
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 36px Arial, sans-serif";
    ctx.fillText("Tính toán minh bạch tại AffiNetVN.com", W / 2, 1625);

    ctx.fillStyle = "#A7F3D0";
    ctx.font = "600 28px Arial, sans-serif";
    ctx.fillText("Miễn phí 100% • Mã giới thiệu Shopee AFF: KTEVDC7", W / 2, 1682);

    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.font = "600 22px Arial, sans-serif";
    ctx.fillText("AffiNet VN v5.0 • Security Hardened", W / 2, 1790);
  }

  window.AffiNetAchievement = {
    render: drawAchievementCard,
    downloadPng: function (canvas) {
      const a = document.createElement("a");
      a.download = "AffiNetVN_ThanhTich_" + new Date().toISOString().slice(0, 10) + ".png";
      a.href = canvas.toDataURL("image/png");
      a.click();
    },
    sharePng: function (canvas) {
      if (!navigator.share || !canvas.toBlob) {
        this.downloadPng(canvas);
        return Promise.resolve("downloaded");
      }
      return new Promise((resolve) => {
        canvas.toBlob((blob) => {
          if (!blob) { this.downloadPng(canvas); return resolve("downloaded"); }
          const file = new File([blob], "AffiNetVN_ThanhTich.png", { type: "image/png" });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            navigator.share({
              title: "Thành tích Affiliate trên AffiNet VN",
              text: "Tính toán hoa hồng sau thuế 10% minh bạch tại https://affinetvn.com/",
              files: [file]
            }).then(() => resolve("shared")).catch(() => { this.downloadPng(canvas); resolve("downloaded"); });
          } else {
            this.downloadPng(canvas);
            resolve("downloaded");
          }
        }, "image/png");
      });
    }
  };
})();
