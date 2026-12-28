// Draws the pictures that show up where a link to the site is shared, assets/og.png and assets/og-zap.png.
//
//   node scripts/og-images.mjs [font.woff2]
//
// The build doesn't do this, because the letters depend on the fonts of the computer. The pictures in
// the repository have Inter, which was installed, and Noto Sans JP in weight 900, given as the file.
//
// Some places cut the picture to a square, so everything that matters is within the 630 pixels in the middle.
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const assets = new URL("../assets/", import.meta.url);
const font = process.argv[2];
const face = font
  ? `@font-face { font-family: Given; font-weight: 900; src: url(data:font/woff2;base64,${await readFile(font, "base64")}) }`
  : "";
const icon = await readFile(new URL("icon.svg", assets), "utf8");

const style = `
  ${face}
  * { margin: 0; box-sizing: border-box }
  body {
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 28px;
    height: 630px; padding-bottom: 30px; overflow: hidden;
    background: #0f0f0f; color: #fff; font-family: Inter, Given, "Noto Sans JP", sans-serif; font-weight: 900;
  }
  .brand { display: flex; align-items: center; gap: 16px; font-size: 50px; line-height: 1.2 }
  .brand svg { width: 60px }
  h1 { font: inherit; font-size: 88px; line-height: 1.25; text-align: center; white-space: nowrap }
  /* The full stop is half empty, which would push its line to the left. */
  h1 span { margin-right: -0.5em }
  .button {
    display: flex; align-items: center; gap: 16px; margin-top: 12px; padding: 24px 46px 24px 32px;
    border-radius: 20px; background: #fff; color: #0f0f0f; font-size: 78px; line-height: 1.25;
  }
  .button svg { width: 76px; fill: #c98500 }
  .colors { position: absolute; inset: auto 0 0; display: flex; height: 30px }
  .colors i { flex: 1 }
`;
// The colors of the amounts, from 100 to 10,000 sats
const colors = ["#1565c0", "#00b8d4", "#00bfa5", "#ffb300", "#e65100", "#c2185b", "#d00000"];
const strip = `<div class="colors">${colors.map((color) => `<i style="background: ${color}"></i>`).join("")}</div>`;
const bolt = `<svg viewBox="0 0 24 24"><path d="M13.5 1.5 4 13.6h6.2L8.8 22.5 20 9.6h-7z"/></svg>`;

const pictures = {
  "og.png": "<h1>何にでも<br>Zapできる<br><span>ボタンを作る。</span></h1>",
  "og-zap.png": `<div class="button">${bolt}Zapを送る</div>`,
};

// CHROMIUM_PATH is for machines where "npx playwright install chromium" isn't possible.
const { CHROMIUM_PATH: executablePath } = process.env;
const browser = await chromium.launch({ executablePath, args: executablePath ? ["--no-sandbox"] : [] });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [name, content] of Object.entries(pictures)) {
  await page.setContent(`<!doctype html><html lang="ja"><style>${style}</style><div class="brand">${icon}anyzap</div>${content}${strip}`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: fileURLToPath(new URL(name, assets)) });
}
await browser.close();
