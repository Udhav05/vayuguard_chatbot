import sqlite3

conn = sqlite3.connect("vayuguard.db")
conn.execute("PRAGMA foreign_keys = ON")


cur = conn.execute("INSERT INTO products (name) VALUES (?)", ("VG-200",))
vg200_id = cur.lastrowid

cur = conn.execute("INSERT INTO products (name) VALUES (?)", ("HCAC-A-AHU",))
hcac_id = cur.lastrowid

doc_sql = "INSERT INTO documents (file_name, file_path, file_hash) VALUES (?, ?, ?)"

cur = conn.execute(doc_sql, ("catalogue.pdf", "uploads/catalogue.pdf", "hash_catalogue"))
catalogue_id = cur.lastrowid

cur = conn.execute(doc_sql, ("manual.pdf", "uploads/manual.pdf", "hash_manual"))
manual_id = cur.lastrowid

link_sql = "INSERT INTO document_products (document_id, product_id) VALUES (?, ?)"
conn.execute(link_sql, (catalogue_id, vg200_id))
conn.execute(link_sql, (catalogue_id, hcac_id))
conn.execute(link_sql, (manual_id, vg200_id))

query = """
SELECT d.file_name
FROM documents d
JOIN document_products dp ON dp.document_id = d.id
JOIN products p ON p.id = dp.product_id
WHERE p.name = ?
"""

print("VG-200:", conn.execute(query, ("VG-200",)).fetchall())
print("HCAC-A-AHU:", conn.execute(query, ("HCAC-A-AHU",)).fetchall())

conn.commit()
conn.close()