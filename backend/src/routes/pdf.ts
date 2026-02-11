import { Router, Request, Response } from "express";
import Article from "../models/articleModel";

const PDFDocument = require("pdfkit");
const router = Router();

router.get("/generate-pdf", async (req: Request, res: Response) => {
  try {
    const articles = await Article.find()
      .sort({ publishedAt: -1 })
      .limit(10);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=ai-news-summary.pdf"
    );

    const doc = new PDFDocument({ margin: 50 });
    doc.pipe(res);

    // Title
    doc
      .fontSize(20)
      .text("AI News Summary Report", { align: "center" });

    doc.moveDown(2);

    // Articles
    articles.forEach((article: any, index: number) => {
      doc
        .fontSize(14)
        .text(`${index + 1}. ${article.title}`, {
          underline: true,
        });

      doc.moveDown(0.5);
      doc.fontSize(11).text(`Summary: ${article.summary}`);
      doc.moveDown(0.5);

      doc.text(`Sentiment: ${article.sentiment}`);
      doc.text(
        `Impact: ${
          article.impactTags?.length
            ? article.impactTags.join(", ")
            : "N/A"
        }`
      );
      doc.text(`Source: ${article.source}`);
      doc.moveDown();

      doc
        .moveTo(50, doc.y)
        .lineTo(550, doc.y)
        .stroke();

      doc.moveDown();
    });

    doc.end();
  } catch (err) {
    console.error("PDF ERROR 👉", err);

    if (!res.headersSent) {
      res.status(500).json({
        message: "Failed to generate PDF",
        error: String(err),
      });
    }
  }
});

export default router;
