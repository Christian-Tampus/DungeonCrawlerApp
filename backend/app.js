import express from "express";
import { checkDatabase } from "../database/db.js";

const app = express();

app.get("/api/health", async (_req, res) => {
  res.set("Cache-Control", "no-store");
  try {
    await checkDatabase();
    res.json({ api: "online", database: "connected" });
  } catch (error) {
    console.error("Database check failed", error.code ?? error.name);
    res.status(503).json({ api: "online", database: "unavailable" });
  }
});

// Keep unknown API routes out of the React frontend.
app.use("/api", (_req, res) => {
  res.status(404).json({ error: "Unknown API route" });
});

export default app;
