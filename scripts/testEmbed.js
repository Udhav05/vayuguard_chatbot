import { embedText } from "../src/services/embedding.service.js";

const vector = await embedText("search_document: HCAC filters dust and smoke");
console.log("Length:", vector.length);
console.log(vector.slice(0, 5));