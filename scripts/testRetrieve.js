import { retrieve } from "../src/services/retrieval.service.js";

const results = await retrieve(process.argv[2], 3, process.argv[3]);
for (const r of results) {
  console.log(r.score.toFixed(3), "page", r.pageNumber, "|", r.text.slice(0, 80).replace(/\n/g, " "));
}