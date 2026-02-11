const BASE_URL = "https://ai-newssphere.onrender.com";

export async function fetchLatestNews() {
  const res = await fetch(`${BASE_URL}/api/fetch-news`, {
    method: "POST",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch latest news");
  }

  return res.json();
}

export async function fetchArticles(params?: {
  q?: string;
  sentiment?: string;
  impactTag?: string;
  page?: number;
  limit?: number;
}) {
  const query = new URLSearchParams(params as any).toString();

  const res = await fetch(
    `${BASE_URL}/api/articles?${query}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch articles");
  }

  return res.json();
}

export async function generatePDF() {
  const res = await fetch(`${BASE_URL}/api/generate-pdf`);

  if (!res.ok) {
    throw new Error("Failed to generate PDF");
  }

  const blob = await res.blob();
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "ai-news-summary.pdf";
  a.click();

  window.URL.revokeObjectURL(url);
}
