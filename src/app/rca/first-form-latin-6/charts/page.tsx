import BackLink from "@/components/rca/BackLink";
import GrammarReferenceBrowser from "@/components/rca/GrammarReferenceBrowser";
import { LeafIcon } from "@/components/rca/NatureIcons";

// Thin wrapper around GrammarReferenceBrowser (the same organized, searchable
// browser now also reachable as a tab on /rca/first-form-latin-6's Practice
// Hub) — kept as its own route for the drill page's existing link and
// anyone with this URL bookmarked. Jacob, 2026-12-03: needed a real back
// button at the TOP, not just a link buried after scrolling past every chart.
export default function LatinChartsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-xl mx-auto px-5 py-8 pb-24">
        <BackLink href="/rca/first-form-latin-6" size="xs">Back to First Form Latin</BackLink>

        <div className="mt-4 mb-5" style={{ animation: "fadeUpIn 0.5s ease both" }}>
          <h1 className="text-2xl font-bold tracking-tight mb-1 flex items-center gap-2">
            <LeafIcon size={22} style={{ color: "#6b8e5a" }} />
            Grammar reference
          </h1>
          <p className="text-sm" style={{ color: "#5c6b52" }}>
            Every First Form Latin paradigm, organized by section — browse, search, or jump to a word.
            Toggle any chart to Memorize mode to self-quiz it.
          </p>
        </div>

        <GrammarReferenceBrowser />
      </div>
    </div>
  );
}
