- What it is: RAG chatbot for VayuGuard, answers only from verified documents
- Stack: Node.js, pdfjs-dist, Ollama (nomic-embed-text, llama3)
- Setup: npm install, ollama pull nomic-embed-text, ollama pull llama3
- How to run:
    node scripts/testIngest.js "<pdf path>" "data/knowledge.json"
    node scripts/ask.js "<question>" "data/knowledge.json"
- Pipeline: extract -> clean -> chunk -> embed -> store -> retrieve -> answer
- Known limitations: no overlap, one fixed threshold (0.60), multi-column pages
  merge, no hybrid search yet
- Roadmap: hybrid search, Express /api/chat, memory, admin approval, worker/queue