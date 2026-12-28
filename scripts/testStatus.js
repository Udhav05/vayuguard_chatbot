import { createDocument, setStatus, getDocument } from "../src/services/documentStatus.service.js";

const doc = createDocument("a.pdf");
console.log(getDocument(doc.id));

setStatus(doc.id, "ready");
console.log(getDocument(doc.id));

setStatus(doc.id, "failed", "bad pdf");
console.log(getDocument(doc.id));

console.log(getDocument("doc_missing"));