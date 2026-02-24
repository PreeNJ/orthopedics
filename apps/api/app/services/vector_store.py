from __future__ import annotations

from typing import List

from langchain_openai import OpenAIEmbeddings

from app.core.config import settings
from app.models.schemas import VectorChunk


def _normalize_source(metadata: dict) -> str:
    return metadata.get("source_citation") or metadata.get("source") or metadata.get("title") or "Unknown source"


def similarity_search(query: str, top_k: int = 5) -> List[VectorChunk]:
    embeddings = OpenAIEmbeddings(model=settings.openai_embedding_model, api_key=settings.openai_api_key)

    if settings.vector_provider == "supabase":
        from supabase import create_client
        from langchain_community.vectorstores import SupabaseVectorStore

        client = create_client(settings.supabase_url, settings.supabase_key)
        vectorstore = SupabaseVectorStore(
            client=client,
            embedding=embeddings,
            table_name=settings.supabase_table,
            query_name=settings.supabase_query_fn,
        )
    elif settings.vector_provider == "pinecone":
        from langchain_pinecone import PineconeVectorStore
        from pinecone import Pinecone

        pinecone = Pinecone(api_key=settings.pinecone_api_key)
        index = pinecone.Index(settings.pinecone_index_name)
        vectorstore = PineconeVectorStore(index=index, embedding=embeddings, namespace=settings.pinecone_namespace)
    else:
        raise ValueError("Unsupported vector provider. Use 'supabase' or 'pinecone'.")

    docs_and_scores = vectorstore.similarity_search_with_relevance_scores(query, k=top_k)
    chunks: List[VectorChunk] = []

    for doc, score in docs_and_scores:
        chunks.append(
            VectorChunk(
                text=doc.page_content,
                score=float(max(0.0, min(1.0, score))),
                source_citation=_normalize_source(doc.metadata),
            )
        )

    return chunks
