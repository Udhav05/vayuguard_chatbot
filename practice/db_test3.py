import sqlite3

conn = sqlite3.connect("vayuguard.db")
conn.execute("PRAGMA foreign_keys = ON")

query = """
SELECT d.file_name
FROM documents d
JOIN document_products dp ON dp.document_id = d.id
JOIN products p ON p.id = dp.product_id
WHERE p.name = ?
"""

conn.execute("DELETE FROM documents WHERE file_name = 'manual.pdf'")

print("VG-200:", conn.execute(query, ("VG-200",)).fetchall())
print("products left:", conn.execute("SELECT COUNT(*) FROM products").fetchone()[0])
print("links left:", conn.execute("SELECT COUNT(*) FROM document_products").fetchone()[0])

conn.commit()
conn.close()