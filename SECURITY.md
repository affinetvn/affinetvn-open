# 🛡️ Security & Transparency Policy — AffiNet VN

AffiNet VN is built on the **3-NO Pledge** so every KOL, KOC, and shopper can audit our client-side code directly:

1. **NO Link Tampering:** In KOL Mode, 100% of generated Shopee affiliate links use **your own Affiliate ID** (`localStorage` only). Zero owner ID is hardcoded in `web/js/app.js` or `extension/`.
2. **NO Data Collection / Zero Login:** Your Affiliate ID, CSV order reports, Saved Deals, and Link History stay **100% inside your browser** — never uploaded to any server.
3. **Hardened Frontend Architecture:**
   - `0` `.innerHTML` calls across the entire web & extension codebase (DOM-XSS hardened).
   - `0` inline `onclick=` handlers and `0` inline `<script>` blocks.
   - Strict Content Security Policy (`script-src 'self'`).
   - Strict Affiliate ID validation (`/^[A-Za-z0-9_-]{4,30}$/`).

## Automated Self-Audit
Anyone can verify our security guarantees locally by running:
```bash
python verify_affinet_predeploy.py
```

## Reporting a Vulnerability
If you discover a security issue, please email **support@affinetvn.com**. We respond within 24 hours.
