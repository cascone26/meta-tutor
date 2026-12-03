import Link from "next/link";
import PrintButton from "@/components/rca/PrintButton";
import ReadAloudButton from "@/components/rca/ReadAloudButton";
import CopyTextButton from "@/components/rca/CopyTextButton";
import RcaClassBlock from "@/components/rca/RcaClassBlock";
import { rcaClasses, rcaSchedule, centralToday, upcomingTeachingDates } from "@/lib/rca";
import { getUpcomingHighlights, getCltHeadsUp, blockStartMinutes } from "@/lib/rca-upcoming";

// Sunday-night (or whenever) planning view — Jacob cram-preps ahead of the
// week, not just the morning of. /rca/today only shows the ONE day that's
// happening right now; this shows both real teaching days (Monday + Thursday)
// together, plus anything worth knowing more than a day out (upcoming tests/
// investigations/homework checks, coordination notes like May Crowning, CLT
// testing week) — none of which had any lead-time surfacing anywhere before.
export const dynamic = "force-dynamic";

const DAYS_PER_PAGE = 2;

// A date's real weekday, read with UTC getters to match the UTC-anchored
// Dates every walker in rca.ts now returns (upcomingTeachingDates,
// nextTeachingDate) — a local getter here would silently roll back to the
// previous calendar day on any runtime whose local timezone isn't UTC,
// exactly the bug class documented on centralToday() in rca.ts.
function weekdayOf(d: Date): "Monday" | "Thursday" {
  return d.getUTCDay() === 1 ? "Monday" : "Thursday";
}

export default async function WeekPage({
  searchParams,
}: {
  searchParams: Promise<{ w?: string }>;
}) {
  const { w } = await searchParams;
  // Which batch of upcoming teaching days to show — 0 = the very next ones
  // ("this week" in the sense Jacob means it: tomorrow/Thursday, whichever
  // comes first), 1 = the batch after that, etc. This used to be a FIXED
  // "next Monday + next Thursday" picked independently per weekday, which
  // broke the moment a closure sat on the nearer one (a day could get
  // silently skipped, see upcomingTeachingDates()'s own comment in rca.ts)
  // and had no way to look further out at all. Now it's just "the next
  // DAYS_PER_PAGE real teaching days, in true chronological order," paged.
  const weekOffset = Math.max(0, parseInt(w ?? "0", 10) || 0);

  const today = centralToday();
  const dates = upcomingTeachingDates(DAYS_PER_PAGE, today, weekOffset * DAYS_PER_PAGE);
  const teachingDays = dates.map((date) => ({ date, weekday: weekdayOf(date) }));
  // The "Coming up" preview and CLT heads-up are both about what's genuinely
  // imminent — only worth showing on the very next batch, not every page you
  // paginate into.
  const highlights = weekOffset === 0 ? getUpcomingHighlights(today) : [];
  const clt = weekOffset === 0 ? getCltHeadsUp(today) : null;

  return (
    <div className="max-w-2xl mx-auto px-5 py-8 pb-16 print:px-0 print:py-4">
      {/* No "Back to RCA" pill here — the header above already shows "All RCA
          classes" contextually on every non-hub /rca page (see
          HeaderBackLink), so this used to double up with it. */}
      <div className="flex items-start justify-end gap-2 print:hidden">
        <div className="flex gap-2">
          <ReadAloudButton targetId="rca-week-content" />
          <CopyTextButton targetId="rca-week-content" label="Copy for FACTS" />
          <PrintButton />
        </div>
      </div>
      <h1 className="text-2xl font-bold tracking-tight mt-2 mb-0.5">Week ahead</h1>
      <p className="text-xs mb-4" style={{ color: "#8a9a7c" }}>{rcaSchedule.center} · {rcaSchedule.address}</p>

      <div className="flex items-center justify-between gap-2 mb-6 print:hidden">
        <Link
          href={`/rca/week?w=${weekOffset - 1}`}
          aria-disabled={weekOffset === 0}
          className="text-xs font-semibold px-3 py-1.5 rounded-full border transition"
          style={
            weekOffset === 0
              ? { color: "#b9c4ae", borderColor: "#e2e8dc", pointerEvents: "none" }
              : { color: "#2f5e7a", borderColor: "#d3e2ea", background: "#fff" }
          }
        >
          ← Prev
        </Link>
        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#6b8e5a" }}>
          {weekOffset === 0 ? "Next up" : weekOffset === 1 ? "Following batch" : `${weekOffset + 1} batches out`}
        </span>
        <Link
          href={`/rca/week?w=${weekOffset + 1}`}
          className="text-xs font-semibold px-3 py-1.5 rounded-full border transition"
          style={{ color: "#2f5e7a", borderColor: "#d3e2ea", background: "#fff" }}
        >
          Next →
        </Link>
      </div>

      <div id="rca-week-content">
      {clt && (
        <div className="rounded-xl px-4 py-3 mb-6" style={{ background: "rgba(201,132,58,0.1)", border: "1px solid rgba(201,132,58,0.25)" }}>
          <p className="text-sm font-semibold" style={{ color: "#8a6a2e" }}>
            CLT testing week in {clt.daysAway} day{clt.daysAway === 1 ? "" : "s"} ({clt.start} – {clt.end})
          </p>
          <p className="text-xs mt-1" style={{ color: "#8a6a2e" }}>No new lessons that week — informational, not a closure.</p>
        </div>
      )}

      {highlights.length > 0 && (
        <div className="rounded-2xl p-4 mb-6" style={{ background: "rgba(251,248,240,0.75)", border: "1px solid #d9e4d3" }}>
          <h2 className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "#6b8e5a" }}>
            Coming up
          </h2>
          <ul className="text-sm space-y-1.5">
            {highlights.slice(0, 8).map((h, i) => (
              <li key={i} style={{ color: "#3a4a34" }}>
                <span className="font-semibold" style={{ color: "#33402c" }}>{h.className}</span>
                {" — "}
                <span className="font-semibold" style={{ color: "#2f5e7a" }}>
                  {h.dateLabel ?? (h.lessonsAway === 0 ? "today" : `in ~${h.lessonsAway} lesson${h.lessonsAway === 1 ? "" : "s"}`)}
                </span>
                {": "}
                {h.snippet}
              </li>
            ))}
          </ul>
        </div>
      )}

      {teachingDays.length === 0 ? (
        <p className="text-sm" style={{ color: "#8a9a7c" }}>No more scheduled teaching days on the calendar right now.</p>
      ) : (
        teachingDays.map(({ date, weekday }) => {
          const dateLabel = date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });
          const classes = rcaClasses
            .filter((c) => (c.days ?? rcaSchedule.days).includes(weekday))
            .slice()
            .sort((a, b) => blockStartMinutes(a.block) - blockStartMinutes(b.block));
          const isMonday = weekday === "Monday";

          return (
            <div key={`${weekday}-${date.toISOString()}`} className="mb-8">
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
                  style={
                    isMonday
                      ? { background: "rgba(63,126,166,0.15)", color: "#2f5e7a" }
                      : { background: "rgba(201,132,58,0.15)", color: "#8a6a2e" }
                  }
                >
                  {weekday}
                </span>
                <h2 className="text-base font-bold" style={{ color: "#2f5e7a" }}>{dateLabel}</h2>
              </div>
              <div className="space-y-4">
                {classes.map((c) => (
                  <RcaClassBlock key={c.id} classId={c.id} name={c.name} block={c.block} room={c.room} weekday={weekday} date={date} />
                ))}
              </div>
            </div>
          );
        })
      )}
      </div>

      <div className="flex items-center justify-between gap-2 mt-2 print:hidden">
        <Link
          href={`/rca/week?w=${weekOffset - 1}`}
          aria-disabled={weekOffset === 0}
          className="text-xs font-semibold px-3 py-1.5 rounded-full border transition"
          style={
            weekOffset === 0
              ? { color: "#b9c4ae", borderColor: "#e2e8dc", pointerEvents: "none" }
              : { color: "#2f5e7a", borderColor: "#d3e2ea", background: "#fff" }
          }
        >
          ← Prev
        </Link>
        <Link
          href={`/rca/week?w=${weekOffset + 1}`}
          className="text-xs font-semibold px-3 py-1.5 rounded-full border transition"
          style={{ color: "#2f5e7a", borderColor: "#d3e2ea", background: "#fff" }}
        >
          Next →
        </Link>
      </div>
    </div>
  );
}
