// AffiNet VN v1.0 — Local-First Affiliate Net Commission Calculator
// 100% Chrome Web Store Compliant: Uses ONLY the user's own Affiliate ID.

const $ = (id) => document.getElementById(id);
let currentPageUrl = "";
let settings = { affId: "", defaultMcn: 0, taxRate: 10 };
let savedDeals = [];

function fmtVnd(n) {
  return Math.round(n).toLocaleString("vi-VN") + " đ";
}

function showToast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2000);
}

// ── Tabs ──
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    $("tab-" + btn.dataset.tab).classList.add("active");
  });
});

// ── Net Commission Math (with 10% Tax NĐ 252/2026 & MCN Fee) ──
function computeNet() {
  const price = Math.max(0, parseFloat($("price").value) || 0);
  const basePct = Math.max(0, parseFloat($("baseComm").value) || 0);
  const xtraPct = Math.max(0, parseFloat($("xtraComm").value) || 0);
  const mcnPct = Math.max(0, parseFloat($("mcnFee").value) || 0);
  const cap = Math.max(0, parseFloat($("capPerOrder").value) || 0);
  const otherFee = Math.max(0, parseFloat($("withdrawFee").value) || 0);
  const applyTax = $("applyTax").checked;
  const taxPct = applyTax ? (parseFloat(settings.taxRate) || 10) : 0;

  const totalPct = basePct + xtraPct;
  let gross = price * (totalPct / 100);
  if (cap > 0 && gross > cap) gross = cap;

  const mcnCut = gross * (mcnPct / 100);
  const afterMcn = Math.max(0, gross - mcnCut);
  const taxCut = afterMcn * (taxPct / 100);
  const net = Math.max(0, afterMcn - taxCut - otherFee);
  const effRate = price > 0 ? (net / price) * 100 : 0;

  $("resNet").textContent = fmtVnd(net);
  $("resEffectiveRate").textContent = `Tỷ lệ thực nhận: ${effRate.toFixed(2)}% / giá bán`;

  $("bkTotalPct").textContent = `${totalPct.toFixed(1)}%`;
  $("bkGross").textContent = fmtVnd(gross);
  $("bkMcnPct").textContent = `${mcnPct.toFixed(1)}%`;
  $("bkMcn").textContent = `-${fmtVnd(mcnCut)}`;
  $("bkTaxPct").textContent = `${taxPct.toFixed(1)}%`;
  $("bkTax").textContent = `-${fmtVnd(taxCut)}`;
  $("bkOther").textContent = `-${fmtVnd(otherFee)}`;
  $("bkNet").textContent = fmtVnd(net);

  $("proj10").textContent = fmtVnd(net * 10);
  $("proj50").textContent = fmtVnd(net * 50);
  $("proj100").textContent = fmtVnd(net * 100);
  $("proj500").textContent = fmtVnd(net * 500);

  return { price, totalPct, gross, mcnCut, taxCut, otherFee, net, effRate };
}

["platform", "price", "baseComm", "xtraComm", "mcnFee", "capPerOrder", "withdrawFee", "applyTax"].forEach((id) => {
  $(id).addEventListener("input", computeNet);
  $(id).addEventListener("change", computeNet);
});

// Share the commission % with the floating widget on the product page
function persistCalcDefaults() {
  chrome.storage.local.set({
    calcDefaults: {
      basePct: parseFloat($("baseComm").value) || 0,
      xtraPct: parseFloat($("xtraComm").value) || 0,
      mcnPct: parseFloat($("mcnFee").value) || 0,
      applyTax: $("applyTax").checked
    }
  });
}
["baseComm", "xtraComm", "mcnFee", "applyTax"].forEach((id) => {
  $(id).addEventListener("input", persistCalcDefaults);
  $(id).addEventListener("change", persistCalcDefaults);
});

// ── Read Product from Active Shopee / TikTok Tab ──
$("btnReadPage").addEventListener("click", async () => {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab || !tab.id) {
      $("pageStatus").textContent = "Không tìm thấy tab đang mở.";
      return;
    }
    currentPageUrl = tab.url || "";
    chrome.tabs.sendMessage(tab.id, { type: "GET_PAGE_PRODUCT" }, (res) => {
      if (chrome.runtime.lastError || !res) {
        $("pageStatus").textContent = "Hãy mở trang sản phẩm shopee.vn hoặc tiktok.com rồi thử lại.";
        return;
      }
      if (res.platform === "shopee" || res.platform === "tiktok") {
        $("platform").value = res.platform;
      }
      if (res.title) $("productName").value = res.title;
      if (res.price > 0) $("price").value = res.price;
      currentPageUrl = res.url || currentPageUrl;
      computeNet();
      $("pageStatus").textContent = res.price > 0
        ? `✅ Đã đọc: ${res.title.slice(0, 48)}... (${fmtVnd(res.price)})`
        : "⚠️ Đã đọc tên & link nhưng chưa bắt được giá. Cách nhanh: bôi đen số giá trên trang (VD 422.036) rồi bấm lại nút này, hoặc nhập tay.";
      showToast("Đã đồng bộ từ trang đang mở!");
    });
  } catch (e) {
    $("pageStatus").textContent = "Lỗi đọc trang: " + e.message;
  }
});

// ── Copy Calculation Summary ──
$("btnCopySummary").addEventListener("click", () => {
  const r = computeNet();
  const name = $("productName").value.trim() || "Sản phẩm Affiliate";
  const plat = $("platform").value === "shopee" ? "Shopee VN" : "TikTok Shop VN";
  const text = [
    `[${plat}] ${name}`,
    `- Giá bán: ${fmtVnd(r.price)} | Tổng HH: ${r.totalPct.toFixed(1)}% (${fmtVnd(r.gross)})`,
    `- Trừ MCN: -${fmtVnd(r.mcnCut)} | Trừ thuế: -${fmtVnd(r.taxCut)}`,
    `=> THỰC NHẬN: ${fmtVnd(r.net)} / đơn (${r.effRate.toFixed(2)}%)`,
    currentPageUrl ? `- Link: ${currentPageUrl}` : ""
  ].filter(Boolean).join("\n");
  navigator.clipboard.writeText(text).then(() => showToast("Đã copy bảng tính!"));
});

// ── Watchlist (Saved Deals) ──
function renderDeals() {
  $("savedCount").textContent = savedDeals.length;
  const wrap = $("savedList");
  if (!savedDeals.length) {
    wrap.innerHTML = `<div class="hint-text">Chưa có sản phẩm nào. Bấm "⭐ Lưu vào Săn Kèo" ở tab Thực Nhận để lưu!</div>`;
    return;
  }
  wrap.innerHTML = savedDeals.map((d, idx) => `
    <div class="deal-item">
      <div class="deal-top">
        <div class="deal-name">${escapeHtml(d.name)}</div>
        <div class="deal-net">${fmtVnd(d.net)}</div>
      </div>
      <div class="deal-meta">${d.platform.toUpperCase()} • Giá ${fmtVnd(d.price)} • HH ${d.totalPct.toFixed(1)}% • Lưu lúc ${d.savedAt}</div>
      <div class="deal-actions">
        ${d.url ? `<button class="btn btn-outline" data-copy="${idx}">Copy Link</button>` : ""}
        <button class="btn btn-danger" data-del="${idx}">Xóa</button>
      </div>
    </div>
  `).join("");

  wrap.querySelectorAll("[data-copy]").forEach((b) => {
    b.addEventListener("click", () => {
      const item = savedDeals[Number(b.dataset.copy)];
      if (item && item.url) navigator.clipboard.writeText(item.url).then(() => showToast("Đã copy link!"));
    });
  });
  wrap.querySelectorAll("[data-del]").forEach((b) => {
    b.addEventListener("click", () => {
      savedDeals.splice(Number(b.dataset.del), 1);
      chrome.storage.local.set({ savedDeals }, renderDeals);
    });
  });
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

$("btnSaveDeal").addEventListener("click", () => {
  const r = computeNet();
  const item = {
    name: $("productName").value.trim() || `Kèo ${$("platform").value.toUpperCase()} (${fmtVnd(r.price)})`,
    platform: $("platform").value,
    price: r.price,
    totalPct: r.totalPct,
    net: r.net,
    url: currentPageUrl,
    savedAt: new Date().toLocaleString("vi-VN")
  };
  savedDeals.unshift(item);
  chrome.storage.local.set({ savedDeals }, () => {
    renderDeals();
    showToast("Đã lưu vào danh sách Săn Kèo!");
  });
});

$("btnClearDeals").addEventListener("click", () => {
  savedDeals = [];
  chrome.storage.local.set({ savedDeals }, () => {
    renderDeals();
    showToast("Đã xóa danh sách Săn Kèo");
  });
});

function downloadCsv(filename, rows) {
  const csv = "\uFEFF" + rows.map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
}

$("btnExportDealsCsv").addEventListener("click", () => {
  if (!savedDeals.length) return showToast("Chưa có dữ liệu để xuất!");
  const rows = [["San", "Ten_San_Pham", "Gia_Ban_VND", "Tong_HH_Pct", "Thuc_Nhan_VND", "Link", "Thoi_Gian"]];
  savedDeals.forEach((d) => rows.push([d.platform, d.name, d.price, d.totalPct, Math.round(d.net), d.url, d.savedAt]));
  downloadCsv(`AffiNet_SanKeo_${new Date().toISOString().slice(0, 10)}.csv`, rows);
  showToast("Đã xuất file CSV!");
});

// ── Bulk Link + 5 Sub-ID Builder (100% User's Own Aff ID) ──
document.querySelectorAll(".chip[data-sub1]").forEach((ch) => {
  ch.addEventListener("click", () => {
    $("sub1").value = ch.dataset.sub1;
  });
});

$("btnUseCurrentUrl").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab && tab.url) {
    const cur = $("bulkUrls").value.trim();
    $("bulkUrls").value = cur ? cur + "\n" + tab.url : tab.url;
    showToast("Đã thêm link tab hiện tại!");
  }
});

function buildTaggedLink(rawUrl) {
  try {
    const u = new URL(rawUrl.trim());
    const isShopee = u.hostname.toLowerCase().includes("shopee");
    const subs = [$("sub1").value.trim(), $("sub2").value.trim(), $("sub3").value.trim(), $("sub4").value.trim(), $("sub5").value.trim()];
    const subStr = subs.filter(Boolean).join("-");
    if (isShopee && settings.affId) {
      u.searchParams.set("utm_source", "an_" + settings.affId);
      u.searchParams.set("utm_medium", "affiliates");
    }
    if (subStr) {
      if (isShopee) u.searchParams.set("utm_content", subStr);
      subs.forEach((v, i) => {
        if (v) u.searchParams.set(`sub_id${i + 1}`, v);
      });
    }
    return u.toString();
  } catch {
    return rawUrl.trim();
  }
}

$("btnGenLinks").addEventListener("click", () => {
  const lines = $("bulkUrls").value.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return showToast("Hãy dán ít nhất 1 link sản phẩm!");
  const out = lines.map(buildTaggedLink);
  $("bulkOutput").value = out.join("\n");
  showToast(`Đã tạo ${out.length} link gắn Sub-ID!`);
});

$("btnCopyLinks").addEventListener("click", () => {
  const txt = $("bulkOutput").value.trim();
  if (!txt) return showToast("Chưa có link kết quả!");
  navigator.clipboard.writeText(txt).then(() => showToast("Đã copy toàn bộ link!"));
});

$("btnExportLinksCsv").addEventListener("click", () => {
  const lines = $("bulkOutput").value.split(/\r?\n/).filter(Boolean);
  if (!lines.length) return showToast("Chưa có link để xuất!");
  const rows = [["STT", "SubID_1", "SubID_2", "Link_Affiliate"]];
  lines.forEach((l, i) => rows.push([i + 1, $("sub1").value.trim(), $("sub2").value.trim(), l]));
  downloadCsv(`AffiNet_Links_${new Date().toISOString().slice(0, 10)}.csv`, rows);
  showToast("Đã xuất CSV danh sách link!");
});

// ── Settings Persistence ──
$("btnSaveSettings").addEventListener("click", () => {
  settings = {
    affId: $("cfgAffId").value.trim(),
    defaultMcn: parseFloat($("cfgDefaultMcn").value) || 0,
    taxRate: parseFloat($("cfgTaxRate").value) || 10
  };
  $("mcnFee").value = settings.defaultMcn;
  persistCalcDefaults();
  chrome.storage.local.set({ settings }, () => {
    computeNet();
    showToast("Đã lưu cài đặt cá nhân!");
  });
});

// ── Init ──
chrome.storage.local.get(["settings", "savedDeals", "calcDefaults"], (res) => {
  if (res.settings) {
    settings = { ...settings, ...res.settings };
    $("cfgAffId").value = settings.affId || "";
    $("cfgDefaultMcn").value = settings.defaultMcn ?? 0;
    $("cfgTaxRate").value = settings.taxRate ?? 1.5;
    $("mcnFee").value = settings.defaultMcn ?? 0;
  }
  if (res.calcDefaults) {
    $("baseComm").value = res.calcDefaults.basePct ?? 5;
    $("xtraComm").value = res.calcDefaults.xtraPct ?? 7;
    $("mcnFee").value = res.calcDefaults.mcnPct ?? 0;
    $("applyTax").checked = res.calcDefaults.applyTax !== false;
  }
  if (Array.isArray(res.savedDeals)) savedDeals = res.savedDeals;
  renderDeals();
  computeNet();
});

// ── Conversion Report CSV Analyzer (Shopee Affiliate & TikTok Shop) ──
let lastParsedOrders = [];

function parseCsvRows(text) {
  const clean = text.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [], cell = "", inQuotes = false;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i], nxt = clean[i + 1];
    if (inQuotes) {
      if (ch === '"' && nxt === '"') { cell += '"'; i++; }
      else if (ch === '"') inQuotes = false;
      else cell += ch;
    } else {
      if (ch === '"') inQuotes = true;
      else if (ch === ",") { row.push(cell.trim()); cell = ""; }
      else if (ch === "\n") { row.push(cell.trim()); if (row.some(Boolean)) rows.push(row); row = []; cell = ""; }
      else if (ch !== "\r") cell += ch;
    }
  }
  if (cell.length || row.length) { row.push(cell.trim()); if (row.some(Boolean)) rows.push(row); }
  return rows;
}

function parseMoneyCell(val) {
  if (!val) return 0;
  let s = String(val).replace(/[₫đĐ\sVND]/gi, "").trim();
  if (!s) return 0;
  // Handle Vietnamese thousands dots like 422.036 vs decimal 422036.50
  if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
  else s = s.replace(/,/g, "");
  const n = parseFloat(s);
  return isFinite(n) ? n : 0;
}

function findColIndex(headers, patterns) {
  const norm = headers.map((h) => h.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""));
  for (const pat of patterns) {
    const idx = norm.findIndex((h) => pat.test(h));
    if (idx !== -1) return idx;
  }
  return -1;
}

function renderReportAnalysis() {
  if (!lastParsedOrders.length) return;
  const mcnPct = Math.max(0, parseFloat($("repMcn").value) || 0);
  const taxPct = Math.max(0, parseFloat($("repTax").value) || 0);

  let validCount = 0, cancelledCount = 0, totalGmv = 0, totalGross = 0;
  const bySub = {}, byProd = {};

  lastParsedOrders.forEach((o) => {
    if (o.cancelled || o.comm <= 0) {
      cancelledCount++;
      return;
    }
    validCount++;
    totalGmv += o.gmv;
    totalGross += o.comm;
    const sk = o.subId || "(Không Sub-ID)";
    bySub[sk] = (bySub[sk] || 0) + o.comm;
    const pk = o.product || "Sản phẩm";
    byProd[pk] = (byProd[pk] || 0) + o.comm;
  });

  const mcnCut = totalGross * (mcnPct / 100);
  const afterMcn = Math.max(0, totalGross - mcnCut);
  const taxCut = afterMcn * (taxPct / 100);
  const netTotal = Math.max(0, afterMcn - taxCut);

  $("reportResults").style.display = "block";
  $("repNetTotal").textContent = fmtVnd(netTotal);
  $("repOrdersLine").textContent = `${validCount} đơn hợp lệ • ${cancelledCount} đơn huỷ / 0đ`;
  $("repGmv").textContent = fmtVnd(totalGmv);
  $("repGross").textContent = fmtVnd(totalGross);
  $("repMcnCut").textContent = `-${fmtVnd(mcnCut)}`;
  $("repTaxCut").textContent = `-${fmtVnd(taxCut)}`;
  $("repNetRow").textContent = fmtVnd(netTotal);

  const renderTop = (obj, elId) => {
    const top = Object.entries(obj).sort((a, b) => b[1] - a[1]).slice(0, 5);
    $(elId).innerHTML = top.length
      ? top.map(([k, v]) => {
          const netV = v * (1 - mcnPct / 100) * (1 - taxPct / 100);
          return `<div class="mini-item"><span title="${escapeHtml(k)}">${escapeHtml(k)}</span><strong>${fmtVnd(netV)}</strong></div>`;
        }).join("")
      : `<div class="hint-text">Chưa có dữ liệu hợp lệ.</div>`;
  };
  renderTop(bySub, "repSubList");
  renderTop(byProd, "repTopProd");
}

if ($("csvFileInput")) {
  $("csvFileInput").addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const rows = parseCsvRows(String(reader.result || ""));
      if (rows.length < 2) return showToast("File CSV trống hoặc không hợp lệ!");
      const hdr = rows[0];
      const iComm = findColIndex(hdr, [/tong hoa hong|total.*comm|est.*comm|hoa hong|commission/]);
      const iGmv = findColIndex(hdr, [/gia tri don|order.*amount|gmv|thanh tien|purchase/]);
      const iStatus = findColIndex(hdr, [/trang thai|status/]);
      const iSub = findColIndex(hdr, [/sub.?id|kenh|channel|utm_content/]);
      const iProd = findColIndex(hdr, [/ten san pham|item.*name|product.*name|san pham/]);

      if (iComm === -1) return showToast("Không tìm thấy cột Hoa hồng trong CSV!");

      lastParsedOrders = rows.slice(1).map((r) => {
        const st = iStatus !== -1 ? (r[iStatus] || "").toLowerCase() : "";
        const cancelled = /huy|cancel|invalid|khong hop le|refund|tra hang/.test(st);
        return {
          comm: parseMoneyCell(r[iComm]),
          gmv: iGmv !== -1 ? parseMoneyCell(r[iGmv]) : 0,
          subId: iSub !== -1 ? r[iSub] : "",
          product: iProd !== -1 ? r[iProd] : "",
          status: st,
          cancelled
        };
      });
      renderReportAnalysis();
      showToast(`Đã phân tích ${lastParsedOrders.length} dòng đơn hàng!`);
    };
    reader.readAsText(file, "utf-8");
  });
}

["repMcn", "repTax"].forEach((id) => {
  if ($(id)) {
    $(id).addEventListener("input", renderReportAnalysis);
    $(id).addEventListener("change", renderReportAnalysis);
  }
});

if ($("btnExportReportCsv")) {
  $("btnExportReportCsv").addEventListener("click", () => {
    if (!lastParsedOrders.length) return showToast("Chưa có báo cáo để xuất!");
    const mcnPct = Math.max(0, parseFloat($("repMcn").value) || 0);
    const taxPct = Math.max(0, parseFloat($("repTax").value) || 0);
    const rows = [["San_Pham", "Sub_ID", "Trang_Thai", "GMV_VND", "HH_Gop_VND", "Thuc_Nhan_VND"]];
    lastParsedOrders.forEach((o) => {
      const net = o.cancelled ? 0 : o.comm * (1 - mcnPct / 100) * (1 - taxPct / 100);
      rows.push([o.product, o.subId, o.cancelled ? "Huy/0d" : "Hop_le", Math.round(o.gmv), Math.round(o.comm), Math.round(net)]);
    });
    downloadCsv(`AffiNet_BaoCaoThucNhan_${new Date().toISOString().slice(0, 10)}.csv`, rows);
    showToast("Đã xuất file Báo Cáo Thực Nhận CSV!");
  });
}
