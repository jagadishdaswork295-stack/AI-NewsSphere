const BASE_URL = "https://ai-newssphere.onrender.com";

export async function fetchLatestNews() {
  await fetch(`${BASE_URL}/fetch-news`, {
    method: "POST",
  });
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
    `http://localhost:5000/api/articles?${query}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch articles");
  }

  return res.json();
}

export async function generatePDF() {
  const res = await fetch("http://localhost:5000/api/generate-pdf");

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

