// Small shared presentational pieces for the Devotions subject -- kept in
// this lane (not imported by any other subject) purely to stop the section
// header / stat tile / progress bar markup from being hand-copied, slightly
// differently, across five pages in the same folder.

export function SectionLabel({
  children,
  tone = "muted",
}: {
  children: React.ReactNode;
  tone?: "muted" | "accent";
}) {
  return (
    <p
      className="mb-2 text-[10px] font-semibold uppercase tracking-wider"
      style={{ color: tone === "accent" ? "var(--d-accent)" : "var(--d-muted)" }}
    >
      {children}
    </p>
  );
}

export function StatTile({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="d-card flex flex-1 flex-col items-center justify-center gap-0.5 px-2 py-3 text-center">
      <span className="text-xl font-bold" style={{ color: "var(--d-accent)" }}>{value}</span>
      <span className="text-[10px] leading-tight uppercase tracking-wide" style={{ color: "var(--d-muted)" }}>{label}</span>
    </div>
  );
}

export function ProgressBar({ value, max }: { value: number; max: number }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ background: "var(--d-surface-2)" }} aria-hidden>
      <div
        className="h-full rounded-full transition-all duration-300"
        style={{ width: `${pct}%`, background: "linear-gradient(90deg, var(--d-accent-dark), var(--d-accent))" }}
      />
    </div>
  );
}

const ANCHOR_BADGE: Record<string, string> = {
  feast: "Feast-anchored",
  liturgical: "Moveable feast",
  anytime: "Pray anytime",
};

export function AnchorBadge({ anchor }: { anchor: string }) {
  return (
    <span
      className="rounded-full px-2 py-0.5 text-[11px] whitespace-nowrap"
      style={{ background: "var(--d-surface-2)", color: "var(--d-muted)" }}
    >
      {ANCHOR_BADGE[anchor] ?? anchor}
    </span>
  );
}
