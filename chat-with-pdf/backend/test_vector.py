from pathlib import Path

from app.services.pdf_service import extract_pdf_text
from app.services.chunk_service import split_text_into_chunks
from app.services.vector_service import store_chunks, search_chunks


UPLOAD_DIR = Path(__file__).resolve().parent / "uploads"

pdf_files = list(UPLOAD_DIR.glob("*.pdf"))

if not pdf_files:
    print("No PDFs found.")
else:
    pdf_path = pdf_files[0]
    document_id = pdf_path.stem

    pages = extract_pdf_text(str(pdf_path))
    chunks = split_text_into_chunks(pages)

    stored = store_chunks(document_id, chunks)

    print(f"Stored chunks: {stored}")

    question = "What is this document about?"

    results = search_chunks(document_id, question)

    for result in results:
        print("\nPage:", result["page"])
        print("Distance:", result["distance"])
        print("Text:", result["text"][:300])
