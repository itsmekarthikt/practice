def split_text_into_chunks(
    pages: list,
    chunk_size: int = 500,
    chunk_overlap: int = 100,
) -> list:
    """
    Split extracted PDF pages into overlapping text chunks.

    Each chunk contains:
    - page number
    - chunk index
    - text
    """

    if chunk_size <= 0:
        raise ValueError("chunk_size must be greater than zero")

    if chunk_overlap < 0 or chunk_overlap >= chunk_size:
        raise ValueError(
            "chunk_overlap must be >= 0 and less than chunk_size"
        )

    chunks = []
    chunk_index = 0

    for page in pages:
        page_number = page["page"]
        text = page["text"].strip()

        if not text:
            continue

        start = 0

        while start < len(text):
            end = min(start + chunk_size, len(text))

            chunk_text = text[start:end].strip()

            if chunk_text:
                chunks.append({
                    "chunk_id": chunk_index,
                    "page": page_number,
                    "text": chunk_text,
                })

                chunk_index += 1

            if end == len(text):
                break

            start = end - chunk_overlap

    return chunks