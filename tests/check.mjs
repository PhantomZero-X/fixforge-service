/* FixForge demo checks. Run: node tests/check.mjs  (from repo root) */
import { readFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
let passed = 0, failed = 0;
function check(name, ok, extra = "") {
  if (ok) { passed++; console.log("  ok   " + name); }
  else { failed++; console.log("  FAIL " + name + (extra ? " — " + extra : "")); }
}
const read = (p) => readFileSync(join(root, p), "utf8");

console.log("Files");
for (const f of ["index.html", "404.html", "robots.txt", "sitemap.xml", ".nojekyll",
  "icon.svg", "manifest.webmanifest", "README.md",
  "assets/css/styles.css", "assets/js/data.js", "assets/js/app.js"]) {
  check("exists " + f, existsSync(join(root, f)));
}

const html = read("index.html");
const css = read("assets/css/styles.css");
const app = read("assets/js/app.js");
const dataSrc = read("assets/js/data.js");
const D = require(join(root, "assets/js/data.js"));

console.log("Data counts & integrity");
check("devices >= 8", D.DEVICES.length >= 8, String(D.DEVICES.length));
check("services >= 30", D.SERVICES.length >= 30, String(D.SERVICES.length));
check("guides >= 32", D.GUIDES.length >= 32, String(D.GUIDES.length));
check("diagnoses >= 20", D.DIAGNOSES.length >= 20, String(D.DIAGNOSES.length));
const deviceIds = new Set(D.DEVICES.map((d) => d.id));
const serviceIds = new Set(D.SERVICES.map((s) => s.id));
check("unique service ids", serviceIds.size === D.SERVICES.length);
check("unique guide ids", new Set(D.GUIDES.map((g) => g.id)).size === D.GUIDES.length);
check("every device has >=2 services",
  D.DEVICES.every((d) => D.SERVICES.filter((s) => s.device === d.id).length >= 2));
check("every device has >=2 diagnoses",
  D.DEVICES.every((d) => D.DIAGNOSES.filter((x) => x.device === d.id).length >= 2));
check("every device has >=2 guides",
  D.DEVICES.every((d) => D.GUIDES.filter((g) => g.device === d.id).length >= 2),
  D.DEVICES.map((d) => d.id + "=" + D.GUIDES.filter((g) => g.device === d.id).length).join(","));
const guideIds = new Set(D.GUIDES.map((g) => g.id));
check("new guide topics present (keyboard/bsod/psu/bootloop/tablet/console)",
  ["g-laptop-keyboard", "g-laptop-layar", "g-pc-bsod", "g-pc-psu", "g-pc-cleaning",
   "g-android-bootloop", "g-android-audio-kamera", "g-android-panas",
   "g-iphone-port-speaker", "g-iphone-storage-update",
   "g-macbook-kipas", "g-macbook-reinstall",
   "g-tablet-layar", "g-tablet-baterai",
   "g-printer-wifi", "g-printer-head-roller",
   "g-konsol-overheat", "g-konsol-drift"].every((id) => guideIds.has(id)));
check("guide safety: PSU capacitor + PS5 liquid metal warnings",
  /kapasitor/i.test(dataSrc) && /liquid metal/i.test(dataSrc));
check("services valid device/category/price/duration",
  D.SERVICES.every((s) => deviceIds.has(s.device) && D.CATEGORIES.includes(s.category) &&
    s.priceMin > 0 && s.priceMax > s.priceMin && s.duration && s.name && s.desc));
check("diagnoses valid refs/prices/arrays",
  D.DIAGNOSES.every((x) => deviceIds.has(x.device) && serviceIds.has(x.serviceId) &&
    x.priceMax > x.priceMin && x.causes.length && x.safeChecks.length && x.redFlags.length && x.urgency));
check("guides complete fields",
  D.GUIDES.every((g) => deviceIds.has(g.device) && g.title && g.difficulty && g.time &&
    g.tools.length && g.parts.length && g.warnings.length && g.steps.length >= 4 &&
    g.tests.length && g.stop.length));
check("seeded demo ticket FF-DEMO-001", D.SEEDED_TICKET.code === "FF-DEMO-001");
check("config whatsapp empty (demo)", D.CONFIG.whatsappNumber === "");

console.log("HTML structure");
for (const id of ["deviceGrid", "serviceGrid", "serviceSearch", "serviceDevice", "serviceCategory",
  "checkerForm", "checkerDevice", "checkerSymptom", "checkerResult",
  "guideGrid", "guideSearch", "guideDialog", "bookingForm", "bkName", "bkContact",
  "bkDevice", "bkModel", "bkService", "bkConsent", "bookingConfirmation",
  "trackingForm", "trackCode", "trackingResult", "faqList", "processGrid", "navToggle", "mainNav"]) {
  check("id #" + id, html.includes('id="' + id + '"'));
}
for (const anchor of ["#perangkat", "#layanan", "#cek-kerusakan", "#panduan", "#booking", "#faq"]) {
  check("anchor " + anchor, html.includes('href="' + anchor + '"') && html.includes('id="' + anchor.slice(1) + '"'));
}
check("canonical URL", html.includes("https://phantomzero-x.github.io/fixforge-service/"));
check("demo labeling present", /DEMO/.test(html) && /demo/i.test(html));
check("lang id", html.includes('<html lang="id">'));
check("relative asset paths only", !/(src|href)="\//.test(html));
check("no external http assets in html/css/js",
  !/(src|href)="https?:\/\/(?!phantomzero-x\.github\.io)/.test(html) &&
  !/url\(\s*['"]?https?:/.test(css) && !/https?:\/\//.test(app.replace(/phantomzero-x\.github\.io/g, "")));
check("no fake wa.me / phone links",
  !/wa\.me|api\.whatsapp/.test(html + app + dataSrc) &&
  !/\b08\d{8,}\b/.test(html + app + dataSrc) &&
  !/tel:\+?\d/.test(html));
check("no fake ratings/testimonials markup",
  !/aggregateRating|testimoni pelanggan|\u2B50|\u2605{2,}/i.test(html + dataSrc));
check("localStorage booking + progress", app.includes("fixforge_tickets") && app.includes("fixforge_guide_progress"));
check("copy booking message action", app.includes("copyMessageBtn") && app.includes("Salin pesan booking"));
check("prefers-reduced-motion", css.includes("prefers-reduced-motion"));
check("focus-visible styles", css.includes(":focus-visible"));
check("mobile breakpoint", css.includes("@media (max-width:560px)"));
check("sitemap canonical", read("sitemap.xml").includes("https://phantomzero-x.github.io/fixforge-service/"));
check("robots sitemap line", read("robots.txt").includes("sitemap.xml"));
check("manifest valid json", (() => { try { JSON.parse(read("manifest.webmanifest")); return true; } catch { return false; } })());
check("safety content: swollen battery + water + rice myth",
  /mengembung/.test(dataSrc) && /beras bukan/i.test(dataSrc + html));
check("no bypass instructions", !/cara bypass|bypass frp|bypass icloud/i.test(dataSrc + html));

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
