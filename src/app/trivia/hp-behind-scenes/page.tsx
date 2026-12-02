import PackHub from "@/components/trivia/PackHub";
import { hpBehindScenesPalette } from "@/components/trivia/palettes";

export default function HPBehindScenesHub() {
  return (
    <PackHub
      palette={hpBehindScenesPalette}
      category="hp-behind-scenes"
      slug="/trivia/hp-behind-scenes"
      icon="🎬"
      title="Behind the Scenes"
      tagline="Casting near-misses, Leavesden sets, box office — the real production history."
      badges={["🎥 Casting & directors", "🏰 Real filming locations", "💰 Budgets & box office"]}
      accentGlow={{ top: "bg-slate-400/10", bottom: "bg-rose-600/15" }}
    />
  );
}
