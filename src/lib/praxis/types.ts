// Praxis 7001 — Elementary Education: Multiple Subjects
// Kansas-required licensure exam. Integrated into Meta Tutor from the
// existing exam-prep build (~/classpilot/exam-prep/praxis-7001).

export type PraxisSubtest = "reading" | "math" | "social" | "science";

export type PraxisDifficulty = "easy" | "medium" | "hard";

export interface PraxisQuestion {
  id: string;
  subtest: PraxisSubtest;
  topic?: string;
  /** Optional reading passage / stimulus shown above the question. */
  passage?: string;
  question: string;
  options: string[];
  /** Index into options of the correct answer. */
  answer: number;
  explanation: string;
  /**
   * Difficulty rated against absolute cognitive-demand criteria (single-fact
   * recall = easy; one layer of translation/application = medium; multi-step
   * synthesis or an easily-confused/trap concept = hard) — judged question by
   * question with NO target distribution, so subtests land wherever they
   * genuinely fall (math skews easy at this grade level; reading/social skew
   * less so). A study-aid ranking within this bank, NOT an ETS-certified item
   * difficulty. Re-tagged 2026-12-09 after the first pass (percentile-forced,
   * surface-feature-based) produced backwards results, e.g. a one-step linear
   * equation outranking a two-variable one.
   */
  difficulty: PraxisDifficulty;
  /** false = machine-expanded, not yet human-reviewed. */
  verified: boolean;
}

export const DIFFICULTY_ORDER: PraxisDifficulty[] = ["easy", "medium", "hard"];

export interface PraxisSubtestMeta {
  code: string;
  name: string;
  /** Kansas minimum passing scaled score. */
  passing: number;
  /** [min, max] of the reported scaled-score range. */
  scale: [number, number];
  blurb: string;
  /**
   * Real exam pacing, computed from ETS's own published question counts/times
   * for the combined 7001 delivery (verified 2026-12-08): Reading 80q/110min,
   * Math 40q/55min, Science 50q/55min, Social Studies 55q/55min (225q/275min
   * total). Social Studies and Science run the tightest clock.
   */
  secPerQuestion: number;
  /**
   * First-attempt pass rate as reported via Education Week/test-prep
   * aggregation of ETS data (secondary source, not an ETS official figure —
   * flagged as such in the UI). Verified 2026-12-08.
   */
  firstAttemptPassRate: number;
}

export const PRAXIS_SUBTESTS: Record<PraxisSubtest, PraxisSubtestMeta> = {
  reading: {
    code: "7002",
    name: "Teaching Reading",
    passing: 143,
    scale: [100, 200],
    blurb:
      "Foundational reading, comprehension, writing conventions, vocabulary, and literacy instruction.",
    secPerQuestion: 82.5,
    firstAttemptPassRate: 0.77,
  },
  math: {
    code: "7003",
    name: "Mathematics",
    passing: 157,
    scale: [100, 200],
    blurb:
      "Number sense, operations, algebra, geometry & measurement, and data/statistics/probability.",
    secPerQuestion: 82.5,
    firstAttemptPassRate: 0.74,
  },
  social: {
    code: "7004",
    name: "Social Studies",
    passing: 155,
    scale: [100, 200],
    blurb:
      "U.S. & world history, government/civics, geography, and economics.",
    secPerQuestion: 60,
    firstAttemptPassRate: 0.66,
  },
  science: {
    code: "7005",
    name: "Science",
    passing: 159,
    scale: [100, 200],
    blurb:
      "Life science, physical science, earth & space science, and scientific inquiry.",
    secPerQuestion: 66,
    firstAttemptPassRate: 0.66,
  },
};

export const PRAXIS_SUBTEST_ORDER: PraxisSubtest[] = [
  "reading",
  "math",
  "social",
  "science",
];

// Kansas Content Knowledge Exam deadline (per GCU FEC, new deadline after the
// missed Aug 2026 window). Used for the countdown.
export const PRAXIS_DEADLINE = "2027-02-01";

// Real, confirmed ETS appointment — booked and paid 2026-12-09. At Home testing,
// $226.60 total. Estimated score date 2027-01-08 after 5pm EST.
export const PRAXIS_APPOINTMENT = {
  date: "2026-12-15",
  time: "7:30 AM CST",
  location: "At Home",
  estimatedScoreDate: "2027-01-08",
};

export const QUIZ_SIZES = [10, 15, 20, 25] as const;
export const TIMER_OPTIONS = [0, 30, 60, 90] as const; // seconds per question; 0 = untimed
