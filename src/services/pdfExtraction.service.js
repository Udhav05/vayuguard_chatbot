import * as  pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs"
 
import {readFile} from "node:fs/promises"


export async function openDocument(filePath){
    const buffer= await readFile(filePath);
    const data = new Uint8Array(buffer);
    const loadingTask = pdfjsLib.getDocument({data : data});

    return await loadingTask.promise;
}
export async function extractPdf(filePath) {
  const doc = await openDocument(filePath);
  const pages = [];

  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n);
    const content = await page.getTextContent();
    const text = buildPageText(content.items);
    pages.push({ pageNumber: n, text: text });
  }

  return pages;
}


export function buildPageText(items) {
  const pieces = items
    .filter((item) => item.str.trim() !== "")
    .sort((a, b) => b.transform[5] - a.transform[5]);

  
  const lines = [];
  for (const piece of pieces) {
    const lastLine = lines[lines.length - 1];

    if (lastLine && Math.abs(lastLine.y - piece.transform[5]) <= 3) {
      lastLine.pieces.push(piece); 
    } else {
      lines.push({ y: piece.transform[5], pieces: [piece] }); 
    }
  }

  return lines
    .map((line) =>
      line.pieces
        .sort((a, b) => a.transform[4] - b.transform[4])
        .map((p) => p.str)
        .join(" ")
    )
    .join("\n");
}