from pathlib import Path

from app.services.pdf_service import extract_pdf_text
from app.services.chunk_service import split_text_into_chunks
from app.services.vector_service import store_chunks, search_chunks
from app.services.llm_service import generate_answer


UPLOAD_DIR = Path(__file__).resolve().parent / "uploads"

pdf_files = list(UPLOAD_DIR.glob("*.pdf"))

if not pdf_files:
    print("No PDF files found.")
else:
    pdf_path = pdf_files[0]
    document_id = pdf_path.stem

    pages = extract_pdf_text(str(pdf_path))
    chunks = split_text_into_chunks(pages)

    store_chunks(document_id, chunks)

    question = "What is the job position mentioned in the document?"

    retrieved_chunks = search_chunks(
        document_id=document_id,
        question=question,
        top_k=3,
    )

    context = "\n\n".join(
        chunk["text"] for chunk in retrieved_chunks
    )

    answer = generate_answer(question, context)

    print("\nQuestion:", question)
    print("\nAI Answer:", answer)

    print("\nSources:")
    for chunk in retrieved_chunks:
        print(f"Page {chunk['page']}")