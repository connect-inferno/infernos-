// Renders public/og-image.jpg (1200×630), the card shown when the site link is shared.
// Run: node scripts/seo/og-image.mjs
import puppeteer from "puppeteer-core";
import { readFileSync } from "node:fs";
import { findBrowser } from "../showcase/shared.mjs";

const svg = readFileSync(new URL("../../src/components/ui.tsx", import.meta.url), "utf8")
  .match(/<svg[\s\S]*?<\/svg>/)[0]
  .replace(/className=\{className\} width=\{size\} height=\{size\}/, 'width="230" height="230"')
  .replace(/stopColor/g, "stop-color").replace(/stopOpacity/g, "stop-opacity")
  .replace(/gradientUnits/g, "gradientUnits");
const cover = "data:image/webp;base64," + readFileSync(new URL("../../public/covers/suyog.webp", import.meta.url)).toString("base64");

const html = `<!doctype html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Inter:wght@400;500&family=Instrument+Serif:ital@1&display=block" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#070505;color:#f3ece4;font-family:Inter,sans-serif;position:relative}
.glow{position:absolute;inset:0;background:radial-gradient(600px 420px at 18% 30%,rgba(255,106,40,.22),transparent 70%),radial-gradient(500px 400px at 100% 100%,rgba(200,40,15,.25),transparent 70%)}
.shot{position:absolute;right:-120px;top:70px;width:640px;border-radius:18px;transform:rotate(-6deg);box-shadow:0 30px 80px rgba(0,0,0,.6);opacity:.95;
  -webkit-mask-image:linear-gradient(90deg,transparent 0,#000 30%)}
.wrap{position:absolute;left:72px;top:64px;width:640px;color:#f3ece4}
.brand{display:flex;align-items:center;gap:18px;margin-left:-40px}
.word{font-family:Syne;font-weight:800;font-size:44px;letter-spacing:.22em}
h1{font-family:Syne;font-weight:700;font-size:64px;line-height:1.02;margin-top:26px;letter-spacing:-.01em}
h1 em{font-family:'Instrument Serif';font-style:italic;font-weight:400;color:#ff7a2c}
p{margin-top:24px;font-size:22px;color:#c9bfb6;line-height:1.4}
.foot{position:absolute;left:72px;bottom:48px;font-size:20px;letter-spacing:.08em;color:#ff8a4a;font-weight:500}
</style></head><body>
<div class="glow"></div><img class="shot" src="${cover}">
<div class="wrap"><div class="brand">${svg.replace("<svg", '<svg style="width:96px;height:96px;color:#f3ece4"')}<span class="word">INFERNOS</span></div>
<h1>Software that helps your business <em>grow</em></h1>
<p>Websites, mobile apps, online stores and custom software.<br>IT solutions company in Sangli, Maharashtra.</p></div>
<div class="foot">www.infernos.co.in · Free first meeting</div>
</body></html>`;

const b = await puppeteer.launch({ executablePath: findBrowser() });
const p = await b.newPage();
await p.setViewport({ width: 1200, height: 630 });
await p.setContent(html, { waitUntil: "networkidle0" });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: new URL("../../public/og-image.jpg", import.meta.url).pathname.replace(/^\/(\w:)/, "$1"), type: "jpeg", quality: 88 });
await b.close();
console.log("wrote public/og-image.jpg");
