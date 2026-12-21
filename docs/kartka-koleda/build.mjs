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

const qr = await QRCode.toString(url, {
  type: "svg",
  errorCorrectionLevel: "M",
  margin: 0,
  color: { dark: "#1a2036", light: "#0000" },
});

// the vault texture is only a backdrop: ~300 dpi at the band's 95 mm width is plenty and keeps the PDF small
const vault = await sharp(join(root, "public/images/tla/sklepienie.webp"))
  .resize({ width: 1400 })
  .jpeg({ quality: 78 })
  .toBuffer();
const vaultUrl = `data:image/jpeg;base64,${vault.toString("base64")}`;

const icon = (paths) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;

const icons = {
  build: icon(
    '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 9v6M16 15v6M16 3v6M3 15h18M3 9h18M8 15v6M8 3v6"/>',
  ),
  talents: icon(
    '<path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"/><path d="m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95"/><path d="m2 15 6 6"/><path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91"/>',
  ),
  news: icon(
    '<path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0z"/><path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10"/>',
  ),
  money: icon(
    '<path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17"/><path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/><path d="m2 16 6 6"/><circle cx="16" cy="9" r="2.9"/><circle cx="6" cy="5" r="3"/>',
  ),
};

const ways = [
  ["build", "Przy budowie", "fundamenty, murowanie z cegły, elektryka"],
  ["talents", "Giełda talentów", "Twoja usługa za datek na kapliczkę"],
  ["money", "Finansowo", "wpłata na konto parafii"],
  ["news", "Wieści o postępach", "e-mail przy kluczowych pracach"],
];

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
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@400;500&display=block&subset=latin-ext" rel="stylesheet">
<style>
  @font-face { font-family: "Poltawski"; font-style: italic; src: url("${asset("src/fonts/antykwa-poltawskiego/antpolt-italic.otf")}"); }
  @page { size: 105mm 148mm; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 105mm; height: 148mm; background: #fff; }
  body { font-family: Inter, sans-serif; color: #1a2036; -webkit-print-color-adjust: exact; print-color-adjust: exact; }

  /* 5 mm white safety margin on every edge */
  .sheet { position: absolute; inset: 5mm; display: flex; flex-direction: column; background: #f4efe6; overflow: hidden; }
  .top { position: relative; flex: 1; padding: 6mm 6mm 0; }

  .logo { display: flex; align-items: center; gap: 2mm; }
  .logo svg { width: 8mm; height: auto; }
  .logo b { display: block; font: 500 8.5pt/1 "Inter Tight", sans-serif; letter-spacing: -0.02em; }
  .logo b i, .script { font-family: Poltawski, serif; font-style: italic; font-weight: 400; color: #8a6a2e; }
  .logo small { display: block; margin-top: 0.8mm; font-size: 5pt; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: #8a6a2e; }

  .hero { display: grid; grid-template-columns: 1fr 35mm; gap: 2mm; }
  .eyebrow { margin-top: 4.5mm; font-size: 5.6pt; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: #8a6a2e; }
  h1 { margin-top: 2mm; font: 400 19pt/1.02 "Inter Tight", sans-serif; letter-spacing: -0.035em; }
  h1 .script { display: block; font-size: 21pt; line-height: 1; letter-spacing: 0; }
  .lead { margin-top: 3mm; font-size: 7.6pt; line-height: 1.45; color: #383d52; }
  .lead strong { font-weight: 600; color: #8a6a2e; }
  .date { margin-top: 2.5mm; font-size: 7.6pt; line-height: 1.4; }
  .date strong { font-weight: 600; }
  .etching { width: 35mm; height: 48mm; object-fit: contain; mix-blend-mode: multiply; align-self: start; margin-top: -2mm; }

  .ways { margin-top: 3.5mm; }
  .ways h2 { font-size: 5.6pt; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: #8a6a2e; padding-bottom: 2mm; border-bottom: 0.2mm solid rgb(26 32 54 / 0.16); }
  .ways ul { list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 2.6mm 3mm; margin-top: 2.6mm; }
  .ways li { display: flex; gap: 1.8mm; align-items: flex-start; }
  .ways .ic { flex: none; display: grid; place-items: center; width: 6.4mm; height: 6.4mm; border-radius: 50%; border: 0.2mm solid rgb(184 149 90 / 0.6); background: #ebe3d4; color: #8a6a2e; }
  .ways .ic svg { width: 3.6mm; height: 3.6mm; }
  .ways b { display: block; font-size: 7pt; font-weight: 600; line-height: 1.2; }
  .ways span { display: block; margin-top: 0.4mm; font-size: 6pt; line-height: 1.3; color: #383d52; }

  .cta { position: relative; display: grid; grid-template-columns: 21mm 1fr; gap: 4mm; align-items: center; margin-top: 4mm; padding: 4.5mm 6mm; color: #f4efe6;
    background: linear-gradient(rgb(13 22 50 / 0.55), rgb(13 22 50 / 0.55)), url("${vaultUrl}") center / 160mm auto, #1b2d5c; }
  .qr { width: 21mm; height: 21mm; padding: 1.6mm; background: #faf7f1; }
  .qr svg { display: block; width: 100%; height: 100%; }
  .cta p.k { font-size: 5.6pt; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: #dcc48f; }
  .cta p.url { margin-top: 1.2mm; font: 500 10.5pt/1.1 "Inter Tight", sans-serif; letter-spacing: -0.01em; color: #fff; }
  .cta p.pay { margin-top: 2mm; font-size: 6.2pt; line-height: 1.4; color: rgb(244 239 230 / 0.85); }
  .cta p.pay b { font-weight: 600; color: #dcc48f; }
  .cta p.mail { margin-top: 1.2mm; font-size: 6.2pt; color: rgb(244 239 230 / 0.85); }
</style>
</head>
<body>
  <main class="sheet">
    <section class="top">
      <div class="logo">${mark}<div><b>Kapliczka <i>Gietrzwałdzka</i></b><small>Morasko · 1877–2027</small></div></div>

      <p class="eyebrow">150 lat objawień w Gietrzwałdzie</p>
      <div class="hero">
        <div>
          <h1>Zbudujmy kapliczkę <span class="script">na Morasku</span></h1>
          <p class="lead">Z okazji <strong>150-lecia objawień w Gietrzwałdzie</strong> chcemy postawić <strong>kapliczkę Matki Bożej</strong> przy cmentarzu na Morasku.</p>
          <p class="date">Poświęcenie: <strong>9 maja 2027</strong></p>
        </div>
        <img class="etching" src="${asset("public/images/ryciny/kapliczka-figura.webp")}" alt="">
      </div>

      <div class="ways">
        <h2>Jak możesz pomóc?</h2>
        <ul>
          ${ways.map(([k, t, d]) => `<li><span class="ic">${icons[k]}</span><div><b>${t}</b><span>${d}</span></div></li>`).join("\n          ")}
        </ul>
      </div>
    </section>

    <section class="cta">
      <div class="qr">${qr}</div>
      <div>
        <p class="k">Zgłoś się przez stronę</p>
        <p class="url">${shownUrl}</p>
        <p class="pay">Wpłaty na konto parafii z dopiskiem <b>„Na Kapliczkę Matki Bożej”</b></p>
        <p class="mail">kontakt@kapliczkamorasko.pl</p>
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
