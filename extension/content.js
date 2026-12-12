// AffiNet VN v2.0 — Resilient Shopee VN & TikTok Shop Product Detector + Live Synced Floating Widget
// 100% Read-Only & Chrome Web Store Compliant: Never modifies cookies, never injects dev affiliate links.

function detectPlatform() {
  const host = location.hostname.toLowerCase();
  if (host.includes("shopee.vn")) return "shopee";
  if (host.includes("tiktok.com")) return "tiktok";
  return "other";
}

function isProductPage() {
  const path = location.pathname;
  const plat = detectPlatform();
  if (plat === "shopee") {
    return /-i\.\d+\.\d+/.test(path) || /\/product\/\d+\/\d+/.test(path);
  }
  if (plat === "tiktok") {
    return /\/product\/\d+/.test(path) || /\/view\/product\//.test(path) || /\/pdp\//.test(path);
  }
  return false;
}

function inRange(p) {
  return p >= 1000 && p <= 500000000;
}

const NON_PRICE_CTX_RE = /đã\s*bán|đánh\s*giá|lượt|theo\s*dõi|tặng|giảm\s*\d|voucher|mã\s*giảm|miễn\s*phí|vận\s*chuyển|\bxu\b|bảo\s*hiểm/i;
const STRICT_CURRENCY_RE = /[₫]\s*\d|\d[\d.,]*\s*[₫đ](?![a-zA-ZÀ-ỹ])|\bVND\b/i;

function parseVndNumber(text, allowK) {
  if (!text || NON_PRICE_CTX_RE.test(text)) return 0;
  // Support 286.312₫, ₫422.036, 422,036
  const m = text.match(/(\d{1,3}(?:[.,]\d{3})+)/);
  if (m) {
    const n = parseInt(m[1].replace(/[.,]/g, ""), 10);
    if (inRange(n)) return n;
  }
  if (allowK) {
    const mk = text.match(/(\d+(?:[.,]\d+)?)\s*[kK](?!\+)\b/);
    if (mk) {
      const n = Math.round(parseFloat(mk[1].replace(",", ".")) * 1000);
      if (inRange(n)) return n;
    }
  }
  return 0;
}

function priceFromSelection() {
  const sel = (window.getSelection && window.getSelection().toString()) || "";
  return sel ? parseVndNumber(sel, true) : 0;
}

function priceFromJsonLd() {
  const scripts = document.querySelectorAll('script[type="application/ld+json"]');
  for (const s of scripts) {
    try {
      const data = JSON.parse(s.textContent);
      const list = Array.isArray(data) ? data : [data].concat((data && data["@graph"]) || []);
      for (const d of list) {
        if (!d || !d.offers) continue;
        const o = Array.isArray(d.offers) ? d.offers[0] : d.offers;
        const p = parseFloat(o && (o.price != null ? o.price : o.lowPrice));
        if (inRange(p)) return Math.round(p);
      }
    } catch { /* ignore */ }
  }
  return 0;
}

function priceFromMeta() {
  const m = document.querySelector('meta[property="product:price:amount"], meta[property="og:price:amount"], meta[itemprop="price"]');
  const p = m ? parseFloat(m.getAttribute("content")) : 0;
  return inRange(p) ? Math.round(p) : 0;
}

function findVisibleMainPrice() {
  const candidates = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const txt = (node.nodeValue || "").trim();
    if (!txt || txt.length > 35) continue;
    const val = parseVndNumber(txt, false);
    if (val < 1000) continue;
    const el = node.parentElement;
    if (!el || el.closest("header, nav, input, script, style, #affinet-vn-widget")) continue;
    const ctx = ((el.parentElement || el).textContent || "").trim();
    if (ctx.length > 45 || NON_PRICE_CTX_RE.test(ctx) || !STRICT_CURRENCY_RE.test(ctx)) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0 || rect.top > 950 || rect.top < 60) continue;
    const cs = getComputedStyle(el);
    const fs = parseFloat(cs.fontSize) || 12;
    const isStrike = cs.textDecorationLine.includes("line-through");
    candidates.push({ val, fs, isStrike, top: rect.top });
  }
  const clean = candidates.filter((c) => !c.isStrike);
  const pool = clean.length ? clean : candidates;
  pool.sort((a, b) => b.fs - a.fs || a.top - b.top);
  return pool.length ? pool[0].val : 0;
}

function findPrice() {
  return priceFromSelection() || findVisibleMainPrice() || priceFromJsonLd() || priceFromMeta() || 0;
}

function extractProductInfo() {
  const platform = detectPlatform();
  let title = (document.title || "")
    .replace(/\s*\|\s*Shopee Việt Nam/i, "")
    .replace(/\s*\|\s*TikTok Shop/i, "")
    .replace(/^Mua\s+/i, "")
    .trim();

  if (platform === "shopee") {
    const h1 = document.querySelector("h1");
    if (h1 && h1.textContent.trim().length > 4) title = h1.textContent.trim();
  } else if (platform === "tiktok") {
    const h1 = document.querySelector("h1, [data-e2e='product-title'], [class*='title']");
    if (h1 && h1.textContent.trim().length > 3) title = h1.textContent.trim();
  }

  return {
    platform,
    title: title.slice(0, 160),
    price: findPrice(),
    url: location.href
  };
}

function fmtVnd(n) {
  return Math.round(n).toLocaleString("vi-VN") + " đ";
}

let dismissedHref = "";
let retries = 0;

function renderInlineWidget() {
  if (dismissedHref === location.href) return;
  if (!isProductPage()) {
    const old = document.getElementById("affinet-vn-widget");
    if (old) old.remove();
    return;
  }

  const info = extractProductInfo();

  chrome.storage.local.get(["settings", "calcDefaults"], (res) => {
    const cfg = res.settings || { affId: "", defaultMcn: 0, taxRate: 10 };
    const cd = res.calcDefaults || null;
    const hasPrice = info.price > 0;
    const estPct = cd ? (Number(cd.basePct) || 0) + (Number(cd.xtraPct) || 0) : 12;
    const mcnPct = cd ? (Number(cd.mcnPct) || 0) : (cfg.defaultMcn || 0);
    const taxPct = cd && cd.applyTax === false ? 0 : (cfg.taxRate ?? 1.5);
    const gross = info.price * (estPct / 100);
    const afterMcn = gross * (1 - mcnPct / 100);
    const net = afterMcn * (1 - taxPct / 100);

    let box = document.getElementById("affinet-vn-widget");
    if (!box) {
      box = document.createElement("div");
      box.id = "affinet-vn-widget";
      box.style.cssText = [
        "position:fixed",
        "left:18px",
        "bottom:18px",
        "z-index:2147483640",
        "background:#0f172a",
        "color:#f8fafc",
        "border:1px solid #10b981",
        "border-radius:12px",
        "padding:10px 13px",
        "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif",
        "font-size:12px",
        "box-shadow:0 12px 32px rgba(0,0,0,0.38)",
        "min-width:255px",
        "max-width:300px"
      ].join(";");
      document.body.appendChild(box);
    }

    const platBadge = info.platform === "tiktok" ? "TikTok Shop" : "Shopee VN";
    box.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
        <span style="font-weight:800;color:#34d399;letter-spacing:0.2px;">% AffiNet VN • ${platBadge}</span>
        <button id="affinet-close" style="background:none;border:none;color:#94a3b8;cursor:pointer;font-size:15px;line-height:1;">×</button>
      </div>
      <div style="font-size:11px;color:#cbd5e1;margin-bottom:4px;">${hasPrice ? `Giá SP: <strong style="color:#fff;">${fmtVnd(info.price)}</strong>` : `<span style="color:#fbbf24;">Chưa bắt được giá — bôi đen số giá trên trang rồi bấm Tính Chi Tiết</span>`}</div>
      <div style="font-size:12px;color:#a7f3d0;margin-bottom:8px;">
        ${cd ? "Theo mức HH của bạn" : "Ước tính"} (${estPct}% sau thuế ${taxPct}%):
        <strong style="color:#34d399;font-size:15px;display:block;margin-top:2px;">${hasPrice ? fmtVnd(net) + " / đơn" : "—"}</strong>
      </div>
      <div style="display:flex;gap:6px;">
        <button id="affinet-open-panel" style="flex:1;background:#10b981;color:#042f2e;border:none;border-radius:7px;padding:6px 8px;font-weight:700;font-size:11.5px;cursor:pointer;">⚡ Tính Chi Tiết</button>
        <button id="affinet-copy-link" style="flex:1;background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:7px;padding:6px 8px;font-weight:700;font-size:11.5px;cursor:pointer;">🔗 Copy Link</button>
      </div>
    `;

    box.dataset.price = String(info.price || 0);
    box.querySelector("#affinet-close").onclick = () => { dismissedHref = location.href; box.remove(); };
    box.querySelector("#affinet-open-panel").onclick = () => {
      chrome.runtime.sendMessage({ type: "OPEN_SIDEPANEL" });
    };
    box.querySelector("#affinet-copy-link").onclick = () => {
      const u = new URL(location.href);
      const cleanUrl = `${u.origin}${u.pathname}`;
      let finalUrl = cleanUrl;
      if (info.platform === "shopee" && cfg.affId) {
        finalUrl = `${cleanUrl}?utm_source=an_${cfg.affId}&utm_medium=affiliates`;
      }
      navigator.clipboard.writeText(finalUrl).then(() => {
        const b = box.querySelector("#affinet-copy-link");
        b.textContent = "✅ Đã Copy!";
        setTimeout(() => (b.textContent = "🔗 Copy Link"), 1500);
      });
    };
  });
}

let lastHref = location.href;
setInterval(() => {
  if (location.href !== lastHref) {
    lastHref = location.href;
    retries = 0;
    setTimeout(renderInlineWidget, 1400);
  } else if (isProductPage()) {
    const w = document.getElementById("affinet-vn-widget");
    if (!w && dismissedHref !== location.href) {
      renderInlineWidget();
    } else if (w && w.dataset.price === "0" && retries < 15) {
      retries++;
      renderInlineWidget();
    }
  }
}, 1800);

setTimeout(renderInlineWidget, 1500);

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg && msg.type === "GET_PAGE_PRODUCT") {
    sendResponse(extractProductInfo());
  }
  return false;
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && (changes.calcDefaults || changes.settings)) {
    retries = 0;
    renderInlineWidget();
  }
});
