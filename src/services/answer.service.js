import { retrieve } from "./retrieval.service.js";

const MIN_SCORE = 0.60;
const CHAT_MODEL = "llama3.2:3b";
const CHAT_URL = "http://localhost:11434/api/chat";

const REFUSAL = "I couldn't find that in the catalogue. Please contact the VayuGuard support team for help.";

const SYSTEM_MESSAGE = `Answer ONLY using the context below. If the context does not contain the answer, reply exactly: "I couldn't find that in the catalogue." Do not guess numbers. Mention the page number you used.`;

// Pages the model named in its answer, kept only if they were really retrieved
function citedPages(answer, results) {
  const retrieved = new Set(results.map((r) => r.pageNumber));
  const found = [...answer.matchAll(/page\s*\[?\s*(\d+)/gi)].map((m) => Number(m[1]));
  return [...new Set(found.filter((p) => retrieved.has(p)))];
}

export async function answerQuestion(question, knowledgePath) {
  const results = await retrieve(question, 3, knowledgePath);

  // 1. Gate: nothing relevant found, so the LLM is never called
  if (results.length === 0 || results[0].score < MIN_SCORE) {
    return { answer: REFUSAL, sources: [] };
  }

  // 2. Context from the retrieved chunks
  const context = results
    .map((r) => "[Page " + r.pageNumber + "] " + r.text)
    .join("\n\n");

  const userMessage = "Context:\n" + context + "\n\nQuestion: " + question;

  // 3. Ask the model
  const response = await fetch(CHAT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: CHAT_MODEL,
      messages: [
        { role: "system", content: SYSTEM_MESSAGE },
        { role: "user", content: userMessage },
      ],
      stream: false,
      keep_alive: "30m",
      options: { temperature: 0 },
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error("Ollama chat failed: " + response.status + " " + detail);
  }

  const data = await response.json();
  const answer = data.message.content;

  // 4. A refusal from the model must not show sources
  if (answer.toLowerCase().includes("couldn't find that")) {
    return { answer: REFUSAL, sources: [] };
  }

  // 5. Cite the page(s) the model named; fall back to the top chunk
  const named = citedPages(answer, results);
  const sources = named.length > 0 ? named : [results[0].pageNumber];

  return { answer, sources };
}