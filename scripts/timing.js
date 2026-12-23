import { retrieve } from "../src/services/retrieval.service.js";
import { answerQuestion } from "../src/services/answer.service.js";

const q = process.argv[2];
const path = process.argv[3];

console.time("retrieve (read file + embed + search)");
await retrieve(q, 3, path);
console.timeEnd("retrieve (read file + embed + search)");

console.time("full answer (retrieve + llama3)");
await answerQuestion(q, path);
console.timeEnd("full answer (retrieve + llama3)");