from pathlib import Path

from app.services.pdf_service import extract_pdf_text
from app.services.chunk_service import split_text_into_chunks


UPLOAD_DIR = Path(__file__).resolve().parent / "uploads"

pdf_files = list(UPLOAD_DIR.glob("*.pdf"))

if not pdf_files:
    print("No PDF files found.")
else:
    for pdf_path in pdf_files:
        print(f"\nProcessing: {pdf_path.name}")

        pages = extract_pdf_text(str(pdf_path))

        chunks = split_text_into_chunks(
            pages,
            chunk_size=500,
            chunk_overlap=100,
        )

        print(f"Total chunks: {len(chunks)}")

        for chunk in chunks[:3]:
            print("\n------------------------")
            print(f"Chunk ID: {chunk['chunk_id']}")
            print(f"Page: {chunk['page']}")
            print(f"Text: {chunk['text'][:200]}")