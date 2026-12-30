import { createDocument, setStatus, getDocument } from "../services/documentStatus.service.js";
import { ingestPdf } from "../services/ingestion.service.js";

export const uploadDocument = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: "Please upload a document" });
  }

  const doc = createDocument(req.file.originalname);

  res.status(202).json({
    success: true,
    documentId: doc.id,
    fileName: doc.fileName,
    status: doc.status,
  });


  ingestPdf(req.file.path, doc.id)
    .then(() => setStatus(doc.id, "ready"))
    .catch((err) => {
      console.error(err);
      setStatus(doc.id, "failed", err.message);
    });
};

export const getStatus = (req, res) => {
  const doc = getDocument(req.params.id);

  if (!doc) {
    return res.status(404).json({ success: false, message: "Document not found" });
  }

  return res.json({ success: true, ...doc });
};