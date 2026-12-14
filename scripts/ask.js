import { answerQuestion } from "../src/services/answer.service.js";

const result = await answerQuestion(process.argv[2], process.argv[3]);
console.log("Answer:", result.answer);
console.log("Sources (pages):", result.sources);