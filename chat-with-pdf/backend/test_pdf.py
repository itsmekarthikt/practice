from pathlib import Path
from app.services.pdf_service import extract_pdf_text

UPLOAD_DIR = Path(__file__).resolve().parent / "uploads"

pdf_files = list(UPLOAD_DIR.glob("*.pdf"))

if not pdf_files:
    print("No uploaded PDFs found.")
else:
    for pdf_path in pdf_files:
        print(f"\nProcessing: {pdf_path.name}")

        pages = extract_pdf_text(str(pdf_path))

        print(f"Pages containing text: {len(pages)}")

        for page in pages[:2]:
            print(f"\nPage {page['page']}:")
            print(page["text"][:500])