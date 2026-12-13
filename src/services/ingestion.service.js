import { writeFile, mkdir } from "node:fs/promises";
import { extractPdf } from "./pdfExtraction.service.js";
import { chunkPages } from "./chunking.service.js";
import { embedText } from "./embedding.service.js";

const OUTPUT_PATH = "data/knowledge.json";

export async function ingestPdf(filePath)  {

const pages = await extractPdf(filePath);
const chunks = chunkPages(pages);
const records = [];



for (const chunk of chunks) {
  const vector = await embedText("search_document: " + chunk.text);
  records.push({ ...chunk, embedding: vector });
}


await mkdir("data", { recursive: true })
await writeFile(OUTPUT_PATH, JSON.stringify(records), "utf-8")
return records;
}