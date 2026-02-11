import { Router } from "express";
import Article from "../models/articleModel";
import { fetchFromGDELT } from "../services/gdelt.service";
import { normalizeGDELTArticle } from "../utils/normalizeGDELT";

const router = Router();

/**
 * POST /api/fetch-news
 * Fetch AI-related news from GDELT and store in DB
 */
router.post("/fetch-news", async (_req, res) => {
  try {
    const rawArticles = await fetchFromGDELT(
      "artificial intelligence OR AI OR machine learning"
    );

    let saved = 0;

    for (const item of rawArticles) {
      if (!item.url) continue;

      const exists = await Article.findOne({ url: item.url });
      if (exists) continue;

      const normalized = normalizeGDELTArticle(item);
      await Article.create(normalized);
      saved++;
    }

    res.json({
      message: "GDELT news fetched successfully",
      saved,
    });
  } catch (err) {
    console.error("GDELT ERROR 👉", err);
    res.status(500).json({ message: "Failed to fetch news" });
  }
});

export default router;
