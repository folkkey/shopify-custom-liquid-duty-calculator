#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const bundlePath = path.join(repoRoot, "dist", "dutymeter-widget.min.js");

// 1. Verify bundle exists, is <= 8 KB, and passes Node syntax check
assert.ok(fs.existsSync(bundlePath), "dist/dutymeter-widget.min.js must exist");
const code = fs.readFileSync(bundlePath, "utf8");
const bytes = Buffer.byteLength(code, "utf8");
assert.ok(bytes <= 8192, `Bundle size ${bytes} exceeds 8192 bytes (8 KB)`);
execFileSync(process.execPath, ["--check", bundlePath]);

// 2. Load widget in isolated VM with minimal Shadow DOM stub
const sandbox = {
  window: {},
  globalThis: {},
  console,
  Math,
  Number,
  String,
  Object,
  Array,
  parseInt,
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.runInNewContext(code, sandbox, { filename: "dutymeter-widget.min.js" });

const widget = sandbox.DutyMeterWidget;
assert.ok(widget, "DutyMeterWidget global must be exposed");
assert.equal(widget.version, "1.1.0");
assert.equal(widget.attributionUrl, "https://dutymeter.com/?utm_source=shopify_widget");

// 3. Verify FY2027 US CBP MPF rates ($2.77 courier / $7.61 postal / $34.58-$670.86 formal at 0.3464%)
const usCourier = widget.calc({ origin: "CN", dest: "US", category: "apparel_knit", price: 68, shipping: 8, currency: "USD", channel: "courier" });
assert.equal(usCourier.fee, 2.77, "US informal courier MPF must be $2.77 (FY2027)");
assert.equal(usCourier.duty, 24.82, "US CN knitwear duty (16.5% + 20% = 36.5% of $68)");

const usPostal = widget.calc({ origin: "CN", dest: "US", category: "apparel_knit", price: 68, shipping: 8, currency: "USD", channel: "postal" });
assert.equal(usPostal.fee, 7.61, "US postal CBP mail fee must be $7.61 (FY2027)");

const usFormalMin = widget.calc({ origin: "DE", dest: "US", category: "watches_jewelry", price: 3000, shipping: 35, currency: "USD" });
assert.equal(usFormalMin.fee, 34.58, "US formal Entry Type 01 min MPF must be $34.58 (FY2027)");

const usFormalMid = widget.calc({ origin: "DE", dest: "US", category: "watches_jewelry", price: 50000, shipping: 200, currency: "USD" });
assert.equal(usFormalMid.fee, 173.20, "US formal Entry Type 01 0.3464% MPF at $50,000");

const usFormalMax = widget.calc({ origin: "DE", dest: "US", category: "watches_jewelry", price: 250000, shipping: 1000, currency: "USD" });
assert.equal(usFormalMax.fee, 670.86, "US formal Entry Type 01 max cap must be $670.86 (FY2027)");

// 4. Verify EU <= €150 enacted €3/HS flat duty + proposed €2.00 / €0.50 UHF + DE 19% VAT
const euDirect = widget.calc({ origin: "CN", dest: "DE", category: "leather_bags", price: 50, shipping: 10, currency: "EUR", hsLines: 2, euWarehouse: false });
assert.equal(euDirect.duty, 6.00, "EU 2-HS enacted flat duty must be €6.00");
assert.equal(euDirect.fee, 2.00, "EU direct parcel proposed UHF must be €2.00");
assert.equal(euDirect.tax, 12.92, "DE 19% VAT on (60 + 6 + 2) = €12.92");
assert.match(euDirect.note, /enacted.*proposed/i);

const euWarehouse = widget.calc({ origin: "CN", dest: "DE", category: "leather_bags", price: 50, shipping: 10, currency: "EUR", hsLines: 2, euWarehouse: true });
assert.equal(euWarehouse.fee, 0.50, "EU warehouse proposed UHF must be €0.50");

// 5. Verify UK £135 cliff
const ukUnder = widget.calc({ origin: "CN", dest: "GB", category: "apparel_knit", price: 100, shipping: 10, currency: "GBP" });
assert.equal(ukUnder.duty, 0, "UK <= £135 must be £0 duty");
assert.equal(ukUnder.tax, 22, "UK <= £135 20% VAT on £110 CIF = £22");

const ukOver = widget.calc({ origin: "CN", dest: "GB", category: "apparel_knit", price: 200, shipping: 10, currency: "GBP" });
assert.equal(ukOver.duty, 25.20, "UK > £135 12% UKGT on £210 CIF = £25.20");
assert.equal(ukOver.tax, 47.04, "UK > £135 20% VAT on £235.20 = £47.04");

// 6. Verify Japan 60% personal rule & HS 61 exclusion
const jpExempt = widget.calc({ origin: "US", dest: "JP", category: "cosmetics_skincare", price: 15000, shipping: 2000, currency: "JPY", jpMode: "personal" });
assert.equal(jpExempt.duty, 0, "JP 15,000 JPY skincare * 60% = 9,000 JPY <= 10,000 JPY exempt");
assert.equal(jpExempt.tax, 0, "JP 15,000 JPY skincare JCT exempt");

const jpExcluded = widget.calc({ origin: "CN", dest: "JP", category: "apparel_knit", price: 15000, shipping: 2000, currency: "JPY", jpMode: "personal" });
assert.ok(jpExcluded.duty > 0 && jpExcluded.tax > 0, "JP HS 61 knitwear excluded from 10,000 JPY waiver");

// 7. Verify Shadow DOM mount & Powered by DutyMeter attribution link
let capturedHtml = "";
const outNode = { innerHTML: "" };
const fakeShadow = {
  set innerHTML(val) { capturedHtml = val; },
  get innerHTML() { return capturedHtml; },
  querySelector(sel) { return sel === "[data-out]" ? outNode : null; },
  querySelectorAll() { return []; },
};
const fakeHost = {
  dataset: { origin: "CN", dest: "US", price: "68", shipping: "8", currency: "USD", category: "apparel_knit" },
  getAttribute() { return null; },
  attachShadow(opts) {
    assert.equal(opts.mode, "open");
    return fakeShadow;
  },
};

widget.mount(fakeHost);
assert.ok(capturedHtml.includes("https://dutymeter.com/?utm_source=shopify_widget"), "Shadow DOM must include attribution URL");
assert.ok(capturedHtml.includes("Powered by DutyMeter"), "Shadow DOM must include Powered by DutyMeter link");
assert.ok(outNode.innerHTML.includes("$2.77"), "Shadow DOM output must display FY2027 $2.77 MPF");

// 8. Verify 1-line <script data-price=...> auto-mount via mountAll
let autoMounted = null;
const fakeScript = {
  attributes: [
    { name: "data-origin", value: "CN" },
    { name: "data-dest", value: "DE" },
    { name: "data-price", value: "50" },
    { name: "data-currency", value: "EUR" },
  ],
  getAttribute(n) { const a = this.attributes.find((x) => x.name === n); return a ? a.value : null; },
  hasAttribute(n) { return this.attributes.some((x) => x.name === n); },
  parentNode: { insertBefore(node) { autoMounted = node; } },
};
const fakeDoc = {
  currentScript: fakeScript,
  querySelectorAll() { return []; },
  createElement() {
    const attrs = {};
    const out = { innerHTML: "" };
    return {
      dataset: {},
      setAttribute(k, v) { attrs[k] = v; },
      getAttribute(k) { return attrs["data-" + k] ?? attrs[k] ?? null; },
      attachShadow() {
        return {
          innerHTML: "",
          querySelector(sel) { return sel === "[data-out]" ? out : null; },
          querySelectorAll() { return []; },
          _out: out,
        };
      },
    };
  },
};
const mountedCount = widget.mountAll(fakeDoc);
assert.equal(mountedCount, 1, "1-line <script data-price=...> must auto-mount 1 widget");
assert.ok(autoMounted && autoMounted.__dm, "Auto-mounted host must be inserted before script");

console.log(`PASS: dist/dutymeter-widget.min.js (${bytes} bytes / ${(bytes / 1024).toFixed(2)} KB) — all 8 smoke test suites verified.`);
