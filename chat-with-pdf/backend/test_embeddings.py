from pathlib import Path

from app.services.pdf_service import extract_pdf_text
from app.services.chunk_service import split_text_into_chunks
from app.services.embedding_service import generate_embeddings


UPLOAD_DIR = Path(__file__).resolve().parent / "uploads"

pdf_files = list(UPLOAD_DIR.glob("*.pdf"))

if not pdf_files:
    print("No PDF files found.")
else:
    for pdf_path in pdf_files:
        print(f"\nProcessing: {pdf_path.name}")

        pages = extract_pdf_text(str(pdf_path))

        chunks = split_text_into_chunks(pages)

        texts = [chunk["text"] for chunk in chunks]

        embeddings = generate_embeddings(texts)

        print(f"Total chunks: {len(chunks)}")
        print(f"Total embeddings: {len(embeddings)}")

        if embeddings:
            print(f"Embedding dimensions: {len(embeddings[0])}")
            print(f"First 5 values: {embeddings[0][:5]}")