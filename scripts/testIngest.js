import { ingestPdf } from "../src/services/ingestion.service.js";

console.time("ingest");
const records = await ingestPdf(process.argv[2], process.argv[3]);
console.timeEnd("ingest");
console.log("Records saved:", records.length);
console.log("First record:", records[0].pageNumber, records[0].text.slice(0, 40), records[0].embedding.length);