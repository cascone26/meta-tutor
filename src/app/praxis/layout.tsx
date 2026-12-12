import Link from "next/link";
import SubjectTimeTracker from "@/components/SubjectTimeTracker";

// Praxis's own page content already renders entirely in the generic theme tokens
// (var(--surface)/var(--accent)/etc., same system the old global Nav/AppChrome used)
// and respects the light/dark toggle — this header uses the same tokens rather than
// introducing a new fixed palette, so nothing shifts visually except Cris's
// Chat/Study/Glossary/Progress tabs disappearing and a real "back to hub" link
// taking their place.
export default function PraxisLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-full overflow-y-auto" style={{ background: "var(--background)", color: "var(--foreground)" }}>
      <SubjectTimeTracker subjectId="praxis" />
      <header
        className="flex items-center justify-between px-5 py-3 border-b sticky top-0 z-10"
        style={{ borderColor: "var(--border)", background: "var(--surface)" }}
      >
        <Link href="/" className="text-sm transition-opacity hover:opacity-100" style={{ color: "#c85050" }}>
          ← Hub
        </Link>
        <span className="text-sm font-semibold tracking-wide" style={{ color: "#c85050" }}>
          Praxis
        </span>
        <span className="w-10" />
      </header>
      {children}
    </div>
  );
}
