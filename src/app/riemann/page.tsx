"use client";

import { useState } from "react";
import RiemannDashboard from "@/components/riemann/RiemannDashboard";
import RiemannLessonViewer from "@/components/riemann/RiemannLessonViewer";
import RiemannUnderstandingCheck from "@/components/riemann/RiemannUnderstandingCheck";
import ReviewPicker from "@/components/riemann/ReviewPicker";

export default function RiemannPage() {
  const [view, setView] = useState<"home" | "lesson">("home");
  const [enteredAt, setEnteredAt] = useState<number | undefined>(undefined);
  const [lessonN, setLessonN] = useState(1);

  if (view === "home") {
    return (
      <div className="max-w-2xl mx-auto px-5 py-6">
        <h1 className="text-2xl font-bold mb-1" style={{ color: "#e6e6f0" }}>The Riemann Hypothesis</h1>
        <p className="text-sm mb-6" style={{ color: "#8b93c4" }}>
          A self-paced course from zero background to real conceptual understanding — no prior math beyond arithmetic and basic algebra required.
        </p>
        <RiemannDashboard
          onEnter={(n) => {
            setEnteredAt(n);
            setView("lesson");
          }}
        />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-5 py-6">
      <button
        onClick={() => setView("home")}
        className="text-sm mb-4 transition-opacity hover:opacity-100"
        style={{ color: "#e0c07a", opacity: 0.85 }}
      >
        ← Lessons
      </button>

      <RiemannLessonViewer startAt={enteredAt} onLessonChange={setLessonN} />
      <RiemannUnderstandingCheck lessonN={lessonN} />
      {lessonN > 1 && <ReviewPicker currentLessonN={lessonN - 1} />}
    </div>
  );
}
