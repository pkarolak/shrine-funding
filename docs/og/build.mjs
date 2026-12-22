// Obrazek do udostępniania linku: node docs/og/build.mjs → src/app/opengraph-image.png
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
const asset = (p) => pathToFileURL(join(root, p)).href;

const html = `<!doctype html>
<html lang="pl"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Inter:wght@500;600&display=block&subset=latin-ext" rel="stylesheet">
<style>
  @font-face { font-family: Poltawski; font-style: italic; src: url("${asset("src/fonts/antykwa-poltawskiego/antpolt-italic.otf")}"); }
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; background: #f4efe6; color: #1a2036; display: grid; grid-template-columns: 1fr 420px; align-items: center; padding: 0 0 0 90px; font-family: Inter, sans-serif; }
  p.k { font-size: 22px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: #8a6a2e; }
  h1 { margin-top: 22px; font: 400 76px/1.02 "Inter Tight", sans-serif; letter-spacing: -0.035em; }
  h1 i { display: block; font: italic 400 80px/1.1 Poltawski, serif; color: #8a6a2e; }
  p.u { margin-top: 34px; font: 500 30px "Inter Tight", sans-serif; }
  img { height: 600px; justify-self: center; mix-blend-mode: multiply; }
</style></head>
<body>
  <div><p class="k">150 lat objawień w Gietrzwałdzie</p><h1>Zbudujmy kapliczkę <i>na Morasku</i></h1><p class="u">kapliczkamorasko.pl</p></div>
  <img src="${asset("public/images/ryciny/kapliczka-figura.webp")}" alt="">
</body></html>`;

const htmlPath = join(here, "og.html");
writeFileSync(htmlPath, html);
const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const out = join(root, "src/app/opengraph-image.png");
execFileSync(chrome, ["--headless=new", "--allow-file-access-from-files", "--hide-scrollbars", "--window-size=1200,630", "--virtual-time-budget=8000", `--screenshot=${out}`, pathToFileURL(htmlPath).href]);
console.log(out);
