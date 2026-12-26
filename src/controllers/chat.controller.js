import { answerQuestion } from "../services/answer.service.js";

export async function chat(req, res) {
  const question = req.body?.question;

  if (typeof question !== "string" || question.trim() === "") {
    return res.status(400).json({ success: false, message: "Question is required" });
  }

  const questions = question.toLowerCase()

  

  try {
    const result = await answerQuestion(question, "data/test.json");
    return res.json({ success: true, answer: result.answer, sources: result.sources });
  } catch (err) {
    console.error(err);
    return res.status(503).json({ success: false, message: "Answer service unavailable" });
  }
}