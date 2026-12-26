import { readFile } from "node:fs/promises";
import { embedText } from "./embedding.service.js";
import { STOP_WORDS, ALIASES } from "../config/keywords.config.js";

const KNOWLEDGE_PATH = "data/knowledge.json";



export function cosineSimilarity(a, b) {
  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }

  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

function keywordScore(question, record) {
  let text = question.toLowerCase();

  for (const [phrase, official] of Object.entries(ALIASES)) {
    text = text.replaceAll(phrase, official);
  }

  const words = text
    .split(/\s+/)
    .map((w) => w.replace(/[?.,!]/g, ""))
    .filter((w) => !STOP_WORDS.has(w) && w.length > 2);

  const title = (record.title ?? "").toLowerCase();
  const body = record.text.toLowerCase();

  let bonus = 0;
  for (const word of words) {
    if (title.includes(word)) bonus += 0.10;
    else if (body.includes(word)) bonus += 0.05;
  }

  return Math.min(bonus, 0.20);
}

export async function retrieve(question, k=3, knowledegepath = KNOWLEDGE_PATH){
   const text = await readFile( knowledegepath, "utf-8");

   const records = JSON.parse(text);
   const queryVector = await embedText("search_query: " + question)
   const scored = records.map((r) => ({...r, score: cosineSimilarity(queryVector, r.embedding) + keywordScore(question, r), }))



scored.sort((a,b) => b.score - a.score)

return scored.slice(0, k);
}