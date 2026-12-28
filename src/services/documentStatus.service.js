import { randomUUID } from "node:crypto";

const documents = new Map();          

export function createDocument(fileName) {
const id = "doc_" + randomUUID(); 
    documents.set(id, { id, fileName, status: "processing" });
     return documents.get(id)

}

export function setStatus(id, status, error) {
const doc = documents.get(id); 
if (doc) {
     doc.status = status; doc.error = error ?? null }
}

export function getDocument(id) {
  return documents.get(id)
}