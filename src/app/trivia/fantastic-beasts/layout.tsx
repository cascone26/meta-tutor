import { Cinzel } from "next/font/google";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hp",
  display: "swap",
});

export default function FantasticBeastsLayout({ children }: { children: React.ReactNode }) {
  return <div className={cinzel.variable}>{children}</div>;
}
