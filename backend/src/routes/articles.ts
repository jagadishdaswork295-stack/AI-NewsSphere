import { Router, Request, Response } from "express";
import Article from "../models/articleModel";

const router = Router();

/**
 * GET /api/articles
 * Query params:
 *  - q (keyword search)
 *  - sentiment
 *  - impactTag
 *  - page (default: 1)
 *  - limit (default: 10)
 */
router.get("/articles", async (req: Request, res: Response) => {
  try {
    const {
      q,
      sentiment,
      impactTag,
      page = "1",
      limit = "10",
    } = req.query;

    const filter: any = {};

    // 🔍 Keyword search (title + summary)
    if (q && typeof q === "string") {
      filter.$or = [
        { title: { $regex: q, $options: "i" } },
        { summary: { $regex: q, $options: "i" } },
      ];
    }

    // 😊 Sentiment filter
    if (sentiment && typeof sentiment === "string") {
      filter.sentiment = sentiment;
    }

    // 🌍 Societal impact filter
    if (impactTag && typeof impactTag === "string") {
      filter.impactTags = { $in: [impactTag] };
    }

    // 📄 Pagination logic
    const pageNumber = Math.max(parseInt(page as string, 10), 1);
    const pageSize = Math.max(parseInt(limit as string, 10), 1);
    const skip = (pageNumber - 1) * pageSize;

    const totalArticles = await Article.countDocuments(filter);

    const articles = await Article.find(filter)
      .sort({ publishedAt: -1 })
      .skip(skip)
      .limit(pageSize);

    res.json({
      articles,
      pagination: {
        totalArticles,
        currentPage: pageNumber,
        totalPages: Math.ceil(totalArticles / pageSize),
        pageSize,
      },
    });
  } catch (err) {
    console.error("ARTICLES FETCH ERROR 👉", err);
    res.status(500).json({ message: "Failed to fetch articles" });
  }
});

export default router;
