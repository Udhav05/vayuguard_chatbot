import sqlite3

conn = sqlite3.connect("vayuguard.db")
conn.execute("PRAGMA foreign_keys = ON")
cur = conn.execute(
    "INSERT INTO documents (file_name, file_path, file_hash) VALUES (?, ?, ?)",
    ("a.pdf", "uploads/a.pdf", "hash1"),
)
doc_id = cur.lastrowid

sql = "INSERT INTO chunks (document_id, page_number, chunk_index, title, text, embedding) VALUES (?, ?, ?, ?, ?, ?)"
conn.execute(sql, (doc_id, 1, 0, "Title", "First chunk text", "[]"))
conn.execute(sql, (doc_id, 1, 1, "Title", "Second chunk text", "[]"))

count = conn.execute("SELECT COUNT(*) FROM chunks").fetchone()[0]
print("before delete:", count)

conn.execute("DELETE FROM documents WHERE id = ?", (doc_id,))

count = conn.execute("SELECT COUNT(*) FROM chunks").fetchone()[0]
print("after delete:", count)

conn.commit()
conn.close()