import { writeFile, mkdir } from "node:fs/promises";
import { extractPdf } from "./pdfExtraction.service.js";
import { chunkPages } from "./chunking.service.js";
import { embedText } from "./embedding.service.js";
import { removeRepeatedLines } from "./cleaning.service.js";

const OUTPUT_PATH = "data/knowledge.json";

export async function ingestPdf(filePath , outputpath = OUTPUT_PATH) {
  const pages = await extractPdf(filePath);
  const cleaned = removeRepeatedLines(pages);
  const chunks = chunkPages(cleaned);
  const records = [];

  for (const chunk of chunks) {
    const vector = await embedText("search_document: " + chunk.title + "\n" + chunk.text);
    records.push({ ...chunk, embedding: vector });
  }

  await mkdir("data", { recursive: true });
  await writeFile(outputpath, JSON.stringify(records), "utf-8");
  return records;
}