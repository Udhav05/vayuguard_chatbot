import { extractPdf } from "../src/services/pdfExtraction.service.js";

const pages = await extractPdf(process.argv[2]);
console.log("Pages extracted:", pages.length);
console.log("Characters per page:", pages.map((p) => p.text.length));