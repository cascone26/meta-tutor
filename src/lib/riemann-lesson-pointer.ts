// Single source of truth for "which lesson is Jacob on" — was inlined directly in
// RiemannLessonViewer.tsx; pulled out so RiemannDashboard can read/offer it too without
// duplicating the localStorage key.
export const RIEMANN_PROGRESS_KEY = "riemann-lesson-progress";

export function getSavedLessonN(total: number): number {
  if (typeof window === "undefined") return 1;
  const saved = Number(localStorage.getItem(RIEMANN_PROGRESS_KEY));
  return saved >= 1 && saved <= total ? saved : 1;
}

export function setSavedLessonN(n: number) {
  if (typeof window === "undefined") return;
  localStorage.setItem(RIEMANN_PROGRESS_KEY, String(n));
}
