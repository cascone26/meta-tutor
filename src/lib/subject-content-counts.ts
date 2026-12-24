// Real per-subject content counts, surfaced on the hub grid (membrane finding,
// 2026-12-23, ixl.com: an explicit skill/lesson count per subject reads as a
// confidence signal — "there's real depth here" — at a glance, before anyone
// clicks in). Every number here comes from `.length` on the subject's own real
// content array, not a hand-typed guess that can drift out of sync. Subjects
// without a natural "count" (Chess's open-ended play+drill, Veritas's mixed
// tool set) are deliberately left out rather than forcing a number onto them.
import { riemannContent } from "./riemann-content";
import { ALL_TRIVIA_CATEGORIES } from "./trivia-categories";
import { latinUnits } from "./latin-lab/units";
import { LESSONS as GUITAR_LESSONS } from "./guitar/curriculum";
import { NOVENAS } from "./devotions-content/novenas";

export const SUBJECT_CONTENT_COUNTS: Record<string, { count: number; label: string }> = {
  riemann: { count: riemannContent.lessons.length, label: "lessons" },
  trivia: { count: ALL_TRIVIA_CATEGORIES.length, label: "categories" },
  "latin-lab": { count: latinUnits.length, label: "units" },
  guitar: { count: GUITAR_LESSONS.length, label: "lessons" },
  devotions: { count: NOVENAS.length, label: "novenas" },
};
