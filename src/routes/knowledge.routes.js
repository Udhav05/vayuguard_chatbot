
import express from "express";

import upload from "../middleware/upload.middleware.js";
import { uploadDocument, getStatus } from "../controllers/knowledge.controller.js";




const router = express.Router();
router.get("/documents/:id", getStatus);

router.post(
    "/upload",
    upload.single("document"),
    uploadDocument
);

export default router;
