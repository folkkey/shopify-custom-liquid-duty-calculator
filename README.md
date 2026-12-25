# Shopify Custom Liquid & 1-Line CDN Widget — 2026–2027 Import Duty & Landed Cost Calculator

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/folkkey/shopify-custom-liquid-duty-calculator?color=0f766e&label=release)](https://github.com/folkkey/shopify-custom-liquid-duty-calculator/releases)
[![jsDelivr CDN](https://img.shields.io/badge/jsDelivr%20CDN-%3C8%20KB%20Shadow%20DOM-2563eb)](https://cdn.jsdelivr.net/gh/folkkey/shopify-custom-liquid-duty-calculator@v1.1.0/dist/dutymeter-widget.min.js)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0f766e.svg)](https://folkkey.github.io/shopify-custom-liquid-duty-calculator/)
[![Powered by DutyMeter](https://dutymeter.com/badges/dutymeter-powered.svg)](https://dutymeter.com/)

Drop-in, zero-bloat **Shopify Custom Liquid snippets**, an **Online Store 2.0 Theme Section**, and a **< 8 KB zero-dependency Shadow-DOM jsDelivr CDN widget** for **Dawn, Refresh, Sense, Craft, Impulse, Prestige, WooCommerce, and headless storefronts**.

Let international shoppers estimate **2026–2027 US Section 321 repeal + FY2027 CBP MPF (`$2.77` informal courier / `$7.61` postal / `$34.58–$670.86` Formal Entry Type 01 at `0.3464%`), EU `€3.00/HS` enacted flat duty + proposed `€2.00` Union Handling Fee (pending adoption) + EU-27 VAT, UK `£135` VAT/duty, Japan `60%` personal rule (incl. HS 61/4202/6403/6404 exclusions), Canada, and Australia landed costs** directly on your Product Page or Cart Drawer — **$0/month, zero third-party app bloat**.

👉 **Live Interactive Preview & Snippet Configurator:** https://folkkey.github.io/shopify-custom-liquid-duty-calculator/

---

## Option A: 1-Line jsDelivr CDN Shadow-DOM Widget (`< 8 KB`, Zero Iframe, Zero Cookies)

Works on **Shopify Custom Liquid, WooCommerce, Webflow, Next.js, or any static HTML page** with 100% Shadow DOM CSS isolation and zero external API calls at runtime:

```html
<!-- 1-line drop-in script (auto-mounts in place) -->
<script src="https://cdn.jsdelivr.net/gh/folkkey/shopify-custom-liquid-duty-calculator@v1.1.0/dist/dutymeter-widget.min.js" defer></script>
```

Or bind live Shopify Liquid product variables via a host element (or directly on the `<script>` tag):

```liquid
<div
  data-dutymeter-widget
  data-origin="{{ product.metafields.custom.origin_country.value | default: 'CN' }}"
  data-dest="{{ localization.country.iso_code | default: 'US' }}"
  data-category="{{ product.metafields.custom.duty_category.value | default: 'apparel_knit' }}"
  data-price="{{ product.selected_or_first_available_variant.price | default: product.price | divided_by: 100.0 | round: 2 }}"
  data-shipping="8"
  data-currency="{{ cart.currency.iso_code | default: 'USD' }}"
  data-theme="light"
></div>
<script src="https://cdn.jsdelivr.net/gh/folkkey/shopify-custom-liquid-duty-calculator@v1.1.0/dist/dutymeter-widget.min.js" defer></script>
```

**Supported `data-*` attributes:** `data-origin` (`CN`, `VN`, `US`, `MX`, `DE`…), `data-dest` (`US`, any EU-27 ISO-2 code like `DE`/`FR`/`NL`, `GB`, `JP`, `CA`, `AU`), `data-category`, `data-price`, `data-shipping`, `data-currency` (`USD`/`EUR`/`GBP`/`JPY`/`CAD`/`AUD`), `data-channel` (`courier` | `postal`), `data-hs-lines` (EU `€3/HS` count), `data-eu-warehouse` (`true` for proposed `€0.50` UHF), `data-jp-mode` (`personal` 60% rule | `commercial`), `data-us-surtax` (default `0.20` for CN/HK), `data-theme` (`light` | `dark`), `data-title`.

Programmatic JS API exposed at `window.DutyMeterWidget` (`calc(opts)`, `mount(el, opts)`, `mountAll()`, `version`). Verify locally with zero npm dependencies:

```bash
node scripts/build-widget.mjs && node tests/smoke.mjs
```

---

## Why Custom Liquid / Self-Contained CDN Widget Instead of a Paid Shopify Duty App?

| Feature | This Repo (Liquid + `< 8 KB` CDN Widget) | Typical Duty Apps / Managed Markets |
| --- | --- | --- |
| Monthly Cost | **$0/mo forever** (MIT) | $29–$199/mo or 6.5% GMV fee |
| Theme Overhead | **0 KB** (lazy iframe) or **< 8 KB** Shadow-DOM JS (zero deps, zero API calls) | Heavy app scripts + runtime API latency |
| Dynamic Product Data | Auto-fills `{{ product.price }}`, `{{ cart.currency.iso_code }}`, `{{ localization.country.iso_code }}` | Requires API / storefront token |
| 2026–2027 Tariff Rules | US Sec 321 + FY2027 MPF (`$2.77/$7.61/$34.58–$670.86`), EU `€3/HS` enacted + `€2` proposed UHF, UK `£135`, JP `60%` rule | Varies by plan tier |

---

## Included Files

| File | Where to Use | What It Does |
| --- | --- | --- |
| [`dist/dutymeter-widget.min.js`](dist/dutymeter-widget.min.js) | **1-line jsDelivr CDN `<script>`** (`< 8 KB`) | Self-contained Shadow-DOM browser widget computing 2026–2027 US FY2027 MPF, EU `€3/HS` enacted + `€2` proposed UHF + EU-27 VAT, UK `£135`, JP `60%` rule, CA & AU 100% locally in the shopper's browser. |
| [`src/dutymeter-widget.js`](src/dutymeter-widget.js) & [`tests/smoke.mjs`](tests/smoke.mjs) | Build & verification (`node tests/smoke.mjs`) | Readable widget source, zero-dependency minifier (`scripts/build-widget.mjs`), and deterministic smoke test suite verifying syntax, `<= 8 KB` budget, Shadow DOM output & tariff formulas. |
| [`snippets/dawn-duty-estimator.liquid`](snippets/dawn-duty-estimator.liquid) | Product page (`Custom Liquid` block or `{% render %}`) | Auto-fills `product.price`, `cart.currency.iso_code`, `localization.country.iso_code`, optional product metafields (`custom.origin_country`, `custom.duty_category`), and keyword-infers HS category from `product.type`/`tags`. Supports collapsible Dawn accordion mode. |
| [`snippets/cart-drawer-duty-notice.liquid`](snippets/cart-drawer-duty-notice.liquid) | Cart Drawer / Cart Page (`snippets/cart-drawer.liquid` or `sections/main-cart-footer.liquid`) | Shows market-specific 2026–2027 US/EU/UK/JP customs guidance based on `localization.country.iso_code` plus an expandable cart landed-cost estimator pre-filled with `cart.total_price`. |
| [`sections/duty-estimator-block.liquid`](sections/duty-estimator-block.liquid) | OS 2.0 Theme Editor Section (`sections/`) | Full Theme Editor UI with dropdown pickers for Origin, Destination, HS Category, Incoterm (`DDP`/`IOSS`/`DAP`), Light/Dark theme, and Collapsible accordion toggle. |
| [`docs/index.html`](docs/index.html) | GitHub Pages interactive demo | Live preview and copy-paste Custom Liquid generator. |

---

## Quick Start (3 Steps — No Code Editor Required)

1. Open **Shopify Admin → Online Store → Themes → Customize**.
2. Switch to **Products → Default product**, click **Add block → Custom Liquid** inside the *Product information* section.
3. Paste [`snippets/dawn-duty-estimator.liquid`](snippets/dawn-duty-estimator.liquid) and click **Save**.

### Or Render as a Theme Snippet

Upload `snippets/dawn-duty-estimator.liquid` and `snippets/cart-drawer-duty-notice.liquid` into your theme's `snippets/` folder, then render anywhere:

```liquid
{%- comment -%} Product template {%- endcomment -%}
{% render 'dawn-duty-estimator', origin: 'CN', dest: 'US', incoterm: 'DDP', collapsible: true %}

{%- comment -%} Cart drawer / cart footer {%- endcomment -%}
{% render 'cart-drawer-duty-notice', origin: 'CN', incoterm: 'DDP' %}
```

---

## Optional Product Metafields (Per-SKU Origin & HS Category)

If your store sources SKUs from multiple countries (e.g., China, Vietnam, Italy, USA), define two optional Product Metafields in **Settings → Custom data → Products**:

- `custom.origin_country` — Single-line text (ISO-2 code, e.g., `CN`, `VN`, `IT`, `US`)
- `custom.duty_category` — Single-line text (`apparel_knit`, `apparel_woven`, `leather_bags`, `leather_footwear`, `sneakers_textile`, `cosmetics_skincare`, `consumer_electronics`, `watches_jewelry`, `toys_games`, `sporting_goods`, `home_kitchen`)

Both snippets automatically read these metafields and fall back cleanly to store defaults when blank.

---

## Related Cross-Border Shopify Tools & CI/CD Action

- **Free Embeddable Duty Widget Hub (HTML / WordPress / Shopify):** https://dutymeter.com/free-duty-widget/
- **2026–2027 Cross-Border Tariff Shock Index (Top 50 E-Commerce HS6 Categories):** https://dutymeter.com/shock-index-2026/
- **Shopify DDP & Markets Landed Cost Calculator:** https://dutymeter.com/shopify-ddp-calculator/
- **Shopify Managed Markets Alternatives (2026 Fee Breakdown):** https://dutymeter.com/alternatives/shopify-managed-markets-alternative/
- **Bulk Catalog CSV Tariff & Profit Scanner (`FOUNDER9` — $9.00 Lifetime Founder First-15 Pass, 100% browser RAM, zero COGS upload):** https://dutymeter.com/bulk-csv/ · [Pricing & `FOUNDER9` Pass](https://dutymeter.com/pricing/)
- **GitHub Action — CI/CD Catalog Tariff & Margin Gate (`dutymeter-tariff-audit-action`):** https://github.com/folkkey/dutymeter-tariff-audit-action
- **Remote Streamable-HTTP MCP Server (`https://api.novaerp.vn/mcp/dutymeter`):** https://folkkey.github.io/dutymeter-mcp/ · [Glama MCP Connector](https://glama.ai/mcp/connectors/io.github.folkkey/dutymeter-mcp)
- **Watches & Fine Jewelry Import Duty Calculator (HS 7113 / 9101 / 9102 Luxury Rules):** https://dutymeter.com/watches-jewelry-import-duty-calculator/
- **Localized Commercial Invoice & Japan Luxury Calculators:**
  - 🇩🇪 **Handelsrechnung Generator (Zoll & IOSS 2026):** https://dutymeter.com/de/handelsrechnung-generator/
  - 🇯🇵 **インボイス作成ツール (Commercial Invoice Generator JP):** https://dutymeter.com/ja/commercial-invoice-generator/
  - 🇯🇵 **スニーカー・革靴 個人輸入 関税計算機 (HS 6403/6404 Quota & 60% Rule):** https://dutymeter.com/ja/sneakers-leather-shoes-import-duty-calculator/
  - 🇯🇵 **ブランドバッグ・高級時計 関税・消費税計算機:** https://dutymeter.com/ja/brand-bag-watch-import-duty-calculator/
- **HS Code Product & Chapter Finder (340+ SKUs, 5 Languages):** https://dutymeter.com/hs-code-chapter-finder/
- **Tariff Repricing & Margin Recovery Calculator (DDP Retail & CPA Math):** https://dutymeter.com/tariff-repricing-margin-calculator/
- **Global 32-Market De Minimis Thresholds Matrix (2026 Rules):** https://dutymeter.com/de-minimis-thresholds-2026/

> **Disclaimer:** Calculations shown inside the embedded widget are non-binding 2026–2027 estimates for merchant planning and shopper guidance only; final customs assessments are determined by destination customs authorities.

## License

MIT — see [LICENSE](LICENSE). Free for unlimited commercial Shopify stores when keeping the standard attribution link intact.
