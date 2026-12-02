import PackHub from "@/components/trivia/PackHub";
import { jkRowlingPalette } from "@/components/trivia/palettes";

export default function JKRowlingHub() {
  return (
    <PackHub
      palette={jkRowlingPalette}
      category="jk-rowling"
      slug="/trivia/jk-rowling"
      icon="🖋️"
      title="J.K. Rowling & Beyond"
      tagline="The delayed train, 12 rejections, Robert Galbraith, and life after Hogwarts."
      badges={["✍️ The writing story", "🕵️ Robert Galbraith", "💚 Lumos & charity work"]}
      accentGlow={{ top: "bg-emerald-400/10", bottom: "bg-amber-400/10" }}
    />
  );
}
