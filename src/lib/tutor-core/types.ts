// Shared types for the cross-subject learner profile. Deliberately thin — a subject's
// own progress tables (mt_latin_vocab_state, mt_trivia_srs_cards, mt_quiz_history, …)
// stay exactly as they are; these types are only the shape each subject SUMMARIZES
// itself into for the unified profile, never a replacement for subject-owned storage.

export type WeakArea = {
  label: string; // human-readable: "genitive singular", "Sacraments", "Category: Science"
  missCount: number;
  lastMissedAt: string | null; // ISO timestamp
};

export type DueItem = {
  id: string; // subject-scoped identifier — an SRS card id, a vocab item, etc.
  label: string;
  dueAt: string; // ISO timestamp
};

export type SubjectSnapshot = {
  subjectId: string;
  accuracy: number | null; // 0-1 over the subject's own rolling window; null = no data yet
  sampleSize: number;
  weakAreas: WeakArea[]; // subject decides ranking/truncation before handing this over
  dueCount: number; // 0 for subjects with no spaced-repetition concept (e.g. RCA today)
  lastActivityAt: string | null; // ISO timestamp
};

// Written only by a local script on Jacob's own Mac (~/.filament/ambient-logger/correlate.py)
// that reads local-only activity data and pushes just this aggregate — see Phase 9 in
// ~/.claude-cobo/plans/linked-churning-rainbow.md. Deliberately separate from
// SubjectSnapshot/WeakArea — a peak-focus-hour isn't a "mistake," it doesn't fit that shape.
export type AmbientInsight = {
  peakFocusHour: number | null; // 0-23, local time
  avgSessionMinutes: number | null;
  sampleDays: number;
  // "Count what you're already doing" (2026-09-11): estimated active minutes in
  // native prep apps over the last 7 days (browsers excluded — see correlate.py).
  // Null until the extended correlator has run against a populated log.
  prepContactMinutes7d: number | null;
  topPrepApps: { app: string; minutes: number }[] | null;
  computedAt: string; // ISO timestamp
};

// Real in-app time-on-page, from mt_subject_usage via useSubjectTime() — distinct from
// AmbientInsight's OS-level native-app foreground tracking above. This is "which Meta
// Tutor subject did you actually spend time in," not "which native app had focus."
export type SubjectUsage = {
  subjectId: string;
  minutes7d: number;
  visits7d: number;
  lastUsedAt: string | null; // YYYY-MM-DD
};

export type LearnerProfile = {
  userEmail: string;
  subjects: SubjectSnapshot[];
  usage: SubjectUsage[]; // sorted desc by minutes7d — "where your time actually goes"
  ambientInsight: AmbientInsight | null;
  updatedAt: string; // ISO timestamp of the most recently updated subject snapshot
};
