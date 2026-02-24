from __future__ import annotations

from statistics import mean

from langchain_openai import ChatOpenAI
from langchain_core.messages import HumanMessage, SystemMessage

from app.core.config import settings
from app.models.schemas import AskOrthoResponse
from app.services.vector_store import similarity_search


def ask_ortho(query: str, top_k: int = 5) -> AskOrthoResponse:
    chunks = similarity_search(query, top_k=top_k)

    if not chunks:
        return AskOrthoResponse(
            answer="I do not have enough guideline context to answer this safely.",
            confidence_score=0.0,
            source_citations=[],
        )

    context = "\n\n".join([f"[{idx + 1}] {chunk.text}" for idx, chunk in enumerate(chunks)])
    citations = list(dict.fromkeys([chunk.source_citation for chunk in chunks]))
    confidence = round(mean([chunk.score for chunk in chunks]), 4)

    llm = ChatOpenAI(
        api_key=settings.openai_api_key,
        model=settings.openai_model,
        temperature=0,
    )

    system_prompt = (
        "You are an orthopedic exam prep assistant. "
        "Answer ONLY using the provided guideline context. "
        "If the context is insufficient, explicitly say you cannot answer from available sources. "
        "Do not include external medical claims. "
        "At the end, include a short bullet list titled 'Citations' using the source labels provided."
    )

    user_prompt = f"Question: {query}\n\nGuideline Context:\n{context}"

    response = llm.invoke(
        [
            SystemMessage(content=system_prompt),
            HumanMessage(content=user_prompt),
        ]
    )

    return AskOrthoResponse(
        answer=str(response.content),
        confidence_score=confidence,
        source_citations=citations,
    )
