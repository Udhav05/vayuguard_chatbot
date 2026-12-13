import { openDocument } from "../src/services/pdfExtraction.service.js";

const doc = await openDocument(process.argv[2]);
const page = await doc.getPage(2);
const content = await page.getTextContent();

content.items
  .filter((i) => i.str.trim() !== "")
  .forEach((i) =>
    console.log(
      "x:", i.transform[4].toFixed(1),
      "y:", i.transform[5].toFixed(1),
      "|", i.str
    )
  );