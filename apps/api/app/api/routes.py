from fastapi import APIRouter

from app.core.fsrs import CardState, FSRSCard, Rating, update_fsrs
from app.models.schemas import (
    AskOrthoRequest,
    AskOrthoResponse,
    FSRSReviewRequest,
    FSRSReviewResponse,
)
from app.services.qa import ask_ortho

router = APIRouter()


@router.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@router.post("/ask-ortho", response_model=AskOrthoResponse)
def ask_ortho_route(payload: AskOrthoRequest) -> AskOrthoResponse:
    return ask_ortho(payload.query, top_k=payload.top_k)


@router.post("/fsrs/review", response_model=FSRSReviewResponse)
def fsrs_review(payload: FSRSReviewRequest) -> FSRSReviewResponse:
    card = FSRSCard(
        state=CardState(payload.state),
        stability=payload.stability,
        difficulty=payload.difficulty,
        elapsed_days=payload.elapsed_days,
        scheduled_days=payload.scheduled_days,
    )
    result = update_fsrs(card, Rating(payload.rating))

    return FSRSReviewResponse(
        state=result.state,
        retrievability=result.retrievability,
        stability=result.stability,
        difficulty=result.difficulty,
        elapsed_days=result.elapsed_days,
        scheduled_days=result.scheduled_days,
        due=result.due,
    )
