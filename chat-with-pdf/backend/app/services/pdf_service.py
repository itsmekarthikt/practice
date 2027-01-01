from pathlib import Path
import pymupdf


def extract_pdf_text(file_path: str) -> list:
    """
    Extract text from each page of a PDF.
    """

    path = Path(file_path)

    if not path.exists():
        raise FileNotFoundError(f"PDF not found: {file_path}")

    extracted_pages = []

    with pymupdf.open(path) as document:
        for page_index, page in enumerate(document):
            text = page.get_text("text").strip()

            if text:
                extracted_pages.append({
                    "page": page_index + 1,
                    "text": text,
                })

    return extracted_pages