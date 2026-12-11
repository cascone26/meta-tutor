import { chromium } from "playwright";
import { mkdirSync } from "fs";

const BASE = "http://localhost:3457";
const outDir = "/private/tmp/claude-501/-Users-scones/5d905f73-334f-4a7a-8b6b-011de9d98242/scratchpad/shots";
mkdirSync(outDir, { recursive: true });

const errors = [];

async function run() {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, extraHTTPHeaders: { "x-dev-preview": "1" } });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(`pageerror @ ${page.url()}: ${e.message}`));
  page.on("console", (m) => { if (m.type() === "error") errors.push(`console.error @ ${page.url()}: ${m.text()}`); });

  // --- Riemann: home dashboard ---
  await page.goto(BASE + "/riemann", { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: `${outDir}/riemann-home.png`, fullPage: true });
  const hasContinue = await page.locator("text=/Start Lesson 1|Continue — Lesson/").count();
  console.log("riemann home: continue/start button present =", hasContinue > 0);

  // seed a lesson pointer to see done/current/upcoming states + "Continue"
  await page.evaluate(() => localStorage.setItem("riemann-lesson-progress", "4"));
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${outDir}/riemann-home-lesson4.png`, fullPage: true });
  const continueLesson4 = await page.locator("text=Continue — Lesson 4").count();
  console.log("riemann home (seeded lesson 4): shows 'Continue — Lesson 4' =", continueLesson4 > 0);

  // click into a specific earlier lesson from the list
  await page.locator("text=Lesson 2").first().click();
  await page.waitForTimeout(500);
  const lessonHeader = await page.locator("text=Lesson 2 of 12").count();
  console.log("riemann entered Lesson 2 via list click =", lessonHeader > 0);
  await page.screenshot({ path: `${outDir}/riemann-lesson2.png`, fullPage: true });

  await page.locator("text=← Lessons").click();
  await page.waitForTimeout(500);
  const backHome = await page.locator("text=/Start Lesson 1|Continue — Lesson/").count();
  console.log("riemann breadcrumb back to home =", backHome > 0);

  // --- Chess: Puzzles tab, daily puzzle banner, streak ---
  await page.evaluate(() => localStorage.removeItem("chess-daily-puzzle-streak"));
  await page.goto(BASE + "/chess", { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: `${outDir}/chess-play.png`, fullPage: true });
  await page.locator("text=Puzzles").click();
  await page.waitForTimeout(800);
  const dailyBanner = await page.locator("text=⭐ Puzzle of the Day").count();
  const streakText = await page.locator("text=/🔥 0 days/").count();
  console.log("chess puzzles: daily banner shown =", dailyBanner > 0, "| fresh streak shows 0 days =", streakText > 0);
  await page.screenshot({ path: `${outDir}/chess-puzzles-daily.png`, fullPage: true });

  // --- Learner profile (DB-dependent — Supabase project is currently unreachable,
  // so this exercises the real graceful-degradation path, not a happy path) ---
  await page.goto(BASE + "/learner-profile", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(25000); // real DB timeout is ~20s; wait it out instead of racing it
  await page.screenshot({ path: `${outDir}/learner-profile.png`, fullPage: true });
  const profileError = await page.locator("text=/Couldn.t load your profile|Nothing tracked yet/").count();
  console.log("learner-profile: rendered an error/empty state (no crash) =", profileError > 0);

  await browser.close();

  if (errors.length) {
    console.log("\n--- JS ERRORS ---");
    for (const e of errors) console.log(e);
  } else {
    console.log("\nNo pageerror/console.error events across any screen.");
  }
}

run().catch((e) => { console.error(e); process.exit(1); });
