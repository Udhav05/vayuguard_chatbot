import { retrieve } from "../src/services/retrieval.service.js";

const question = process.argv[2];
const targetPage = Number(process.argv[3]);

const results = await retrieve(question, 50, "data/knowledge.json");
console.log("results returned:", results.length);

const index = results.findIndex((r) => r.pageNumber === targetPage);

if (index === -1) {
  console.log("page", targetPage, "not found in the top 50");
} else {
  console.log("page", targetPage, "is rank", index + 1, "with score", results[index].score.toFixed(3));
}