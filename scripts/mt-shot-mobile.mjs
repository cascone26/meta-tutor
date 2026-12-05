// One-off mobile-viewport variant of mt-shot.mjs for this audit — iPhone-size
// viewport instead of the desktop default, same dev-preview auth bypass.
// Usage: node scripts/mt-shot-mobile.mjs [path] [outName]
import { chromium } from "playwright";
import { mkdirSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const BASE_URL = "http://localhost:3000";
const path = process.argv[2] || "/rca";
const outName = process.argv[3] || "shot-mobile";
const outDir = join(dirname(fileURLToPath(import.meta.url)), ".shots");

async function main() {
  const browser = await chromium.launch({ headless: true });
  try {
    const ctx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
      extraHTTPHeaders: { "x-dev-preview": "1" },
    });
    const page = await ctx.newPage();
    await page.goto(BASE_URL + path, { waitUntil: "networkidle", timeout: 30000 });
    const url = page.url();
    if (url.includes("/login")) {
      console.error("FAIL: redirected to /login -- dev auth bypass did not work.");
      process.exit(1);
    }
    await page.waitForTimeout(400);

    mkdirSync(outDir, { recursive: true });
    await page.screenshot({ path: `${outDir}/${outName}.png`, fullPage: true });
    console.log(`Saved ${outDir}/${outName}.png (final URL: ${url})`);
  } finally {
    await browser.close();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
