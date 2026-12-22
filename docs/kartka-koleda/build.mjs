// Kartka A6 na kolędę: node docs/kartka-koleda/build.mjs
// Składa kartka-a6.html (z kodem QR), drukuje ją przez Chrome do kartka-a6.pdf
// i przycina stronę do dokładnego A6 (a6-box.swift, wymaga macOS z Xcode CLT).
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import QRCode from "qrcode";
import sharp from "sharp";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
const asset = (p) => pathToFileURL(join(root, p)).href;

const url = "https://kapliczkamorasko.pl/pomoc";
const shownUrl = "kapliczkamorasko.pl/pomoc";
const account = "22 1020 4027 0000 1902 1266 5271";
const transferTitle = "Na Kapliczkę Matki Bożej";

const qr = await QRCode.toString(url, {
  type: "svg",
  errorCorrectionLevel: "M",
  margin: 0,
  color: { dark: "#1a2036", light: "#0000" },
});

const etching = await sharp(join(root, "public/images/ryciny/kapliczka-figura.webp")).trim().png().toBuffer();
const etchingSrc = `data:image/png;base64,${etching.toString("base64")}`;

const mark = `<svg viewBox="16 4 88 108" aria-hidden="true">
  <g fill="#b8955a" fill-rule="evenodd">
    <path d="M41.5 47 C40.5 39 38 32 35 26.5 C41 30 45 34 47.5 38 C49 33 50.5 30 52 27.5 C54 31 56.5 33 60 34 C63.5 33 66 31 68 27.5 C69.5 30 71 33 72.5 38 C75 34 79 30 85 26.5 C82 32 79.5 39 78.5 47 Z M60 37.5 L62 41 L60 44.5 L58 41 Z"/>
    <path d="M41.2 46 H78.8 A1.2 1.2 0 0 1 80 47.2 V50.3 A1.2 1.2 0 0 1 78.8 51.5 H41.2 A1.2 1.2 0 0 1 40 50.3 V47.2 A1.2 1.2 0 0 1 41.2 46 Z M48.9 48.75 A1.1 1.1 0 1 0 51.1 48.75 A1.1 1.1 0 1 0 48.9 48.75 Z M58.6 48.75 A1.4 1.4 0 1 0 61.4 48.75 A1.4 1.4 0 1 0 58.6 48.75 Z M68.9 48.75 A1.1 1.1 0 1 0 71.1 48.75 A1.1 1.1 0 1 0 68.9 48.75 Z"/>
    <circle cx="35" cy="25.5" r="2.4"/><circle cx="85" cy="25.5" r="2.4"/><circle cx="52" cy="26.5" r="2"/><circle cx="68" cy="26.5" r="2"/><circle cx="60" cy="19" r="3"/>
  </g>
  <path d="M60 34 V21 M60 6.5 V16 M56.5 10 H63.5" fill="none" stroke="#b8955a" stroke-width="1.9" stroke-linecap="round"/>
  <g fill="#1b2d5c">
    <path d="M44.5 58.5 C47.5 59 49.5 61 49.5 64 C49.5 77 47 90 41 100 L39 99 C43 89 44.5 76 44.5 58.5 Z"/>
    <path d="M44.5 58.5 C47 58 49 59 50.5 61.5 C55 74 59 90 61.5 105.5 L59 105.5 C56 92 51 75 44.5 58.5 Z"/>
    <path d="M75.5 58.5 C72.5 59 70.5 61 70.5 64 C70.5 77 73 90 79 100 L81 99 C77 89 75.5 76 75.5 58.5 Z"/>
  </g>
  <g fill="none" stroke="#1b2d5c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M37 63.5 C38.5 58.5 42 57 45 58.6"/><path d="M83 63.5 C81.5 58.5 78 57 75 58.6"/><path d="M60.2 105 C63 90 67 73 74 59.5"/>
    <path d="M40 99.5 C36 106 27 109 22.5 104 C18.5 99.5 22 93.5 27.5 95 C31 96.5 30.5 101 27.5 101.5"/>
    <path d="M80 99.5 C84 106 93 109 97.5 104 C101.5 99.5 98 93.5 92.5 95 C89 96.5 89.5 101 92.5 101.5"/>
  </g>
</svg>`;

const html = `<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<title>Kapliczka na Morasku – kartka A6</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Inter+Tight:wght@400;500&display=block&subset=latin-ext" rel="stylesheet">
<style>
  @font-face { font-family: "Poltawski"; font-style: italic; src: url("${asset("src/fonts/antykwa-poltawskiego/antpolt-italic.otf")}"); }
  @page { size: 105mm 148mm; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 105mm; height: 148mm; background: #fff; }
  body { font-family: Inter, sans-serif; color: #1a2036; -webkit-print-color-adjust: exact; print-color-adjust: exact; }

  /* everything printed stays inside the 5 mm safety margin */
  .sheet { position: absolute; inset: 5mm; padding: 4mm 4mm 3mm; display: flex; flex-direction: column; }
  .script { font-family: Poltawski, serif; font-style: italic; font-weight: 400; color: #8a6a2e; }

  .logo { display: flex; align-items: center; gap: 2mm; }
  .logo svg { width: 8mm; height: auto; }
  .logo b { display: block; font: 500 8.5pt/1 "Inter Tight", sans-serif; letter-spacing: -0.02em; }
  .logo small { display: block; margin-top: 0.8mm; font-size: 5pt; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: #8a6a2e; }

  .hero { flex: 1; display: grid; grid-template-columns: 1fr 55mm; gap: 2mm; align-items: center; margin-right: -2mm; }
  h1 { font: 400 17pt/1.04 "Inter Tight", sans-serif; letter-spacing: -0.035em; }
  h1 .script { display: block; font-size: 17pt; line-height: 1.1; letter-spacing: 0; white-space: nowrap; }
  .lead { margin-top: 4mm; font-size: 7.6pt; line-height: 1.45; }
  .lead strong { font-weight: 600; color: #8a6a2e; }
  .date { margin-top: 3mm; font-size: 7.6pt; }
  .date strong { font-weight: 600; }
  .etching { display: block; width: 50mm; height: 88mm; object-fit: contain; object-position: center bottom; }

  .cta { padding-top: 4mm; border-top: 0.25mm solid #b8955a; }
  .row { display: grid; grid-template-columns: 14mm 1fr; column-gap: 4mm; align-items: center; }
  .row + .row { margin-top: 4mm; }
  .qr svg { display: block; width: 14mm; height: 14mm; }
  .label { font-size: 6.5pt; line-height: 1.3; color: #8a6a2e; }
  .value { margin-top: 0.8mm; font: 600 9pt/1.2 Inter, sans-serif; letter-spacing: -0.005em; font-variant-numeric: tabular-nums; }
  .value + .label { margin-top: 0.8mm; }
</style>
</head>
<body>
  <main class="sheet">
    <div class="logo">${mark}<div><b>Kapliczka <i class="script">Gietrzwałdzka</i></b><small>Morasko · 1877–2027</small></div></div>

    <section class="hero">
      <div>
        <h1>Zbudujmy kapliczkę <span class="script">na Morasku</span></h1>
        <p class="lead">Na <strong>150-lecie objawień w Gietrzwałdzie</strong> stawiamy <strong>kapliczkę Matki Bożej</strong> przy cmentarzu na&nbsp;Morasku.</p>
        <p class="date">Poświęcenie:<br><strong>9 maja 2027</strong></p>
      </div>
      <img class="etching" src="${etchingSrc}" alt="">
    </section>

    <section class="cta">
      <div class="row">
        <div class="qr">${qr}</div>
        <div><p class="label">Zgłoś się do pomocy</p><p class="value">${shownUrl}</p></div>
      </div>
      <div class="row">
        <span></span>
        <div><p class="label">Wpłaty na konto parafii</p><p class="value">${account}</p><p class="label">z dopiskiem „${transferTitle}”</p></div>
      </div>
    </section>
  </main>
</body>
</html>`;

const htmlPath = join(here, "kartka-a6.html");
const pdfPath = join(here, "kartka-a6.pdf");
writeFileSync(htmlPath, html);

const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
execFileSync(chrome, [
  "--headless=new",
  "--disable-gpu",
  "--allow-file-access-from-files",
  "--no-pdf-header-footer",
  "--virtual-time-budget=8000",
  `--print-to-pdf=${pdfPath}`,
  pathToFileURL(htmlPath).href,
]);
execFileSync("swift", [join(here, "a6-box.swift"), pdfPath]);
console.log(pdfPath);
