// Membrane finding (2026-12-23, yousician.com): continuous real-time pitch
// feedback (a lane showing exactly how sharp/flat you are, filling as you hold
// it) teaches pitch control far faster than a binary "right note / wrong note"
// readout — you can see yourself converging on the target instead of guessing
// which direction to bend. NoteTrainer previously only showed the matched note
// name as text once a note passed; this adds the moving-indicator lane during
// the hold itself, reusing the same ±50-cent scale and ±5-cent "in tune" zone
// TunerGauge already uses elsewhere in Guitar, so the two don't teach two
// different tolerances.

const TICKS = [-50, -25, 0, 25, 50];
const IN_TUNE_CENTS = 5;

export default function PitchLane({
  cents,
  holdProgress,
}: {
  /** Signed cents offset from the target note, or null when no matching pitch is detected. */
  cents: number | null;
  /** 0-1 fraction of the hold-to-pass duration completed while in tune. */
  holdProgress: number;
}) {
  const clamped = cents === null ? null : Math.max(-50, Math.min(50, cents));
  const pct = clamped === null ? 50 : ((clamped + 50) / 100) * 100;
  const inTune = clamped !== null && Math.abs(clamped) <= IN_TUNE_CENTS;

  return (
    <div className="mx-auto max-w-xs">
      <div
        className="relative h-3 rounded-full overflow-hidden"
        style={{ background: "var(--g-border)" }}
      >
        <div
          className="absolute top-0 bottom-0"
          style={{
            left: `${50 - (IN_TUNE_CENTS / 100) * 100}%`,
            width: `${(IN_TUNE_CENTS * 2 / 100) * 100}%`,
            background: "var(--g-success)",
            opacity: 0.35,
          }}
        />
        {cents !== null && (
          <div
            className="absolute top-0 bottom-0 w-1 rounded-full"
            style={{
              left: `calc(${pct}% - 2px)`,
              background: inTune ? "var(--g-success)" : "var(--g-accent)",
              transition: "left 70ms linear, background 90ms linear",
            }}
          />
        )}
      </div>
      <div className="flex justify-between mt-1 px-0.5">
        {TICKS.map((t) => (
          <span key={t} className="text-[9px]" style={{ color: "var(--g-muted)" }}>
            {t > 0 ? `+${t}` : t}
          </span>
        ))}
      </div>
      <div className="h-1 rounded-full mt-2 overflow-hidden" style={{ background: "var(--g-border)" }}>
        <div
          className="h-full rounded-full"
          style={{
            width: `${Math.round(Math.max(0, Math.min(1, holdProgress)) * 100)}%`,
            background: "var(--g-success)",
            transition: "width 70ms linear",
          }}
        />
      </div>
    </div>
  );
}
