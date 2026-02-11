export function normalizeGDELTArticle(article: any) {
  return {
    title: article.title || "Untitled",
    summary: article.excerpt || article.title || "",
    url: article.url,
    source: article.sourceCommonName || "Unknown",
    publishedAt: article.seendate
      ? new Date(article.seendate)
      : new Date(),

    // Existing pipeline will update these
    sentiment: "Neutral",
    impactTags: ["General"],
  };
}
