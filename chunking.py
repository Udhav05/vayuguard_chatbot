def chunk_pages(pages):
    chunks = []

    for page in pages:
        lines = page["text"].split("\n")
        index = 0
        current = ""

        for line in lines:
            if current != "" and len(current) + len(line) > 500:
                chunks.append({"pageNumber": page["pageNumber"], "chunkIndex": index, "text": current})
                index += 1
                current = ""
            current = current + "\n" + line if current else line

        if current != "":
            chunks.append({"pageNumber": page["pageNumber"], "chunkIndex": index, "text": current})

    return chunks



pages = [
    {"pageNumber": 1, "text": "Line one\nLine two\nLine three"},
    {"pageNumber": 2, "text": ("x" * 300) + "\n" + ("y" * 300) + "\n" + ("z" * 100)},
]

for chunk in chunk_pages(pages):
    print(chunk["pageNumber"], chunk["chunkIndex"], len(chunk["text"])) 