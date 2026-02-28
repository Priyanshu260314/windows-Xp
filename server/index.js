import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import proxyRouter from "./proxy-route.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({ origin: "*" }));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// ─── Static files (public folder) ────────────────────────────────────────────
app.use(express.static(path.join(__dirname, "../public")));

// ─── Proxy Route (IE Browser ke liye) ────────────────────────────────────────
app.use(proxyRouter);

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// ─── Catch-all: React frontend serve karo ────────────────────────────────────
app.get("*", (req, res) => {
  // res.sendFile(path.join(__dirname, "../public", "index.html"));
  if (req.path.startsWith("/api/")) return next();
});

// ─── Start ───────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

export default app;