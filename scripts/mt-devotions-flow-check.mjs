// One-off verify script for the new intention/history flow -- not a permanent
// fixture, just proving the localStorage read/write chain (start -> mark all
// days -> finish -> archived into history) actually works end to end, not
// just that it type-checks and renders.
import { chromium } from "playwright";

const BASE_URL = "http://localhost:3000";

async function main() {
  const browser = await chromium.launch({ headless: true });
  try {
    const ctx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      extraHTTPHeaders: { "x-dev-preview": "1" },
    });
    const page = await ctx.newPage();
    page.on("console", (m) => { if (m.type() === "error") console.log("[console error]", m.text()); });

    await page.goto(BASE_URL + "/devotions/novenas/st-jude", { waitUntil: "networkidle" });

    // Seed an active novena with all 9 days already complete + an intention,
    // started yesterday-ish (doesn't matter, completedDays drives isComplete).
    await page.evaluate(() => {
      localStorage.setItem(
        "devotions-active-novenas",
        JSON.stringify([{ novenaId: "st-jude", startDate: "2026-11-26", completedDays: [1,2,3,4,5,6,7,8,9], startedVia: "manual", intention: "A specific hard situation at work" }])
      );
    });
    await page.reload({ waitUntil: "networkidle" });

    const finishVisible = await page.getByText("Finish Novena").isVisible().catch(() => false);
    console.log("Finish Novena button visible:", finishVisible);

    await page.getByPlaceholder("How was this answered? (optional)").fill("Resolved peacefully within a week.");
    await page.getByText("Finish Novena").click();
    await page.waitForTimeout(300);

    const confirmVisible = await page.getByText("Novena completed").isVisible().catch(() => false);
    console.log("Completion confirmation visible:", confirmVisible);

    const activeAfter = await page.evaluate(() => localStorage.getItem("devotions-active-novenas"));
    console.log("Active novenas after finish (should be []):", activeAfter);

    const history = await page.evaluate(() => localStorage.getItem("devotions-history"));
    console.log("History after finish:", history);

    await page.goto(BASE_URL + "/devotions/history", { waitUntil: "networkidle" });
    const historyPageText = await page.locator("body").innerText();
    console.log("History page shows intention:", historyPageText.includes("A specific hard situation at work"));
    console.log("History page shows answer:", historyPageText.includes("Resolved peacefully within a week."));
  } finally {
    await browser.close();
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
