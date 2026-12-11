import SubjectTimeTracker from "@/components/SubjectTimeTracker";

// Each page under /trivia now paints its own full-bleed themed background and back-link
// (General Trivia's pink/purple, Harry Potter's gold/maroon) — this shell just keeps the
// hub-shell scroll container behavior without forcing one color on every subtree.
export default function TriviaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-full overflow-y-auto">
      <SubjectTimeTracker subjectId="trivia" />
      {children}
    </div>
  );
}
