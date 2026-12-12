// AffiNet VN v5.0 — Dedicated Tax & Net Commission Calculator Script (Externalized for Strict CSP)
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const fmt = (n) => Math.round(n || 0).toLocaleString("vi-VN") + " đ";

  function calcWeb() {
    const price = parseFloat($("wPrice")?.value) || 0;
    const base = parseFloat($("wBase")?.value) || 0;
    const xtra = parseFloat($("wXtra")?.value) || 0;
    const mcn = parseFloat($("wMcn")?.value) || 0;
    const cap = parseFloat($("wCap")?.value) || 0;
    const fee = parseFloat($("wFee")?.value) || 0;
    const taxRate = parseFloat($("wTax")?.value ?? "10") || 0;
    const totalPct = base + xtra;
    let gross = price * (totalPct / 100);
    if (cap > 0 && gross > cap) gross = cap;
    const mcnCut = gross * (mcn / 100);
    const afterMcn = Math.max(0, gross - mcnCut);
    const taxCut = afterMcn * (taxRate / 100);
    const net = Math.max(0, afterMcn - taxCut - fee);
    const effPct = price > 0 ? ((net / price) * 100).toFixed(2) : "0.00";
    if ($("rNet")) $("rNet").textContent = fmt(net);
    if ($("rEff")) $("rEff").textContent = "Tỷ lệ thực nhận: " + effPct + "% / giá bán";
    if ($("rGrossPct")) $("rGrossPct").textContent = totalPct.toFixed(1) + "%";
    if ($("rGross")) $("rGross").textContent = fmt(gross);
    if ($("rMcn")) $("rMcn").textContent = "-" + fmt(mcnCut);
    if ($("rTaxLbl")) $("rTaxLbl").textContent = "Trừ thuế GTGT/TNCN (" + taxRate + "%)";
    if ($("rTax")) $("rTax").textContent = "-" + fmt(taxCut);
    if ($("rFee")) $("rFee").textContent = "-" + fmt(fee);
    if ($("rNet2")) $("rNet2").textContent = fmt(net);
    if ($("r10")) $("r10").textContent = fmt(net * 10);
    if ($("r50")) $("r50").textContent = fmt(net * 50);
  }

  ["wPlat", "wPrice", "wBase", "wXtra", "wMcn", "wCap", "wFee", "wTax"].forEach((id) => {
    const el = $(id);
    if (el) {
      el.addEventListener("input", calcWeb);
      el.addEventListener("change", calcWeb);
    }
  });
  calcWeb();
})();
