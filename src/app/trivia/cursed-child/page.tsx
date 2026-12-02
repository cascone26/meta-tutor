import PackHub from "@/components/trivia/PackHub";
import { cursedChildPalette } from "@/components/trivia/palettes";

export default function CursedChildHub() {
  return (
    <PackHub
      palette={cursedChildPalette}
      category="cursed-child"
      slug="/trivia/cursed-child"
      icon="⏳"
      title="Cursed Child Trivia"
      tagline="19 years later. Albus, Scorpius, a stolen Time-Turner, and the eighth story."
      badges={["⏳ Time-Turner plots", "🎭 The stage play", "🏆 Record-breaking Oliviers & Tonys"]}
      accentGlow={{ top: "bg-indigo-400/10", bottom: "bg-slate-400/10" }}
    />
  );
}
