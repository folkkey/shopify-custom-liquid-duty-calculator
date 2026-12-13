# Shopify Custom Liquid — 2026–2027 Import Duty & Landed Cost Calculator

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0f766e.svg)](https://folkkey.github.io/shopify-custom-liquid-duty-calculator/)
[![Powered by DutyMeter](https://dutymeter.com/badges/dutymeter-powered.svg)](https://dutymeter.com/)

Drop-in, zero-bloat **Shopify Custom Liquid snippets** and an **Online Store 2.0 Theme Section** for **Dawn, Refresh, Sense, Craft, Impulse, and Prestige** themes.

Let international shoppers estimate **2026–2027 US Section 321 repeal tariffs, EU €3 flat duty + €2 Union Handling Fee (IOSS), UK £135 VAT/duty, Japan 60% rule, Canada, and Australia landed costs** directly on your Product Page or Cart Drawer — **$0/month, zero third-party app scripts, zero theme JS overhead**.

👉 **Live Interactive Preview & Snippet Configurator:** https://folkkey.github.io/shopify-custom-liquid-duty-calculator/

---

## Why Custom Liquid Instead of a Paid Shopify Duty App?

| Feature | This Custom Liquid Repo | Typical Duty Apps / Managed Markets |
| --- | --- | --- |
| Monthly Cost | **$0/mo forever** (MIT) | $29–$199/mo or 6.5% GMV fee |
| Theme JS Bloat | **0 KB** (native `<iframe loading="lazy">`) | External script tags + runtime overhead |
| Dynamic Product Data | Auto-fills `{{ product.price }}`, `{{ cart.currency.iso_code }}`, `{{ localization.country.iso_code }}` | Requires API / storefront token |
| 2026–2027 Tariff Rules | US Sec 321 + MPF, EU €3 + €2 UHF IOSS, UK £135, JP 60% rule (auto-updated) | Varies by plan tier |

---

## Included Files

| File | Where to Use | What It Does |
| --- | --- | --- |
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
