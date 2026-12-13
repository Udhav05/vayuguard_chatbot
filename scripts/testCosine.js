import { cosineSimilarity } from "../src/services/retrieval.service.js";

console.log(cosineSimilarity([1, 2, 3], [1, 2, 3])); 
console.log(cosineSimilarity([1, 0], [0, 1]));       