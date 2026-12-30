import { readFile } from "node:fs/promises";
import { ingestPdf, removeDocument } from "../src/services/ingestion.service.js";

const out = "data/scratch.json";

async function count() {
  return JSON.parse(await readFile(out, "utf-8")).length;
}

const first = await ingestPdf("uploads/VG.pdf", "doc_test", out);
console.log("added:", first.length, "| file now has:", await count());

await ingestPdf("uploads/VG.pdf", "doc_test2", out);
console.log("after second ingest, file has:", await count());

console.log("removed doc_test:", await removeDocument("doc_test", out));
console.log("file now has:", await count());