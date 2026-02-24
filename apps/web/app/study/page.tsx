import { FlashcardStudy } from "@/components/study/flashcard-study";
import type { StudyFlashcard } from "@/lib/types";

const demoCards: StudyFlashcard[] = [
  {
    id: "c1",
    front: "What is the preferred initial management for closed, displaced distal radius fracture in an adult?",
    back: "Closed reduction, hematoma block as needed, and immobilization with follow-up radiographic reassessment.",
    subspecialty: "Trauma",
    sourceCitation: "AAOS Distal Radius CPG 2020",
    imageUrl: "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=1200&q=60",
    imageOcclusions: [{ id: "m1", x: 58, y: 24, width: 80, height: 44, label: "Fracture line" }],
  },
  {
    id: "c2",
    front: "Name one high-yield red flag suggesting cervical myelopathy progression.",
    back: "Progressive gait instability or hand clumsiness with upper motor neuron signs.",
    subspecialty: "Spine",
    sourceCitation: "NASS Cervical Myelopathy Guideline",
  },
];

export default function StudyPage() {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold sm:text-xl">Study Mode</h2>
        <p className="text-sm text-muted-foreground">Tap card to flip. Rate recall quality to drive spaced repetition.</p>
      </div>
      <FlashcardStudy cards={demoCards} />
    </section>
  );
}
