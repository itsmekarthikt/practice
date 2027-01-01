from fastapi import APIRouter, UploadFile, File, HTTPException
from pathlib import Path
from uuid import uuid4

from app.services.pdf_service import extract_pdf_text
from app.services.chunk_service import split_text_into_chunks
from app.services.vector_service import store_chunks

router = APIRouter(prefix="/documents", tags=["Documents"])

UPLOAD_DIR = Path(__file__).resolve().parents[2] / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

MAX_FILE_SIZE = 50 * 1024 * 1024


@router.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):

    if not file.filename or not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed"
        )

    file_content = await file.read(MAX_FILE_SIZE + 1)

    if len(file_content) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="PDF file size exceeds 50 MB"
        )

    if not file_content.startswith(b"%PDF-"):
        raise HTTPException(
            status_code=400,
            detail="Invalid PDF file"
        )

    document_id = str(uuid4())
    file_path = UPLOAD_DIR / f"{document_id}.pdf"

    try:
        # Save PDF
        file_path.write_bytes(file_content)

        # Extract text
        pages = extract_pdf_text(str(file_path))

        if not pages:
            raise HTTPException(
                status_code=422,
                detail="No extractable text found in PDF"
            )

        # Split into chunks
        chunks = split_text_into_chunks(pages)

        # Generate embeddings and store in ChromaDB
        stored_count = store_chunks(document_id, chunks)

    except HTTPException:
        file_path.unlink(missing_ok=True)
        raise

    except Exception as exc:
        file_path.unlink(missing_ok=True)

        raise HTTPException(
            status_code=500,
            detail="PDF processing failed"
        ) from exc

    finally:
        await file.close()

    return {
        "message": "PDF uploaded and indexed successfully",
        "document_id": document_id,
        "filename": file.filename,
        "size": len(file_content),
        "pages_with_text": len(pages),
        "chunks_stored": stored_count,
    }