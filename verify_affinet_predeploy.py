import json, os, re, subprocess, sys
sys.stdout.reconfigure(encoding="utf-8")

ROOT = r"C:\Users\PC\My Drive\AffiNet_VN_Extension"
WEB = os.path.join(ROOT, "web")

HTML = open(os.path.join(WEB, "index.html"), encoding="utf-8").read()
TAX  = open(os.path.join(WEB, "tinh-thue.html"), encoding="utf-8").read()
APP_JS = open(os.path.join(WEB, "js", "app.js"), encoding="utf-8").read()
ACH_JS = open(os.path.join(WEB, "js", "achievement-card.js"), encoding="utf-8").read()
TAX_JS = open(os.path.join(WEB, "js", "tinh-thue.js"), encoding="utf-8").read()
CAT  = json.load(open(os.path.join(WEB, "catalog.json"), encoding="utf-8"))
FB   = json.load(open(os.path.join(WEB, "fallback-deals.json"), encoding="utf-8"))

ALL_SRC = HTML + "\n" + TAX + "\n" + APP_JS + "\n" + ACH_JS + "\n" + TAX_JS
checks = []
def check(name, ok, detail=""):
    checks.append((name, ok, detail))

# 1. JS Syntax check on all 3 external JS modules
js_errs = []
for fn in ("app.js", "achievement-card.js", "tinh-thue.js"):
    r = subprocess.run(["node", "--check", os.path.join(WEB, "js", fn)], capture_output=True, text=True)
    if r.returncode != 0:
        js_errs.append(f"{fn}: {r.stderr.strip()[:80]}")
check("1. JS Syntax (app.js, achievement-card.js, tinh-thue.js)", len(js_errs) == 0, "OK" if not js_errs else "; ".join(js_errs))

# 2. Zero innerHTML anywhere (DOM-XSS Hardening)
ih_count = len(re.findall(r"\.innerHTML\b", ALL_SRC))
check("2. Zero .innerHTML across entire web codebase (DOM-XSS Hardening)", ih_count == 0, f"found={ih_count}")

# 3. Zero inline onclick= handlers & Zero inline <script> blocks
oc_count = len(re.findall(r"\bonclick\s*=", HTML + TAX, re.I))
inline_scripts = re.findall(r"<script(?![^>]*\bsrc=)[^>]*>", HTML + TAX, re.I)
check("3. Zero inline onclick= & Zero inline <script> blocks", oc_count == 0 and len(inline_scripts) == 0, f"onclick={oc_count}, inlineScript={len(inline_scripts)}")

# 4. Strict CSP meta tag present (script-src 'self' without unsafe-inline)
has_csp_idx = "script-src 'self';" in HTML and "Content-Security-Policy" in HTML
has_csp_tax = "script-src 'self';" in TAX and "Content-Security-Policy" in TAX
check("4. Strict CSP <meta> (script-src 'self') on index & tinh-thue", has_csp_idx and has_csp_tax, f"index={has_csp_idx}, tax={has_csp_tax}")

# 5. Strict Affiliate ID Regex validation present
has_re = "/^[A-Za-z0-9_-]{4,30}$/" in APP_JS
check("5. Strict Affiliate ID Regex (/^[A-Za-z0-9_-]{4,30}$/)", has_re, f"present={has_re}")

# 6. Fallback SWR file covers all 8/8 niches
expected_cats = {"golf", "pickleball", "football", "fashion", "tools", "cosmetics", "home", "auto"}
fb_cats = {i.get("cat") for i in FB}
check("6. fallback-deals.json covers all 8/8 niches (SWR instant render)", expected_cats.issubset(fb_cats) and len(FB) >= 16, f"items={len(FB)}, niches={len(fb_cats)}/8")

# 7. Zero VillaStone leaks
vl = len(re.findall(r"villastone", ALL_SRC, re.I))
check("7. Zero VillaStone brand/email leaks", vl == 0, f"found={vl}")

# 8. Zero harsh slang
bad = re.findall(r"cướp link|ăn chặn|hijack", ALL_SRC, re.I)
check("8. Zero harsh slang (cướp link / ăn chặn / hijack)", len(bad) == 0, f"found={len(bad)}")

# 9. Zero stale '6 Ngách'
stale6 = re.findall(r"6 Ngách|6 Curated|6 High-Value", ALL_SRC, re.I)
check("9. Zero stale '6 Ngách' labels", len(stale6) == 0, f"found={len(stale6)}")

# 10. Strict KOL vs Buyer link separation
has_sep = 'const buyHref = isBuyerMode ? safeBuyerUrl : (kolId ? buildKolLink(safeCleanUrl, "affinet_web") : safeCleanUrl);' in APP_JS
no_owner_in_js = "17343790632" not in APP_JS
check("10. Strict KOL vs Buyer link separation (0 owner ID in KOL mode)", has_sep and no_owner_in_js, f"sep={has_sep}, noOwnerInJs={no_owner_in_js}")

# 11. 100% real local photos on disk
missing_imgs = [i["id"] for i in CAT if not i.get("image", "").startswith("/img/prod/") or not os.path.exists(os.path.join(WEB, i["image"].lstrip("/").replace("/", os.sep)))]
check("11. 100% Real local product photos on disk", len(missing_imgs) == 0, f"total={len(CAT)}, missing={len(missing_imgs)}")

# 12. 100% Clean KOL URLs
dirty_clean = [i["id"] for i in CAT if "17343790632" in (i.get("cleanUrl") or "") or not (i.get("cleanUrl") or "").startswith("https://shopee.vn/product/")]
check("12. 100% Clean KOL URLs (0 owner ID in cleanUrl)", len(dirty_clean) == 0, f"dirty={len(dirty_clean)}")

# 13. All 8/8 niches populated in live catalog
present_cats = {i.get("cat") for i in CAT if i.get("status") == "live"}
check("13. All 8/8 niches populated in catalog.json", expected_cats.issubset(present_cats), f"present={len(present_cats)}/8")

# 14. 2026 Affiliate 10% Tax Engine
check("14. 2026 Affiliate 10% Tax Engine (0.90 / no -443đ)", "-443" not in ALL_SRC and "* 0.90" in APP_JS, "OK")

# 15. Brand-Safety Filter (0 NSFW items in catalog)
nsfw_pat = re.compile(r"cosplay|gợi cảm|quyến rũ|lọt khe|sexy|nội y|18\+|kích dục", re.I)
nsfw_hits = [i["id"] for i in CAT if nsfw_pat.search(i.get("name", "")) or nsfw_pat.search(i.get("note", ""))]
check("15. Brand-Safety Filter (0 sensitive/NSFW items)", len(nsfw_hits) == 0, f"hits={nsfw_hits}")

failed = 0
for name, ok, detail in checks:
    print(f"[{'PASS' if ok else 'FAIL'}] {name} — {detail}")
    if not ok:
        failed += 1
print(f"\nRESULT: {len(checks) - failed}/{len(checks)} PASSED")
sys.exit(1 if failed else 0)
