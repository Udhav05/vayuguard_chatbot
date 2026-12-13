import { extractPdf } from "../src/services/pdfExtraction.service.js";
import { chunkPages } from "../src/services/chunking.service.js";

const pages = await extractPdf(process.argv[2]);
const chunks = chunkPages(pages);

console.log("Total chunks:", chunks.length);
console.log("Page 2 chunks:", chunks.filter((c) => c.pageNumber === 2).length);
console.log("Longest chunk:", Math.max(...chunks.map((c) => c.text.length)));