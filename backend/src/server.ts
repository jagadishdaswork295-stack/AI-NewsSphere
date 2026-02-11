import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import articlesRouter from "./routes/articles";
import pdfRoutes from "./routes/pdf";
import fetchNewsRoute from "./routes/fetchNews";

dotenv.config();

const app = express();

/* =========================
   GLOBAL MIDDLEWARE
========================= */
app.use(cors());
app.use(express.json());

/* =========================
   DATABASE CONNECTION
========================= */
async function connectDB() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI not defined in .env");
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    process.exit(1);
  }
}

connectDB();

/* =========================
   API ROUTES
========================= */

// Fetch & store latest news (GDELT / News source)
app.use("/api", fetchNewsRoute);

// Articles list, filters, pagination
app.use("/api", articlesRouter);

// PDF generation
app.use("/api", pdfRoutes);

/* =========================
   HEALTH CHECK
========================= */
app.get("/", (_req, res) => {
  res.send("✅ AI News Hub Backend is running");
});

/* =========================
   SERVER START
========================= */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
