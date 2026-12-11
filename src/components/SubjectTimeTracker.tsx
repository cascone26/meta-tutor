"use client";

import { useSubjectTime } from "@/lib/use-subject-time";

// Drop into any subject's layout.tsx (server or client component, doesn't matter — this
// renders null) to report real time-on-page into mt_subject_usage. See use-subject-time.ts.
export default function SubjectTimeTracker({ subjectId }: { subjectId: string }) {
  useSubjectTime(subjectId);
  return null;
}
