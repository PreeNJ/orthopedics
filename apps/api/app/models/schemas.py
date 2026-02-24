from datetime import datetime
from pydantic import BaseModel, Field


class AskOrthoRequest(BaseModel):
    query: str = Field(min_length=5, max_length=2000)
    top_k: int = Field(default=5, ge=1, le=10)


class AskOrthoResponse(BaseModel):
    answer: str
    confidence_score: float
    source_citations: list[str]


class FSRSReviewRequest(BaseModel):
    state: str
    stability: float
    difficulty: float
    elapsed_days: int
    scheduled_days: int
    rating: int = Field(ge=1, le=4)


class FSRSReviewResponse(BaseModel):
    state: str
    retrievability: float
    stability: float
    difficulty: float
    elapsed_days: int
    scheduled_days: int
    due: datetime


class VectorChunk(BaseModel):
    text: str
    score: float
    source_citation: str
