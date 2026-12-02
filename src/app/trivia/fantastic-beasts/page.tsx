import PackHub from "@/components/trivia/PackHub";
import { fantasticBeastsPalette } from "@/components/trivia/palettes";

export default function FantasticBeastsHub() {
  return (
    <PackHub
      palette={fantasticBeastsPalette}
      category="fantastic-beasts"
      slug="/trivia/fantastic-beasts"
      icon="🧳"
      title="Fantastic Beasts Trivia"
      tagline="Newt's case, the Obscurus, and the Grindelwald years — before Harry was born."
      badges={["🐾 Magical creatures", "🗽 1920s New York to Berlin", "🎬 All 3 films"]}
      accentGlow={{ top: "bg-teal-400/10", bottom: "bg-amber-600/15" }}
    />
  );
}
