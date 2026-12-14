import { readFile } from "node:fs/promises";
import { embedText } from "./embedding.service.js";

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



export async function retrieve(question, k=3, knowledegepath = KNOWLEDGE_PATH){
   const text = await readFile( knowledegepath, "utf-8");

   const records = JSON.parse(text);
   const queryVector = await embedText("search_query: " + question)
   const scored = records.map((r) => ({...r, score : cosineSimilarity(queryVector, r.embedding) }))



scored.sort((a,b) => b.score - a.score)
return scored.slice(0, k=3)
}