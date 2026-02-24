export type FSRSRating = 1 | 2 | 3 | 4;

export interface StudyFlashcard {
  id: string;
  front: string;
  back: string;
  imageUrl?: string;
  sourceCitation?: string;
  subspecialty: "Trauma" | "Spine" | "Hand" | "Pediatrics";
  imageOcclusions?: Array<{
    id: string;
    x: number;
    y: number;
    width: number;
    height: number;
    label?: string;
  }>;
}

export interface AskOrthoResponse {
  answer: string;
  confidence_score: number;
  source_citations: string[];
}

export interface ReadinessDatum {
  subspecialty: "Trauma" | "Spine" | "Hand" | "Pediatrics";
  score: number;
  reviewedToday: number;
}
