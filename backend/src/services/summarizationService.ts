import axios from "axios";

const HF_MODEL_URL =
  "https://api-inference.huggingface.co/models/facebook/bart-large-cnn";

export async function summarizeText(text: string): Promise<{
  summary: string;
  keywords: string[];
}> {
  try {
    const response = await axios.post(
      HF_MODEL_URL,
      { inputs: text.slice(0, 2000) },
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const summary =
      response.data?.[0]?.summary_text || text.slice(0, 200);

    return {
      summary,
      keywords: extractKeywords(summary)
    };
  } catch (error) {
    console.error("❌ Summarization error:", error);
    return {
      summary: text.slice(0, 200),
      keywords: extractKeywords(text)
    };
  }
}

function extractKeywords(text: string): string[] {
  const stopwords = ["the", "and", "with", "that", "this", "from"];
  const words = text.toLowerCase().split(/\W+/);

  const freq: Record<string, number> = {};
  for (const w of words) {
    if (w.length > 4 && !stopwords.includes(w)) {
      freq[w] = (freq[w] || 0) + 1;
    }
  }

  return Object.keys(freq).slice(0, 5);
}
