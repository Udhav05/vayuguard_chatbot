import { answerQuestion } from "../services/answer.service.js";

const KNOWLEDGE_PATH = "data/knowledge.json";

export async function chat(req, res) {
  const question = req.body?.question;

  if (typeof question !== "string" || question.trim() === "") {
    return res.status(400).json({ success: false, message: "Question is required" });
  }

  try {
    const result = await answerQuestion(question, KNOWLEDGE_PATH);
    return res.json({ success: true, answer: result.answer, sources: result.sources });
  } catch (err) {
    console.error(err);
    return res.status(503).json({ success: false, message: "Answer service unavailable" });
  }
}