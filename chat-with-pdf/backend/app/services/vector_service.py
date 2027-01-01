from pathlib import Path
import chromadb

from app.services.embedding_service import generate_embeddings


DB_PATH = Path(__file__).resolve().parents[2] / "chroma_db"

client = chromadb.PersistentClient(path=str(DB_PATH))

collection = client.get_or_create_collection(
    name="pdf_chunks",
    embedding_function=None,
)


def store_chunks(document_id: str, chunks: list):
    if not chunks:
        return 0

    texts = [chunk["text"] for chunk in chunks]
    embeddings = generate_embeddings(texts)

    ids = [
        f"{document_id}_chunk_{chunk['chunk_id']}"
        for chunk in chunks
    ]

    metadatas = [
        {
            "document_id": document_id,
            "page": chunk["page"],
            "chunk_id": chunk["chunk_id"],
        }
        for chunk in chunks
    ]

    collection.upsert(
        ids=ids,
        embeddings=embeddings,
        documents=texts,
        metadatas=metadatas,
    )

    return len(chunks)


def search_chunks(document_id: str, question: str, top_k: int = 3):
    if not question.strip():
        return []

    existing = collection.get(
        where={"document_id": document_id},
        include=["metadatas"],
    )

    count = len(existing["ids"])

    if count == 0:
        return []

    question_embedding = generate_embeddings([question])[0]

    results = collection.query(
        query_embeddings=[question_embedding],
        n_results=min(top_k, count),
        where={"document_id": document_id},
        include=["documents", "metadatas", "distances"],
    )

    return [
        {
            "text": text,
            "page": metadata["page"],
            "distance": distance,
        }
        for text, metadata, distance in zip(
            results["documents"][0],
            results["metadatas"][0],
            results["distances"][0],
        )
    ]

def get_document_chunks(document_id: str) -> list:
    """
    Retrieve all indexed chunks belonging to a PDF.
    """

    results = collection.get(
        where={"document_id": document_id},
        include=["documents", "metadatas"],
    )

    chunks = [
        {
            "text": text,
            "page": metadata["page"],
            "chunk_id": metadata["chunk_id"],
        }
        for text, metadata in zip(
            results["documents"],
            results["metadatas"],
        )
    ]

    return sorted(
        chunks,
        key=lambda chunk: (
            chunk["page"],
            chunk["chunk_id"],
        ),
    )