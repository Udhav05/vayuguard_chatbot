import { retrieve } from "./retrieval.service.js";

const MIN_SCORE = 0.60;
const CHAT_MODEL = "llama3.2:3b";
const CHAT_URL = "http://localhost:11434/api/chat";
const CITATION_MARGIN = 0.05;

const SYSTEM_MESSAGE = `Answer ONLY using the context below. If the context does not contain the answer, reply exactly: "I couldn't find that in the catalogue." Do not guess numbers. Mention the page number you used.`;

export async function answerQuestion(question, knowledgePath) {
  const results = await retrieve(question, 3, knowledgePath);

  if (results.length === 0 || results[0].score < MIN_SCORE) {
    return { answer: "I couldn't find that in the catalogue.", sources: [] };
  }

  const top = results[0].score;
  const relevant = results.filter((r) => r.score >= top - CITATION_MARGIN);

  const context = results
    .map((r) => "[Page " + r.pageNumber + "] " + r.text)
    .join("\n\n");

  const userMessage = "Context:\n" + context + "\n\nQuestion: " + question;
  console.log("CONTEXT:\n", context);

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

  if (answer.toLowerCase().includes("couldn't find that")) {
    return { answer, sources: [] };
  }
  const sources = [results[0].pageNumber];
  return { answer, sources };
}