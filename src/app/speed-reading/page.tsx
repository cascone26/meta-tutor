import SpeedReader from "@/components/speed-reading/SpeedReader";

export default function SpeedReadingPage() {
  return (
    <div
      style={{
        minHeight: "100dvh",
        background:
          "radial-gradient(ellipse 110% 65% at 50% -8%, rgba(99,102,241,0.16), transparent 58%), radial-gradient(ellipse 80% 50% at 90% 108%, rgba(56,189,248,0.10), transparent 60%), linear-gradient(180deg, #0c0e18 0%, #090a12 100%)",
      }}
    >
      <SpeedReader />
    </div>
  );
}
