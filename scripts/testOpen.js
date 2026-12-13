import { openDocument, buildPageText } from "../src/services/pdfExtraction.service.js";

const doc = await openDocument(process.argv[2]);
console.log("Pages", doc.numPages);

const page = await doc.getPage(12);
const content = await page.getTextContent();
console.log("Text in one page", content.items.length);
console.log(content.items.slice(0,5));
console.log(buildPageText(content.items));