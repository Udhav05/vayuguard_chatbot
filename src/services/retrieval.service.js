import { readFile } from "node:fs/promises";
import { embedText } from "./embedding.service.js";
import { STOP_WORDS, ALIASES } from "../config/keywords.config.js";

const KNOWLEDGE_PATH = "data/knowledge.json";
const BONUS_CAP = 0.30;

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

// 1. Clean the question into keywords (aliases, no stop words, no punctuation)
function extractKeywords(question) {
  let text = question.toLowerCase();

  for (const [phrase, official] of Object.entries(ALIASES)) {
    text = text.replaceAll(phrase, official);
  }

  return text
    .split(/\s+/)
    .map((w) => w.replace(/[?.,!]/g, ""))
    .filter((w) => !STOP_WORDS.has(w) && w.length > 2);
}

// 2. Rare words weigh more: weight = 1 + log(total / chunksContainingWord)
function buildWeights(keywords, records) {
  const total = records.length;
  const weights = {};

  for (const word of keywords) {
    const count = records.filter(
      (r) => (r.title ?? "").toLowerCase().includes(word) || r.text.toLowerCase().includes(word)
    ).length;

    if (count > 0) weights[word] = 1 + Math.log(total / count);
  }

  return weights;
}

// 3. Bonus for one record, using the weights
function keywordScore(keywords, weights, record) {
  const title = (record.title ?? "").toLowerCase();
  const body = record.text.toLowerCase();

  let bonus = 0;
  for (const word of keywords) {
    const weight = weights[word];
    if (!weight) continue;

    if (title.includes(word)) bonus += 0.05 * weight;
    else if (body.includes(word)) bonus += 0.025 * weight;
  }

  return Math.min(bonus, BONUS_CAP);
}

export async function retrieve(question, k = 3, knowledgePath = KNOWLEDGE_PATH) {
  const text = await readFile(knowledgePath, "utf-8");
  const records = JSON.parse(text);

  const queryVector = await embedText("search_query: " + question);

  const keywords = extractKeywords(question);
  const weights = buildWeights(keywords, records);

  const scored = records.map((r) => ({
    ...r,
    score: cosineSimilarity(queryVector, r.embedding) + keywordScore(keywords, weights, r),
  }));

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, k);
}