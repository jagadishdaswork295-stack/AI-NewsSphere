import { useEffect, useState } from "react";
import {
  fetchArticles,
  fetchLatestNews,
  generatePDF,
} from "../services/api";
import NewsCard from "../components/NewsCard";
import SkeletonCard from "../components/SkeletonCard";

import "../styles/home.css";
import "../styles/layout.css";
import "../styles/animations.css";

export default function Home() {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetchingFresh, setFetchingFresh] = useState(false);

  const [keyword, setKeyword] = useState("");
  const [sentiment, setSentiment] = useState("All");
  const [impact, setImpact] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalArticles, setTotalArticles] = useState(0);

  useEffect(() => {
    loadArticles(1);
  }, []);

  async function loadArticles(page = 1) {
    setLoading(true);

    const filters: any = {
      page,
      limit: 10,
    };

    if (keyword.trim()) filters.q = keyword;
    if (sentiment !== "All") filters.sentiment = sentiment;
    if (impact !== "All") filters.impactTag = impact;

    try {
      const data = await fetchArticles(filters);

      setArticles(data.articles);
      setCurrentPage(data.pagination.currentPage);
      setTotalPages(data.pagination.totalPages);
      setTotalArticles(data.pagination.totalArticles);
    } finally {
      setLoading(false);
    }
  }

  async function handleFetch() {
    try {
      setFetchingFresh(true);
      await fetchLatestNews();
      await loadArticles(1);
    } catch {
      alert("Failed to fetch news. Check backend.");
    } finally {
      setFetchingFresh(false);
    }
  }

  async function applyFilters() {
    await loadArticles(1);
  }

  function resetFilters() {
    setKeyword("");
    setSentiment("All");
    setImpact("All");
    loadArticles(1);
  }

  return (
    <div className="page">
      {/* ================= HERO ================= */}
      <section className="hero container fade-in">
        <h1 className="hero-title">
          <span className="hero-ai">AI</span>{" "}
          <span className="hero-news">News Hub</span>
        </h1>

        <p className="hero-subtitle">
          Stay updated with the latest AI breakthroughs, research, and innovations from around the world. Get real-time news from top sources, curated just for you.
        </p>

        <div className="hero-buttons">
          <button
            className="btn primary hover-lift"
            onClick={handleFetch}
            disabled={fetchingFresh}
          >
            🔄 Refresh News
          </button>

          <button
            className="btn secondary hover-lift"
            onClick={generatePDF}
          >
            📄 Generate Summary PDF
          </button>
        </div>

        {/* PAGE + TOTAL COUNT */}
        <div className="hero-meta-group">
          <p className="hero-meta">
            ● Page {currentPage} of {totalPages}
          </p>
          <p className="hero-count">
            ● {totalArticles} total articles available
          </p>
        </div>
      </section>

      {/* ================= FILTERS ================= */}
      <section className="filters container fade-in">
        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Search by keywords (1–3)"
          className="filter-input"
        />

        <select
          value={sentiment}
          onChange={(e) => setSentiment(e.target.value)}
          className="filter-select"
        >
          <option>All</option>
          <option>Positive</option>
          <option>Neutral</option>
          <option>Negative</option>
        </select>

        <select
          value={impact}
          onChange={(e) => setImpact(e.target.value)}
          className="filter-select"
        >
          <option>All</option>
          <option>Technological</option>
          <option>Economic</option>
          <option>Social</option>
          <option>Healthcare</option>
          <option>Education</option>
        </select>

        <button className="btn filter-apply" onClick={applyFilters}>
          Apply
        </button>

        <button className="btn filter-reset" onClick={resetFilters}>
          Reset
        </button>
      </section>

      {/* ================= DIVIDER ================= */}
      <div className="section-divider" />

      {/* ================= NEWS GRID ================= */}
      <section className="container grid grid-3 news-grid">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))
          : articles.map((a, index) => (
              <div
                key={a._id}
                className="fade-card"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <NewsCard {...a} />
              </div>
            ))}
      </section>

      {/* ================= PAGINATION ================= */}
      <div className="pagination container">
        <button
          disabled={currentPage === 1 || loading}
          onClick={() => loadArticles(currentPage - 1)}
          className="pagination-btn prev"
        >
          ← Previous
        </button>

        <span className="page-indicator">
          Page {currentPage} of {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages || loading}
          onClick={() => loadArticles(currentPage + 1)}
          className="pagination-btn next"
        >
          Next →
        </button>
      </div>

      {/* ================= FULLSCREEN FETCH OVERLAY ================= */}
      {fetchingFresh && (
        <div className="loading-overlay">
          Fetching latest AI news...
        </div>
      )}
    </div>
  );
}
