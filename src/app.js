
import express from "express";
import cors from "cors";
import knowledgeRoutes from "./routes/knowledge.routes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/knowledge", knowledgeRoutes);

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "VayuGuard RAG Backend is running!"
    });
});

export default app;
