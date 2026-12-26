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
    created_at    TEXT DEFAULT CURRENT_TIMESTAMP,
    doc_type      TEXT,
    version       TEXT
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




conn.execute("""
CREATE TABLE products (
    id     INTEGER PRIMARY KEY,
    name   TEXT NOT NULL UNIQUE,
    series TEXT
)
""")

conn.execute("""
CREATE TABLE document_products (
    document_id INTEGER NOT NULL,
    product_id  INTEGER NOT NULL,
    PRIMARY KEY (document_id, product_id),
    FOREIGN KEY (document_id) REFERENCES documents(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id)  REFERENCES products(id)  ON DELETE CASCADE
)
""")

conn.execute("""
CREATE TABLE specs (
    id           INTEGER PRIMARY KEY,
    document_id  INTEGER NOT NULL,
    product_id   INTEGER NOT NULL,
    page_number  INTEGER NOT NULL,
    spec_name    TEXT NOT NULL,
    value_text   TEXT,
    value_number REAL,
    unit         TEXT,
    FOREIGN KEY (document_id) REFERENCES documents(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id)  REFERENCES products(id)  ON DELETE CASCADE
    """

)

SPEC_ALIASES = {
    "cadr": "cadr",
    "clean air delivery rate": "cadr",
    "noise": "noise_level",
    "noise level": "noise_level",
    "power": "power_consumption",
    "power consumption": "power_consumption",
}

def normalize_spec_name(raw):
    key = raw.strip().lower()
    return SPEC_ALIASES.get(key, key)

conn.commit()
conn.close()

print("table created")