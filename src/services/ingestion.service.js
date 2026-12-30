import { readFile, writeFile, mkdir, rename } from "node:fs/promises";
import path from "node:path";
import { extractPdf } from "./pdfExtraction.service.js";
import { chunkPages } from "./chunking.service.js";
import { embedText } from "./embedding.service.js";
import { removeRepeatedLines } from "./cleaning.service.js";

const OUTPUT_PATH = "data/knowledge.json";

async function readRecords(outputPath) {
  try {
    return JSON.parse(await readFile(outputPath, "utf-8"));
  } catch {
    return []; 
  }
}

async function writeRecords(records, outputPath) {
  await mkdir(path.dirname(outputPath), { recursive: true });
  const tmpPath = outputPath + ".tmp";
  await writeFile(tmpPath, JSON.stringify(records), "utf-8");
  await rename(tmpPath, outputPath); 
}

export async function ingestPdf(filePath, documentId, outputPath = OUTPUT_PATH) {
  const pages = await extractPdf(filePath);
  const cleaned = removeRepeatedLines(pages);
  const chunks = chunkPages(cleaned);
  const fileName = path.basename(filePath);
  const records = [];

  for (const chunk of chunks) {
    const vector = await embedText("search_document: " + chunk.title + "\n" + chunk.text);
    records.push({ ...chunk, documentId, fileName, embedding: vector });
  }

  const existing = await readRecords(outputPath);
  await writeRecords([...existing, ...records], outputPath);
  return records;
}

export async function removeDocument(documentId, outputPath = OUTPUT_PATH) {
  const records = await readRecords(outputPath);
  const kept = records.filter((r) => r.documentId !== documentId);
  await writeRecords(kept, outputPath);
  return records.length - kept.length;
}