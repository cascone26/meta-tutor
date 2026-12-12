// Real end-to-end check for the new Praxis -> mt_learner_profile sync (2026-12-11):
// plays an actual practice session through the real UI, then confirms the write landed
// via /api/learner-profile. Same dev-preview harness as mt-shot.mjs. Requires `npm run
// dev` already running and a reachable Supabase project.
import { chromium } from "playwright";

const BASE = process.argv[2] || "http://localhost:3457";

async function run() {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, extraHTTPHeaders: { "x-dev-preview": "1" } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });

  const before = await (await ctx.request.get(`${BASE}/api/learner-profile`)).json();
  const praxisBefore = before.subjects.find((s) => s.subjectId === "praxis");
  console.log("before: praxis snapshot present?", !!praxisBefore, praxisBefore ? `sampleSize=${praxisBefore.sampleSize}` : "");

  await page.goto(`${BASE}/praxis`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(800);
  await page.locator("button", { hasText: "Practice" }).first().click();
  await page.waitForTimeout(500);

  let rounds = 0;
  while (rounds < 20) {
    const done = await page.locator("text=Session complete").count();
    if (done > 0) break;
    const optionButtons = page.locator("h2").locator("xpath=following-sibling::div[1]/button");
    const count = await optionButtons.count();
    if (count === 0) break;
    // alternate first/second option so both a correct and a wrong answer realistically occur
    await optionButtons.nth(rounds % 2).click();
    await page.waitForTimeout(150);
    await page.locator("button", { hasText: /Next|See results/ }).first().click();
    await page.waitForTimeout(150);
    rounds++;
  }

  const completed = await page.locator("text=Session complete").count();
  console.log("session completed:", completed > 0, "| rounds answered:", rounds);
  await page.waitForTimeout(1500); // let the fire-and-forget saveResult/logWrongAnswer calls land

  const after = await (await ctx.request.get(`${BASE}/api/learner-profile`)).json();
  const praxisAfter = after.subjects.find((s) => s.subjectId === "praxis");
  console.log(
    "after: praxis snapshot present?", !!praxisAfter,
    praxisAfter ? `sampleSize=${praxisAfter.sampleSize} accuracy=${praxisAfter.accuracy} lastActivityAt=${praxisAfter.lastActivityAt} weakAreas=${JSON.stringify(praxisAfter.weakAreas)}` : ""
  );

  await browser.close();
  console.log(errors.length ? `\nJS ERRORS:\n${errors.join("\n")}` : "\nNo pageerror/console.error events.");

  if (!praxisAfter || praxisAfter.sampleSize <= (praxisBefore?.sampleSize ?? 0)) {
    console.log("\nFAIL: sampleSize did not increase -- sync did not land.");
    process.exit(1);
  }
  console.log("\nPASS: real session -> real mt_learner_profile write confirmed.");
}

run().catch((e) => { console.error(e); process.exit(1); });
