import { retrieve } from "./retrieval.service.js";

const MIN_SCORE = 0.60;
const CHAT_MODEL = "llama3";
const CHAT_URL = "http://localhost:11434/api/chat";

const SYSTEM_MESSAGE = `Answer ONLY using the context below. If the context does not contain the answer, reply exactly: "I couldn't find that in the catalogue." Do not guess numbers. Mention the page number you used.`;

export async function answerQuestion(question, knowledgePath) {
  const results = await retrieve(question, 3, knowledgePath);

  if (results[0].score < MIN_SCORE) {
    return { answer: "I couldn't find that in the catalogue.", sources: [] };
  }

  const context = results
    .map((r) => "[Page " + r.pageNumber + "] " + r.text)
    .join("\n\n");

  const userMessage = "Context:\n" + context + "\n\nQuestion: " + question;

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
    }),
  });

  if (!response.ok) {
    throw new Error("Ollama chat failed: " + response.status);
  }

  const data = await response.json();
  const sources = [...new Set(results.map((r) => r.pageNumber))];
  return { answer: data.message.content, sources };
}