import { extractPdf } from "../src/services/pdfExtraction.service.js";
import { removeRepeatedLines } from "../src/services/cleaning.service.js";
import { chunkPages } from "../src/services/chunking.service.js";
const pages = await extractPdf(process.argv[2]);
const cleaned = removeRepeatedLines(pages);
const chunks = chunkPages(cleaned);

cleaned.forEach((p) => console.log(p.pageNumber, "|", p.text.split("\n").slice(0, 3).join(" ")));
console.log("Total chunks:", chunks.length);