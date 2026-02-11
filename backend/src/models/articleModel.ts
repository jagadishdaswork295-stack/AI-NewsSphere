import mongoose, { Schema, Document } from "mongoose";

export interface IArticle extends Document {
  title: string;
  summary: string;
  sentiment: string;
  impactTags: string[];
  source: string;
  url: string;
  publishedAt: Date;
}

const ArticleSchema = new Schema<IArticle>(
  {
    title: { type: String, required: true },
    summary: { type: String, required: true },
    sentiment: { type: String, required: true },
    impactTags: { type: [String], default: [] },
    source: { type: String, required: true },
    url: { type: String, required: true },
    publishedAt: { type: Date, required: true },
  },
  { timestamps: true }
);

// ✅ IMPORTANT: prevent model re-compilation error
const Article =
  mongoose.models.Article ||
  mongoose.model<IArticle>("Article", ArticleSchema);

export default Article;
