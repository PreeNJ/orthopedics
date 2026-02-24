"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrainCircuit, RotateCcw } from "lucide-react";

import { askOrtho } from "@/lib/api";
import type { StudyFlashcard } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const ratingLabels = [
  { score: 1, label: "Again" },
  { score: 2, label: "Hard" },
  { score: 3, label: "Good" },
  { score: 4, label: "Easy" },
] as const;

export function FlashcardStudy({ cards }: { cards: StudyFlashcard[] }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [aiExplanation, setAiExplanation] = useState<string>("");
  const [confidence, setConfidence] = useState<number | null>(null);
  const [citations, setCitations] = useState<string[]>([]);
  const [isLoadingAI, setIsLoadingAI] = useState(false);

  const currentCard = cards[index];
  const progress = useMemo(() => `${index + 1}/${cards.length}`, [index, cards.length]);

  const nextCard = () => {
    setFlipped(false);
    setAiExplanation("");
    setConfidence(null);
    setCitations([]);
    setIndex((current) => (current + 1) % cards.length);
  };

  const generateExplanation = async () => {
    setIsLoadingAI(true);
    try {
      const prompt = `Card Front: ${currentCard.front}\nCard Back: ${currentCard.back}`;
      const result = await askOrtho(prompt);
      setAiExplanation(result.answer);
      setConfidence(result.confidence_score);
      setCitations(result.source_citations);
    } catch {
      setAiExplanation("Unable to generate explanation right now. Please retry.");
      setConfidence(0);
      setCitations([]);
    } finally {
      setIsLoadingAI(false);
    }
  };

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Study Progress</span>
        <span>{progress}</span>
      </div>

      <Card className="overflow-hidden">
        <CardHeader className="border-b pb-3">
          <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{currentCard.subspecialty}</div>
        </CardHeader>
        <CardContent className="p-0">
          <button className="relative h-[320px] w-full [perspective:1200px]" onClick={() => setFlipped((v) => !v)}>
            <AnimatePresence mode="wait">
              <motion.div
                key={flipped ? "back" : "front"}
                initial={{ rotateY: flipped ? -180 : 180, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: flipped ? 180 : -180, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 flex h-full w-full flex-col justify-between p-4 text-left"
              >
                <p className="text-sm text-muted-foreground">{flipped ? "Answer" : "Question"}</p>
                <p className="text-base font-medium leading-relaxed sm:text-lg">{flipped ? currentCard.back : currentCard.front}</p>

                {currentCard.imageUrl ? (
                  <div className="relative mt-3 h-32 overflow-hidden rounded-lg border bg-muted">
                    <img src={currentCard.imageUrl} alt="Orthopedic study" className="h-full w-full object-cover" />
                    {!flipped &&
                      currentCard.imageOcclusions?.map((mask) => (
                        <div
                          key={mask.id}
                          className="absolute bg-background/85"
                          style={{ left: mask.x, top: mask.y, width: mask.width, height: mask.height }}
                        />
                      ))}
                  </div>
                ) : null}
              </motion.div>
            </AnimatePresence>
          </button>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {ratingLabels.map((rating) => (
          <Button key={rating.score} variant="outline" onClick={nextCard}>
            {rating.label}
          </Button>
        ))}
      </div>

      <div className="flex gap-2">
        <Button className="flex-1" onClick={generateExplanation} disabled={isLoadingAI}>
          <BrainCircuit className="h-4 w-4" />
          {isLoadingAI ? "Generating..." : "Generate AI Explanation"}
        </Button>
        <Button variant="ghost" onClick={() => setFlipped(false)}>
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>

      {aiExplanation ? (
        <Card>
          <CardHeader className="pb-2 text-sm font-semibold">AI Explanation</CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p className="whitespace-pre-wrap text-muted-foreground">{aiExplanation}</p>
            <p className="text-xs">Confidence: {confidence?.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground">Sources: {citations.join(" • ") || "None"}</p>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
