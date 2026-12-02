import PackHub from "@/components/trivia/PackHub";
import { hpPalette } from "@/components/trivia/palettes";

export default function HarryPotterHub() {
  return (
    <PackHub
      palette={hpPalette}
      category="harry-potter"
      slug="/trivia/harry-potter"
      icon="🪄"
      title="Harry Potter Trivia"
      tagline='120 deep-cut questions. Real canon, not "name the four houses."'
      badges={["📜 Horcruxes & Hallows", "🐍 Books + films", "🏆 Easy → Hard"]}
      accentGlow={{ top: "bg-amber-400/10", bottom: "bg-red-800/15" }}
    />
  );
}
