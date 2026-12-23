import sqlite3
conn = sqlite3.connect("vayuguard.db")
conn.execute("PRAGMA foreign_keys = ON")
conn.execute("""
CREATE TABLE documents (
    id            INTEGER PRIMARY KEY,
    file_name     TEXT NOT NULL,
    file_path     TEXT NOT NULL,
    file_hash     TEXT NOT NULL UNIQUE,
    uploaded_by   TEXT,
    status        TEXT NOT NULL DEFAULT 'uploaded',
    error_message TEXT,
    created_at    TEXT DEFAULT CURRENT_TIMESTAMP
)
""")


conn.execute(""" 
    CREATE TABLE chunks (
     id          INTEGER PRIMARY KEY,
    document_id INTEGER NOT NULL,
    page_number INTEGER NOT NULL,
    chunk_index INTEGER NOT NULL,
    title       TEXT,
    text        TEXT NOT NULL,
    embedding   TEXT NOT NULL,
    FOREIGN KEY (document_id) REFERENCES documents(id) ON DELETE CASCADE
    )
    """)

conn.commit()
conn.close()

print("table created")