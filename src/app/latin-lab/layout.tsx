import Link from "next/link";
import SubjectTimeTracker from "@/components/SubjectTimeTracker";

export default function LatinLabLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-full overflow-y-auto" style={{ background: "radial-gradient(ellipse 120% 65% at 50% -8%, rgba(193,122,58,0.15), transparent 58%), radial-gradient(ellipse 80% 50% at 92% 108%, rgba(193,122,58,0.08), transparent 60%), linear-gradient(180deg, #1c1510 0%, #130e09 100%)", color: "#f0e6d8" }}>
      <SubjectTimeTracker subjectId="latin-lab" />
      <header
        className="flex items-center justify-between px-5 py-3 border-b sticky top-0 z-10"
        style={{ borderColor: "#3a2d1f", background: "#1a1410" }}
      >
        <Link href="/" className="text-sm transition-opacity hover:opacity-100" style={{ color: "#c17a3a", opacity: 0.85 }}>
          ← Hub
        </Link>
        <span className="text-sm font-semibold tracking-wide" style={{ color: "#c17a3a" }}>
          Latin Lab
        </span>
        <span className="w-10" />
      </header>
      {children}
    </div>
  );
}
