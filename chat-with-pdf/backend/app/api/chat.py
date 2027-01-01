from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.services.vector_service import (
    search_chunks,
    get_document_chunks,
)

from app.services.llm_service import (
    generate_answer,
    summarize_document,
)


router = APIRouter(
    prefix="/chat",
    tags=["Chat"]
)


# Request Schema
class ChatRequest(BaseModel):
    document_id: str = Field(min_length=1)
    question: str = Field(min_length=1)


# Source Schema
class SourceReference(BaseModel):
    page: int
    text: str


# Response Schema
class ChatResponse(BaseModel):
    answer: str
    document_id: str
    sources: list[SourceReference]


@router.post("/ask", response_model=ChatResponse)
def ask_question(request: ChatRequest):

    question = request.question.strip()

    # Validate question
    if not question:
        raise HTTPException(
            status_code=400,
            detail="Question cannot be empty"
        )

    # Detect summarization requests
    summary_keywords = [
        "summarize",
        "summary",
        "summarise",
        "overview",
    ]

    is_summary_request = any(
        keyword in question.lower()
        for keyword in summary_keywords
    )

    # -----------------------------------
    # Full Document Summarization
    # -----------------------------------
    if is_summary_request:

        chunks = get_document_chunks(
            request.document_id
        )

        if not chunks:
            raise HTTPException(
                status_code=404,
                detail="No indexed content found for this document"
            )

        try:
            answer = summarize_document(chunks)

        except Exception as exc:
            raise HTTPException(
                status_code=503,
                detail="Document summarization failed"
            ) from exc

        return ChatResponse(
            answer=answer,
            document_id=request.document_id,
            sources=[],
        )

    # -----------------------------------
    # Normal RAG Question Answering
    # -----------------------------------

    retrieved_chunks = search_chunks(
        document_id=request.document_id,
        question=question,
        top_k=3,
    )

    if not retrieved_chunks:
        raise HTTPException(
            status_code=404,
            detail="No indexed PDF content found for this document"
        )

    # Build context for Ollama
    context = "\n\n".join(
        f"[Page {chunk['page']}]\n{chunk['text']}"
        for chunk in retrieved_chunks
    )

    try:
        answer = generate_answer(
            question=question,
            context=context,
        )

    except Exception as exc:
        raise HTTPException(
            status_code=503,
            detail="AI model is currently unavailable"
        ) from exc

    # Candidate source references
    sources = [
        SourceReference(
            page=chunk["page"],
            text=chunk["text"],
        )
        for chunk in retrieved_chunks
    ]

    return ChatResponse(
        answer=answer,
        document_id=request.document_id,
        sources=sources,
    )