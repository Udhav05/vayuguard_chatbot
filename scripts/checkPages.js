import { readFile } from "node:fs/promises";

const records = JSON.parse(await readFile("data/knowledge.json", "utf-8"));

console.log("total chunks:", records.length);
console.log("pages present:", [...new Set(records.map((r) => r.pageNumber))].join(", "));
console.log("type of pageNumber:", typeof records[0].pageNumber);

const p32 = records.filter((r) => r.pageNumber === 32);
console.log("chunks on page 32:", p32.length);
if (p32.length > 0) console.log(p32[0].title, "|", p32[0].text.slice(0, 120));