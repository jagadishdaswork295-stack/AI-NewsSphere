import axios from "axios";

const SENTIMENT_MODEL =
  "https://api-inference.huggingface.co/models/distilbert-base-uncased-finetuned-sst-2-english";

export async function getSentiment(text: string): Promise<string> {
  try {
    const response = await axios.post(
      SENTIMENT_MODEL,
      { inputs: text },
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_API_KEY}`
        }
      }
    );

    return response.data?.[0]?.label?.toLowerCase() || "neutral";
  } catch (error) {
    console.error("❌ Sentiment error:", error);
    return "neutral";
  }
}
