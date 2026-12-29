import DevotionsNav from "@/components/devotions/DevotionsNav";
import OfflineRegister from "@/components/devotions/OfflineRegister";
import SubjectTimeTracker from "@/components/SubjectTimeTracker";

// Scoped "candlelight" theme for the whole Devotions subject — warm gold on near-black,
// distinct from Veritas's amber-on-stone and Guitar's wood tones. Lives entirely in this
// layout (not globals.css) so it never touches any other subject's styling.
export default function DevotionsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="devotions-scope w-full h-full overflow-y-auto relative">
      <style>{`
        .devotions-scope {
          --d-bg: #120d08;
          --d-bg2: #1f160c;
          --d-nav-bg: rgba(18,13,8,0.86);
          --d-surface: #1a1410;
          --d-surface-2: #241c13;
          --d-border: #342818;
          --d-accent: #d4a853;
          --d-accent-dark: #b8873a;
          --d-accent-wash: rgba(212,168,83,0.14);
          --d-text: #f3e8d8;
          --d-muted: #a8937a;
          --d-success: #7fae6f;
          --d-success-wash: rgba(127,174,111,0.16);
          --d-shadow: 0 10px 30px -12px rgba(0,0,0,0.55);
          --d-card-shadow: 0 6px 22px -10px rgba(0,0,0,0.55);
          --d-card-highlight: inset 0 1px 0 rgba(255,255,255,0.05);
          background: radial-gradient(ellipse 130% 60% at 50% -10%, var(--d-bg2) 0%, var(--d-bg) 65%);
          color: var(--d-text);
        }
        .devotions-scope .d-icon-btn {
          display: flex; align-items: center; justify-content: center;
          width: 34px; height: 34px; border-radius: 9999px;
          color: var(--d-muted); transition: background 0.15s ease, color 0.15s ease;
        }
        .devotions-scope .d-icon-btn:hover { background: var(--d-accent-wash); color: var(--d-accent); }
        .devotions-scope .d-card {
          background: var(--d-surface);
          border: 1px solid var(--d-border);
          border-radius: 1rem;
          box-shadow: var(--d-card-shadow), var(--d-card-highlight);
          transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
        }
        .devotions-scope a.d-card:hover {
          box-shadow: 0 16px 36px -12px var(--d-accent-wash), var(--d-card-highlight);
          border-color: var(--d-accent);
        }
        .devotions-scope .d-btn {
          display: inline-flex; align-items: center; justify-content: center; gap: 0.4rem;
          border-radius: 9999px; font-weight: 600; font-size: 0.875rem;
          padding: 0.65rem 1.4rem; color: #1a1410;
          background: linear-gradient(135deg, var(--d-accent) 0%, var(--d-accent-dark) 100%);
          box-shadow: var(--d-shadow); transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .devotions-scope .d-btn:hover { transform: translateY(-1px); }
        .devotions-scope .d-btn:active { transform: translateY(0); }
        .devotions-scope .d-btn-ghost {
          display: inline-flex; align-items: center; justify-content: center; gap: 0.4rem;
          border-radius: 9999px; font-weight: 600; font-size: 0.8rem;
          padding: 0.5rem 1.1rem; color: var(--d-accent);
          background: var(--d-accent-wash); border: 1px solid var(--d-border);
          transition: transform 0.15s ease;
        }
        .devotions-scope .d-btn-ghost:hover { transform: translateY(-1px); }
        @keyframes fadeUpIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes floatSlow { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
        @keyframes floatSlower { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(12px); } }
      `}</style>

      {/* Ambient warm glow — subtle, candlelight motif */}
      <div aria-hidden className="pointer-events-none fixed rounded-full" style={{ width: 360, height: 360, top: "-6%", left: "4%", background: "radial-gradient(circle, var(--d-accent-wash) 0%, transparent 70%)", filter: "blur(50px)", animation: "floatSlow 16s ease-in-out infinite" }} />
      <div aria-hidden className="pointer-events-none fixed rounded-full" style={{ width: 300, height: 300, bottom: "-4%", right: "6%", background: "radial-gradient(circle, var(--d-accent-wash) 0%, transparent 70%)", filter: "blur(55px)", animation: "floatSlower 20s ease-in-out infinite" }} />

      <SubjectTimeTracker subjectId="devotions" />
      <OfflineRegister />
      <DevotionsNav />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
