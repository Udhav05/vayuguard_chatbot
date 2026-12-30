import { answerQuestion } from "../src/services/answer.service.js";

const KNOWLEDGE = "data/knowledge.json";
const TEST = "data/test.json";

const rows = [
  { q: "What does the STP-KMNO4 filter remove?", file: KNOWLEDGE, expected: [32] },
  { q: "Is the system washable and reusable?", file: KNOWLEDGE, expected: [2] },
  { q: "Where can I use the Plasm-Ion wearable purifier?", file: KNOWLEDGE, expected: [26] },
  { q: "What is the airflow of the Hybrid Central Air Cleaner?", file: KNOWLEDGE, expected: [3] },
  { q: "How often should I replace the filter?", file: TEST, expected: [2] },
  { q: "Are filters covered by the warranty?", file: TEST, expected: [3] },
  { q: "How do I install the Plasm-Ion unit?", file: KNOWLEDGE, expected: "refuse" },
  { q: "What is the capital of France?", file: KNOWLEDGE, expected: "refuse" },
  { q: "Who are you?", file: KNOWLEDGE, expected: "refuse" },
  { q: "When did the world war begin?", file: KNOWLEDGE, expected: "refuse" },
  { q: "What is the price of the Hybrid Central Air Cleaner?", file: KNOWLEDGE, expected: "refuse" },

  // Uploaded document: REPLACE the question and page after checking Vayu-FXA.pdf
{ q: "What is the airflow of the Vayu-X-FA fresh air treatment unit?", file: KNOWLEDGE, expected: [1] },
];

function isRefusal(result) {
  return result.answer.toLowerCase().includes("couldn't find that") && result.sources.length === 0;
}

function check(row, result) {
  if (row.expected === "refuse") return isRefusal(result);
  if (isRefusal(result)) return false;
  return result.sources.length > 0 && result.sources.every((p) => row.expected.includes(p));
}

let passed = 0;

for (const row of rows) {
  try {
    const result = await answerQuestion(row.q, row.file);
    const ok = check(row, result);
    if (ok) passed++;
    console.log(ok ? "PASS" : "FAIL", "|", row.q);
    if (!ok) {
      console.log("   expected:", row.expected);
      console.log("   got sources:", result.sources, "| answer:", result.answer.slice(0, 100));
    }
  } catch (err) {
    console.log("ERROR |", row.q, "|", err.message);
  }
}

console.log(`\npassed ${passed} of ${rows.length}`);