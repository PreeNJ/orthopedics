from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime, timedelta
from enum import Enum
from math import exp, log


class Rating(int, Enum):
    AGAIN = 1
    HARD = 2
    GOOD = 3
    EASY = 4


class CardState(str, Enum):
    NEW = "new"
    LEARNING = "learning"
    REVIEW = "review"
    RELEARNING = "relearning"


@dataclass
class FSRSCard:
    state: CardState = CardState.NEW
    stability: float = 0.4
    difficulty: float = 5.0
    elapsed_days: int = 0
    scheduled_days: int = 0
    last_review: datetime | None = None


@dataclass
class FSRSResult:
    state: CardState
    retrievability: float
    stability: float
    difficulty: float
    elapsed_days: int
    scheduled_days: int
    due: datetime


def _clamp(value: float, low: float, high: float) -> float:
    return max(low, min(high, value))


def _next_difficulty(previous: float, rating: Rating) -> float:
    rating_delta = {
        Rating.AGAIN: 1.0,
        Rating.HARD: 0.5,
        Rating.GOOD: -0.2,
        Rating.EASY: -0.6,
    }[rating]
    return _clamp(previous + rating_delta, 1.0, 10.0)


def _retrievability(elapsed_days: int, stability: float) -> float:
    elapsed = max(0, elapsed_days)
    s = max(0.1, stability)
    return exp(log(0.9) * elapsed / s)


def _next_stability(previous_stability: float, previous_difficulty: float, retrievability: float, rating: Rating) -> float:
    s = max(0.1, previous_stability)
    d = _clamp(previous_difficulty, 1.0, 10.0)

    if rating == Rating.AGAIN:
        return _clamp(0.2 + 0.3 * (11 - d) / 10, 0.2, 2.0)

    rating_bonus = {
        Rating.HARD: 0.8,
        Rating.GOOD: 1.0,
        Rating.EASY: 1.35,
    }[rating]

    growth = 1 + (0.15 * (11 - d)) * (s ** -0.2) * (exp((1 - retrievability) * 0.9) - 1)
    return _clamp(s * growth * rating_bonus, 0.2, 36500)


def _scheduled_interval(stability: float, rating: Rating) -> int:
    base = max(1.0, stability * 2.5)
    factor = {
        Rating.AGAIN: 0.2,
        Rating.HARD: 0.7,
        Rating.GOOD: 1.0,
        Rating.EASY: 1.4,
    }[rating]
    return max(1, round(base * factor))


def update_fsrs(card: FSRSCard, rating: Rating, now: datetime | None = None) -> FSRSResult:
    now = now or datetime.utcnow()

    elapsed_days = card.elapsed_days
    if card.last_review is not None:
        elapsed_days = max(0, (now - card.last_review).days)

    retrievability = _retrievability(elapsed_days, card.stability)
    new_difficulty = _next_difficulty(card.difficulty, rating)
    new_stability = _next_stability(card.stability, card.difficulty, retrievability, rating)

    if rating == Rating.AGAIN:
        next_state = CardState.RELEARNING if card.state in (CardState.REVIEW, CardState.RELEARNING) else CardState.LEARNING
    elif card.state == CardState.NEW:
        next_state = CardState.LEARNING
    elif card.state in (CardState.LEARNING, CardState.RELEARNING) and rating in (Rating.GOOD, Rating.EASY):
        next_state = CardState.REVIEW
    else:
        next_state = CardState.REVIEW

    scheduled_days = _scheduled_interval(new_stability, rating)
    due = now.replace(microsecond=0) + timedelta(days=scheduled_days)

    return FSRSResult(
        state=next_state,
        retrievability=round(retrievability, 4),
        stability=round(new_stability, 4),
        difficulty=round(new_difficulty, 4),
        elapsed_days=elapsed_days,
        scheduled_days=scheduled_days,
        due=due,
    )
